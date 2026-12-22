import { LitElement, html, nothing, type TemplateResult } from "lit";

import { PLATFORM } from "./discovery";
import { TEXT } from "./text";
import { SECTIONS, type HomeAssistant, type SatCardConfig } from "./types";

const LABELS: Record<string, string> = {
  entity: TEXT.editorEntity,
  name: TEXT.editorName,
  header: TEXT.editorHeader,
  sections: TEXT.editorSections,
};

const SCHEMA = [
  { name: "entity", required: true, selector: { entity: { filter: { domain: "climate", integration: PLATFORM } } } },
  { name: "name", selector: { text: {} } },
  { name: "header", selector: { boolean: {} } },
  {
    name: "sections",
    selector: { select: { multiple: true, mode: "list", options: SECTIONS.map((section) => ({ value: section, label: TEXT.sections[section] })) } },
  },
];

export class SatCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
  };

  declare hass?: HomeAssistant;
  declare config?: SatCardConfig;

  setConfig(config: SatCardConfig): void {
    this.config = config;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this.config) {
      return nothing;
    }

    const data = { header: true, sections: SECTIONS, ...this.config };
    const label = (field: { name: string }) => LABELS[field.name] ?? field.name;

    return html`<ha-form .hass=${this.hass} .data=${data} .schema=${SCHEMA} .computeLabel=${label} @value-changed=${this.changed}></ha-form>`;
  }

  private changed(event: CustomEvent<{ value: SatCardConfig }>): void {
    event.stopPropagation();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: event.detail.value }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("sat-card-editor")) {
  customElements.define("sat-card-editor", SatCardEditor);
}
