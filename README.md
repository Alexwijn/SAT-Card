# SAT Card

A Lovelace card for the [Smart Autotune Thermostat](https://github.com/Alexwijn/SAT) integration. It shows the thermostat, the boiler, the rooms, the PID terms and the heating curve recommendation in one view.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/demo-dark.png">
  <img src="docs/demo-light.png" alt="The card at two widths, with sample data" width="720">
</picture>

The card needs only the climate entity. The sensors that belong to it are found through the entity registry, so renamed entities keep working.

## Installation

### HACS

1. Add this repository to HACS as a custom repository of the type **Dashboard**.
2. Install **SAT Card** and reload the browser.

### Manual

1. Copy `dist/sat-card.js` to `config/www/sat-card.js`.
2. Add `/local/sat-card.js` as a JavaScript module under **Settings → Dashboards → Resources**.

## Configuration

The card is available in the card picker and has a visual editor.

```yaml
type: custom:sat-card
entity: climate.home
```

| Option     | Type    | Default            | Description                                                 |
|------------|---------|--------------------|-------------------------------------------------------------|
| `entity`   | string  | required           | Climate entity of Smart Autotune Thermostat.                |
| `name`     | string  | name of the entity | Title of the card.                                          |
| `header`   | boolean | `true`             | Show the title and the boiler status above the temperature. |
| `sections` | list    | all sections       | Sections to show: `boiler`, `rooms`, `pid` and `curve`.     |

## Sections

- **Boiler**: the setpoint on a flow temperature scale next to the requested setpoint and the heating curve value, with modulation, duty cycle, pressure and power.
- **Rooms**: temperature and target per room, the share of time on target, the room balance and the state of the radiator valves.
- **PID**: the proportional, integral and derivative terms with the output and the error.
- **Heating curve**: the recommendation, the current and suggested coefficient and the coefficient of each evening it is based on.

A section is left out when its entities do not exist, and a value is left out while its entity is unavailable. Tapping a part of the card opens the entity behind it.

## Development

```bash
npm install
npm test
npm run typecheck
npm run build
npm run demo
```

`npm run demo` serves the card with sample data on <http://localhost:5180>; add `?dark` for a dark theme.
