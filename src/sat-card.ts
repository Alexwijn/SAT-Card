import { LitElement, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";

import { EntityFinder, type SatEntities } from "./discovery";
import "./editor";
import { Numbers } from "./format";
import { CardModel, type BoilerView, type CardView, type CurveView, type PidView, type RoomView, type Tone } from "./model";
import { Sparkline } from "./sparkline";
import { styles } from "./styles";
import { TEXT } from "./text";
import { SECTIONS, type HomeAssistant, type SatCardConfig, type SectionId } from "./types";

const SPARK_FRAME = { width: 320, height: 56 };

const TONE_ICONS: Record<Tone, string> = {
  good: "mdi:check-circle",
  warning: "mdi:alert",
  critical: "mdi:alert-octagon",
  neutral: "mdi:help-circle-outline",
};

const RECOMMENDATION_ICONS: Record<string, string> = {
  hold: "mdi:equal",
  increase: "mdi:arrow-up",
  decrease: "mdi:arrow-down",
};

export class SatCard extends LitElement {
  static styles = styles;

  static properties = {
    hass: { attribute: false },
    config: { state: true },
    entities: { state: true },
    failure: { state: true },
  };

  declare hass?: HomeAssistant;
  declare config?: SatCardConfig;
  declare entities?: SatEntities;
  declare failure?: string;

  private loading = false;

  static getConfigElement(): HTMLElement {
    return document.createElement("sat-card-editor");
  }

  static async getStubConfig(hass: HomeAssistant): Promise<Partial<SatCardConfig>> {
    const entries = await EntityFinder.load(hass);
    return { entity: EntityFinder.climates(entries)[0] ?? "" };
  }

  setConfig(config: SatCardConfig): void {
    this.config = config;
    this.entities = undefined;
    this.failure = undefined;
  }

  getCardSize(): number {
    return 3 + 3 * (this.config?.sections ?? SECTIONS).length;
  }

  getGridOptions(): Record<string, unknown> {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    const previous = changed.get("hass") as HomeAssistant | undefined;
    if (changed.size > 1 || !changed.has("hass") || !previous || !this.hass || !this.entities) {
      return true;
    }

    const states = this.hass.states;
    return new CardModel(this.hass, this.entities).watched.some((entityId) => previous.states[entityId] !== states[entityId]);
  }

  protected willUpdate(): void {
    if (this.hass && this.config?.entity && !this.entities && !this.failure && !this.loading) {
      void this.load(this.hass, this.config.entity);
    }
  }

  private async load(hass: HomeAssistant, entity: string): Promise<void> {
    this.loading = true;

    try {
      const entities = EntityFinder.find(await EntityFinder.load(hass), entity);
      if (this.config?.entity !== entity) {
        return;
      }

      this.entities = entities;
      this.failure = entities === undefined ? TEXT.notFound(entity) : undefined;
    } catch (error) {
      this.failure = error instanceof Error ? error.message : String(error);
    } finally {
      this.loading = false;
      this.requestUpdate();
    }
  }

  protected render(): TemplateResult {
    if (!this.config?.entity) {
      return this.message(TEXT.selectEntity);
    }

    if (this.failure) {
      return this.message(this.failure);
    }

    if (!this.hass || !this.entities) {
      return html`<ha-card></ha-card>`;
    }

    const view = new CardModel(this.hass, this.entities).view;
    const sections = this.config.sections ?? SECTIONS;

    return html`
      <ha-card>
        ${this.header(view)} ${this.notices(view)} ${SECTIONS.filter((section) => sections.includes(section)).map((section) => this.section(section, view))}
      </ha-card>
    `;
  }

  private message(text: string): TemplateResult {
    return html`<ha-card><div class="message">${text}</div></ha-card>`;
  }

  private header(view: CardView): TemplateResult {
    const status = view.boiler.status ?? view.action;
    const chip = html`<ha-icon .icon=${view.boiler.icon ?? "mdi:water-boiler"}></ha-icon>${status}`;

    const title = html`
      <div class="header">
        ${this.link(view.entity, "title", html`${this.config?.name || view.name}`)}
        ${status === undefined ? nothing : this.link(view.boiler.entity ?? view.entity, "chip", chip)}
      </div>
    `;

    return html`
      ${this.config?.header === false ? nothing : title}
      ${this.link(
        view.entity,
        "hero",
        html`
          <div class="now">${this.number(view.current)}<span class="unit">${this.unit}</span></div>
          <dl class="facts">
            <div><dt>${TEXT.target}</dt><dd>${this.temperature(view.target)}</dd></div>
            <div><dt>${TEXT.outside}</dt><dd>${this.temperature(view.outside)}</dd></div>
          </dl>
        `,
      )}
    `;
  }

  private notices(view: CardView): TemplateResult {
    const blocked = view.boiler.blockedBy;

    return html`
      ${blocked === undefined
        ? nothing
        : html`
            <div class="notice warning">
              <ha-icon icon="mdi:pause-circle"></ha-icon>
              <span><span class="label">${TEXT.blocked}</span>${TEXT.blocks[blocked] ?? blocked}</span>
            </div>
          `}
      ${view.problems.map((problem) =>
        this.link(
          problem.entity,
          "notice critical",
          html`<ha-icon icon="mdi:alert-octagon"></ha-icon><span><span class="label">${TEXT.attention}</span>${problem.name}</span>`,
        ),
      )}
    `;
  }

  private section(section: SectionId, view: CardView): TemplateResult | typeof nothing {
    const content = {
      boiler: () => this.boiler(view.boiler),
      rooms: () => this.rooms(view.rooms),
      pid: () => this.pid(view.pid),
      curve: () => this.curve(view.curve),
    }[section]();

    return content === nothing ? nothing : html`<section><h3>${TEXT.sections[section]}</h3>${content}</section>`;
  }

  private boiler(boiler: BoilerView): TemplateResult {
    const position = (value: number) => Numbers.share(value, boiler.minimum, boiler.maximum);
    const tick = (value: number | undefined, label: string, classes: string) =>
      value === undefined ? nothing : html`<div class=${classes} style="left: ${position(value)}%" title="${label}: ${this.temperature(value)}"></div>`;

    const entry = (label: string, value: number | undefined, swatch: string) =>
      value === undefined ? nothing : html`<span><i class="swatch ${swatch}"></i><span class="label">${label}</span>${this.temperature(value)}</span>`;

    const tile = (label: string, value: number | undefined, digits: number, unit: string, meter = false) =>
      value === undefined
        ? nothing
        : html`
            <div class="tile">
              <span class="label">${label}</span>
              <span class="value">${this.number(value, digits)} ${unit}</span>
              ${meter ? html`<div class="meter"><div style="width: ${Numbers.share(value, 0, 100)}%"></div></div>` : nothing}
            </div>
          `;

    return html`
      <div class="label">${TEXT.flow}</div>
      <div class="scale">
        <div class="track">
          ${boiler.setpoint === undefined
            ? nothing
            : html`<div class="fill" style="width: ${position(boiler.setpoint)}%" title="${TEXT.setpoint}: ${this.temperature(boiler.setpoint)}"></div>`}
          ${tick(boiler.curve, TEXT.curve, "tick dashed")} ${tick(boiler.requested, TEXT.requested, "tick")}
        </div>
        <div class="ends"><span>${this.temperature(boiler.minimum, 0)}</span><span>${this.temperature(boiler.maximum, 0)}</span></div>
      </div>
      <div class="legend">
        ${entry(TEXT.setpoint, boiler.setpoint, "")} ${entry(TEXT.requested, boiler.requested, "solid")} ${entry(TEXT.curve, boiler.curve, "dashed")}
      </div>
      <div class="tiles">
        ${tile(TEXT.modulation, boiler.modulation, 0, "%", true)} ${tile(TEXT.dutyCycle, boiler.dutyCycle, 0, "%", true)}
        ${tile(TEXT.pressure, boiler.pressure, 2, "bar")} ${tile(TEXT.power, boiler.power, 1, "kW")}
      </div>
    `;
  }

  private rooms(rooms: RoomView[]): TemplateResult | typeof nothing {
    if (rooms.length === 0) {
      return nothing;
    }

    const shows = {
      onTarget: rooms.some((room) => room.timeOnTarget !== undefined),
      balance: rooms.some((room) => room.balance !== undefined),
      valve: rooms.some((room) => room.valve !== undefined),
    };

    const columns = 1 + Object.values(shows).filter(Boolean).length;
    const cell = (shown: boolean, content: unknown) => (shown ? content : nothing);

    return html`
      <div class="rooms" style="--columns: ${columns}">
        <div class="room head">
          <span>${TEXT.room}</span>
          <span class="number">${TEXT.temperature}</span>
          ${cell(shows.onTarget, html`<span class="number optional">${TEXT.onTarget}</span>`)} ${cell(shows.balance, html`<span>${TEXT.balance}</span>`)}
          ${cell(shows.valve, html`<span>${TEXT.valve}</span>`)}
        </div>
        ${rooms.map((room) =>
          this.link(
            room.entity,
            "room",
            html`
              <span class="name" title=${room.heatLoss === undefined ? room.name : `${room.name} · ${TEXT.heatLoss}: ${this.number(room.heatLoss, 2)} ${this.unit}/h`}>
                <span>${room.name}</span>
                ${room.windowOpen ? html`<ha-icon icon="mdi:window-open-variant" title=${TEXT.windowOpen}></ha-icon>` : nothing}
              </span>
              <span class="number">${this.number(room.temperature)} <span class="muted">/ ${this.temperature(room.target)}</span></span>
              ${cell(shows.onTarget, html`<span class="number optional">${room.timeOnTarget === undefined ? "—" : `${this.number(room.timeOnTarget, 0)} %`}</span>`)}
              ${cell(shows.balance, this.balance(room))} ${cell(shows.valve, html`<span>${this.valve(room)}</span>`)}
            `,
          ),
        )}
      </div>
    `;
  }

  private balance(room: RoomView): TemplateResult {
    if (room.balance === undefined) {
      return html`<span class="muted">—</span>`;
    }

    return html`
      <span class="status ${room.balance.tone}" title=${room.balance.label}>
        <ha-icon .icon=${TONE_ICONS[room.balance.tone]}></ha-icon><span class="text">${room.balance.label}</span>
      </span>
    `;
  }

  private valve(room: RoomView): string {
    if (room.valve === undefined) {
      return "—";
    }

    if (room.valve.closed) {
      return TEXT.valveClosed;
    }

    return room.valve.opening === undefined ? TEXT.valveOpen : `${this.number(room.valve.opening, 0)} %`;
  }

  private pid(pid: PidView | undefined): TemplateResult | typeof nothing {
    if (pid === undefined) {
      return nothing;
    }

    const terms = [
      { label: TEXT.proportional, value: pid.proportional },
      { label: TEXT.integral, value: pid.integral },
      { label: TEXT.derivative, value: pid.derivative },
    ];

    const largest = Math.max(1, ...terms.map((term) => Math.abs(term.value ?? 0)));

    return this.link(
      pid.entity,
      "",
      html`
        <div class="terms">
          ${terms.map(
            (term) => html`
              <span class="label">${term.label}</span>
              <div class="bar" title="${term.label}: ${this.signed(term.value)}">
                ${term.value === undefined || term.value === 0
                  ? nothing
                  : html`<div class=${term.value > 0 ? "positive" : "negative"} style="width: ${(Math.abs(term.value) / largest) * 50}%"></div>`}
              </div>
              <span class="number">${this.signed(term.value)}</span>
            `,
          )}
        </div>
        <div class="summary">
          <span><span class="label">${TEXT.output}</span>${this.temperature(pid.output)}</span>
          <span><span class="label">${TEXT.error}</span>${this.signed(pid.error, 2)} ${this.unit}</span>
        </div>
      `,
    );
  }

  private curve(curve: CurveView | undefined): TemplateResult | typeof nothing {
    if (curve === undefined) {
      return nothing;
    }

    const icon = RECOMMENDATION_ICONS[curve.recommendation] ?? "mdi:help-circle-outline";

    return this.link(
      curve.entity,
      "",
      html`
        <div class="summary">
          <span class="chip"><ha-icon .icon=${icon}></ha-icon>${curve.label}</span>
          <span><span class="label">${TEXT.coefficient}</span>${this.number(curve.current)}</span>
          ${curve.suggested === undefined || curve.suggested === curve.current
            ? nothing
            : html`<span><span class="label">${TEXT.suggested}</span>${this.number(curve.suggested)}</span>`}
          ${curve.confidence === undefined ? nothing : html`<span><span class="label">${TEXT.confidence}</span>${curve.confidence}</span>`}
        </div>
        ${curve.daily.length < 2 ? nothing : this.spark(curve)}
      `,
    );
  }

  private spark(curve: CurveView): TemplateResult {
    const sparkline = new Sparkline(curve.daily, SPARK_FRAME, curve.current);
    const reference = curve.current === undefined ? undefined : sparkline.y(curve.current);
    const day = (value: string) => new Date(value).toLocaleDateString(this.hass?.locale?.language, { day: "numeric", month: "short" });

    return html`
      <div class="spark">
        <div class="label">${TEXT.dailyCoefficients}</div>
        <svg viewBox="0 0 ${SPARK_FRAME.width} ${SPARK_FRAME.height}" role="img" aria-label=${TEXT.dailyCoefficients}>
          ${reference === undefined
            ? nothing
            : svg`<line class="reference" x1="0" x2=${SPARK_FRAME.width} y1=${reference} y2=${reference}><title>${TEXT.coefficient}: ${this.number(curve.current)}</title></line>`}
          <path class="line" d=${sparkline.path}></path>
          ${sparkline.points.map(
            (point) => svg`
              <circle class="dot" cx=${point.x} cy=${point.y} r="4"></circle>
              <circle class="hit" cx=${point.x} cy=${point.y} r="10"><title>${day(point.day)}: ${this.number(point.value)}</title></circle>
            `,
          )}
        </svg>
        <div class="ends"><span>${day(curve.daily[0].day)}</span><span>${day(curve.daily[curve.daily.length - 1].day)}</span></div>
      </div>
    `;
  }

  private link(entityId: string | undefined, classes: string, content: TemplateResult): TemplateResult {
    const open = () => this.moreInfo(entityId);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    };

    return html`<div class=${classes} role="button" tabindex="0" @click=${open} @keydown=${onKey}>${content}</div>`;
  }

  private moreInfo(entityId: string | undefined): void {
    if (entityId === undefined) {
      return;
    }

    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  private get unit(): string {
    return this.hass?.config?.unit_system?.temperature ?? "°C";
  }

  private number(value: number | undefined, digits = 1): string {
    if (value === undefined) {
      return "—";
    }

    return new Intl.NumberFormat(this.hass?.locale?.language, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
  }

  private signed(value: number | undefined, digits = 1): string {
    if (value === undefined) {
      return "—";
    }

    const options: Intl.NumberFormatOptions = { minimumFractionDigits: digits, maximumFractionDigits: digits, signDisplay: "exceptZero" };
    return new Intl.NumberFormat(this.hass?.locale?.language, options).format(value);
  }

  private temperature(value: number | undefined, digits = 1): string {
    return value === undefined ? "—" : `${this.number(value, digits)} ${this.unit}`;
  }
}

if (!customElements.get("sat-card")) {
  customElements.define("sat-card", SatCard);
}

const cards = ((window as any).customCards ??= []) as Record<string, unknown>[];
if (!cards.some((card) => card.type === "sat-card")) {
  cards.push({ type: "sat-card", name: TEXT.cardName, description: TEXT.cardDescription, preview: true });
}
