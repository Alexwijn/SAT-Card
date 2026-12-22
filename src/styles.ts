import { css } from "lit";

export const styles = css`
  :host {
    --sat-good: var(--success-color, #43a047);
    --sat-warning: var(--warning-color, #ffa600);
    --sat-critical: var(--error-color, #db4437);
    --sat-warm: var(--state-climate-heat-color, #ff8100);
    --sat-cool: var(--state-climate-cool-color, #2b9af9);
    --sat-track: var(--divider-color, rgba(127, 127, 127, 0.25));
    --sat-muted: var(--secondary-text-color, #727272);
    --sat-surface: var(--ha-card-background, var(--card-background-color, #fff));
  }

  ha-card {
    padding: 16px;
    container-type: inline-size;
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
  }

  [role="button"] {
    cursor: pointer;
    border-radius: 8px;
    outline: none;
  }

  [role="button"]:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }

  .message {
    color: var(--sat-muted);
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .title {
    font-size: 1.25rem;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border: 1px solid var(--sat-track);
    border-radius: 999px;
    font-size: 0.85rem;
    white-space: nowrap;
  }

  ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--sat-muted);
  }

  .hero {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }

  .header + .hero {
    margin-top: 12px;
  }

  .now {
    font-size: 2.75rem;
    font-weight: 300;
    line-height: 1;
  }

  .now .unit {
    font-size: 1.1rem;
    color: var(--sat-muted);
    margin-left: 2px;
  }

  .facts {
    display: flex;
    gap: 20px;
    margin: 0;
  }

  .facts div,
  .tile {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  dt,
  .label,
  .head {
    font-size: 0.75rem;
    color: var(--sat-muted);
  }

  dd {
    margin: 0;
    font-size: 1rem;
  }

  .notice {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--sat-track);
    font-size: 0.9rem;
  }

  .notice.warning ha-icon {
    color: var(--sat-warning);
  }

  .notice.critical ha-icon {
    color: var(--sat-critical);
  }

  .notice .label {
    margin-right: 4px;
  }

  section {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--sat-track);
  }

  h3 {
    margin: 0 0 10px;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--sat-muted);
  }

  .scale {
    padding: 6px 0 2px;
  }

  .track {
    position: relative;
    height: 8px;
    border-radius: 4px;
    background: var(--sat-track);
  }

  .fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: 4px;
    background: var(--sat-warm);
  }

  .tick {
    position: absolute;
    top: -5px;
    width: 0;
    height: 18px;
    margin-left: -1px;
    border-left: 2px solid var(--primary-text-color);
    box-shadow: 0 0 0 1px var(--sat-surface);
  }

  .tick.dashed {
    border-left-style: dotted;
    box-shadow: none;
  }

  .ends {
    display: flex;
    justify-content: space-between;
    margin-top: 6px;
    font-size: 0.7rem;
    color: var(--sat-muted);
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: 6px;
    font-size: 0.85rem;
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .legend .label {
    font-size: 0.85rem;
  }

  .swatch {
    display: inline-block;
    width: 12px;
    height: 8px;
    border-radius: 2px;
    background: var(--sat-warm);
  }

  .swatch.solid,
  .swatch.dashed {
    width: 0;
    height: 14px;
    border-radius: 0;
    background: none;
    border-left: 2px solid var(--primary-text-color);
  }

  .swatch.dashed {
    border-left-style: dotted;
  }

  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
    gap: 12px;
    margin-top: 14px;
  }

  .tile .value {
    font-size: 1.15rem;
  }

  .meter {
    height: 4px;
    margin-top: 4px;
    border-radius: 2px;
    background: var(--sat-track);
    overflow: hidden;
  }

  .meter div {
    height: 100%;
    border-radius: 2px;
    background: var(--sat-warm);
  }

  .rooms {
    display: grid;
    grid-template-columns: minmax(64px, 1fr) repeat(var(--columns), auto);
    column-gap: 14px;
  }

  .room {
    display: grid;
    grid-template-columns: subgrid;
    grid-column: 1 / -1;
    align-items: center;
    padding: 7px 0;
    font-size: 0.9rem;
  }

  .room + .room {
    border-top: 1px solid var(--sat-track);
  }

  .room.head {
    padding: 0 0 4px;
  }

  .room .name {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .room .name span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .room .number {
    text-align: right;
    white-space: nowrap;
  }

  .muted {
    color: var(--sat-muted);
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
  }

  .good ha-icon {
    color: var(--sat-good);
  }

  .warning ha-icon {
    color: var(--sat-warning);
  }

  .critical ha-icon {
    color: var(--sat-critical);
  }

  .terms {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px 12px;
    align-items: center;
    font-size: 0.9rem;
  }

  .bar {
    position: relative;
    height: 8px;
  }

  .bar::before {
    content: "";
    position: absolute;
    inset: -4px auto -4px 50%;
    border-left: 1px solid var(--sat-muted);
  }

  .bar div {
    position: absolute;
    top: 0;
    bottom: 0;
    min-width: 2px;
  }

  .bar .positive {
    left: calc(50% + 1px);
    border-radius: 0 4px 4px 0;
    background: var(--sat-warm);
  }

  .bar .negative {
    right: calc(50% + 1px);
    border-radius: 4px 0 0 4px;
    background: var(--sat-cool);
  }

  .terms .number {
    text-align: right;
  }

  .summary {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 20px;
    font-size: 0.9rem;
  }

  .terms + .summary,
  .summary + .spark {
    margin-top: 12px;
  }

  .summary .label {
    font-size: 0.85rem;
    margin-right: 4px;
  }

  .spark svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .spark .line {
    fill: none;
    stroke: var(--sat-warm);
    stroke-width: 2;
    stroke-linejoin: round;
    stroke-linecap: round;
  }

  .spark .reference {
    stroke: var(--sat-muted);
    stroke-width: 1;
    stroke-dasharray: 3 3;
  }

  .spark .dot {
    fill: var(--sat-warm);
    stroke: var(--sat-surface);
    stroke-width: 2;
  }

  .spark .hit {
    fill: transparent;
  }

  @container (max-width: 380px) {
    .hero {
      flex-direction: column;
      align-items: flex-start;
    }

    .rooms {
      column-gap: 10px;
    }

    .status .text,
    .room .optional {
      display: none;
    }
  }
`;
