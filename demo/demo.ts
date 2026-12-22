import * as icons from "@mdi/js";

import "../src/sat-card";
import { Fixture } from "./fixture";

class DemoIcon extends HTMLElement {
  static observedAttributes = ["icon"];

  set icon(value: string) {
    this.setAttribute("icon", value);
  }

  attributeChangedCallback(): void {
    const name = (this.getAttribute("icon") ?? "").replace(/^mdi:/, "").replace(/(^|-)(\w)/g, (_match, _dash, letter: string) => letter.toUpperCase());
    const path = (icons as Record<string, string>)[`mdi${name}`] ?? "";

    const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>:host { display: inline-flex; }</style><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="${path}"/></svg>`;
  }
}

class DemoCard extends HTMLElement {
  constructor() {
    super();

    const style = ":host { display: block; border-radius: 12px; border: 1px solid var(--divider-color); background: var(--card-background-color); }";
    this.attachShadow({ mode: "open" }).innerHTML = `<style>${style}</style><slot></slot>`;
  }
}

customElements.define("ha-icon", DemoIcon);
customElements.define("ha-card", DemoCard);
document.documentElement.classList.toggle("dark", location.search.includes("dark"));

const blocked = new Fixture();
blocked.states["climate.home"].attributes.heating_blocked_by = "window";

const scenarios = [new Fixture(), blocked];

document.querySelectorAll<HTMLElement>("sat-card").forEach((card, index) => {
  const element = card as HTMLElement & { setConfig(config: object): void; hass: unknown };

  element.setConfig({ type: "custom:sat-card", entity: "climate.home", header: !location.search.includes("noheader") });
  element.hass = scenarios[index % scenarios.length].hass;
});

document.addEventListener("hass-more-info", (event) => console.log("more-info", (event as CustomEvent).detail.entityId));
