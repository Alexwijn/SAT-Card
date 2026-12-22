import type { HassEntity, HomeAssistant, RegistryEntry } from "../src/types";

const ENTRY_ID = "01JSATDEMOENTRY";
const OTHER_ENTRY_ID = "01JSATOTHERENTRY";

const ROOMS: Record<string, string> = {
  "climate.office": "Office",
  "climate.couch": "Couch",
  "climate.bedroom": "Bedroom",
  "climate.front_door": "Front door",
};

export class Fixture {
  readonly entries: RegistryEntry[] = [];
  readonly states: Record<string, HassEntity> = {};

  constructor() {
    this.climate();
    this.boiler();
    this.main();
    this.rooms();
    this.foreign();
  }

  get hass(): HomeAssistant {
    return {
      states: this.states,
      locale: { language: "en" },
      config: { unit_system: { temperature: "°C" } },
      callWS: async <T>() => this.entries as T,
    };
  }

  private add(entityId: string, uniqueId: string, state: string, attributes: Record<string, any> = {}, entryId = ENTRY_ID): void {
    this.entries.push({ entity_id: entityId, unique_id: uniqueId, platform: "sat", config_entry_id: entryId });
    this.states[entityId] = { entity_id: entityId, state, attributes };
  }

  private shared(entityId: string, key: string, state: string, attributes: Record<string, any> = {}): void {
    this.add(entityId, `${ENTRY_ID}-${key}`, state, attributes);
  }

  private climate(): void {
    this.add("climate.home", ENTRY_ID, "heat", {
      friendly_name: "Home",
      hvac_action: "heating",
      current_temperature: 19.6,
      temperature: 20.5,
      room_errors: { "climate.office": 0.4, "climate.couch": -0.25, "climate.front_door": 0.2, "climate.bedroom": 1.1 },
      room_temperatures: { "climate.office": 19.6, "climate.couch": 20.25, "climate.front_door": 19.8, "climate.bedroom": 16.9 },
      setpoint: 41.5,
      heating_blocked_by: null,
      heating_curve: 38.2,
      requested_setpoint: 43.0,
      outside_temperature: 3.4,
      relative_modulation_value: 34,
      pulse_width_modulation_enabled: true,
      pulse_width_modulation_duty_cycle: [353, 846],
    });
  }

  private boiler(): void {
    this.shared("sensor.boiler_status", "boiler-status", "MODULATING_UP", { icon: "mdi:fire", friendly_name: "Home Device Status" });
    this.shared("number.maximum_setpoint_home_boiler", "boiler-maximum-setpoint", "75.0");
    this.shared("sensor.current_power_home_boiler", "boiler-current-power", "8.2");
    this.shared("binary_sensor.pressure_health", "pressure-health", "off", { pressure: 1.89, friendly_name: "Home Pressure Health" });
    this.shared("binary_sensor.boiler_health", "boiler-health", "off", { friendly_name: "Home Device Health" });
    this.shared("binary_sensor.cycle_health", "cycle-health", "on", { friendly_name: "Home Cycle Health" });
    this.shared("sensor.requested_setpoint_home", "requested-setpoint", "43.0");

    this.shared("sensor.living_room_home_valve_control", "valve-control", "5", {
      mode: "steering",
      valves: [
        { room_id: "main", climate_id: "climate.kitchen", closed: false, opening: null },
        { room_id: "climate.office", climate_id: "climate.office", closed: false, opening: 65 },
        { room_id: "climate.couch", climate_id: "climate.couch", closed: true, opening: 0 },
        { room_id: "climate.bedroom", climate_id: "climate.bedroom", closed: false, opening: 40 },
        { room_id: "climate.bedroom", climate_id: "climate.bedroom_window_side", closed: false, opening: 100 },
      ],
    });

    this.shared("sensor.heating_curve_recommendation", "heating-curve-recommendation", "increase", {
      confidence: "medium",
      current_coefficient: 2.4,
      suggested_coefficient: 2.6,
      daily_coefficients: {
        "2026-12-14": 3.2,
        "2026-11-25": 3.1,
        "2026-11-28": 3.7,
        "2026-12-02": 2.2,
        "2026-12-06": 1.5,
        "2026-12-09": 2.3,
        "2026-12-18": 3.6,
        "2026-12-20": 2.9,
        "2026-12-21": null,
      },
    });
  }

  private main(): void {
    this.shared("sensor.pid_home", "pid", "4.8", { error: 0.9, proportional: 3.9, integral: 1.4, derivative: -0.5 });
    this.shared("sensor.living_room_smart_autotune_thermostat_room_balance", "main-room-balance", "balanced");
    this.shared("sensor.living_room_home_time_on_target", "main-time-on-target", "98.8");
    this.shared("sensor.living_room_home_heat_loss", "main-heat-loss", "0.17");
    this.shared("sensor.living_room_home_preheat_rate", "main-preheat-rate", "1.99");
  }

  private rooms(): void {
    const balances = ["balanced", "balanced", "undersupplied", "insufficient_data"];
    const onTarget = ["96.9", "97.1", "71.4", "unknown"];
    const targets = [20, 20, 18, 20];

    Object.entries(ROOMS).forEach(([roomId, name], index) => {
      const slug = roomId.replace(".", "_");
      this.states[roomId] = { entity_id: roomId, state: "heat", attributes: { friendly_name: name, temperature: targets[index] } };

      this.shared(`sensor.pid_home_${slug}`, `${roomId}-pid`, "31.2", { error: 0.1, proportional: 2.4, integral: 1.0, derivative: 0.3 });
      this.shared(`sensor.living_room_smart_autotune_thermostat_room_balance_${slug}`, `${roomId}-room-balance`, balances[index]);
      this.shared(`sensor.living_room_home_time_on_target_${slug}`, `${roomId}-time-on-target`, onTarget[index]);
      this.shared(`sensor.living_room_home_heat_loss_${slug}`, `${roomId}-heat-loss`, "0.14");
      this.shared(`binary_sensor.home_open_window_${slug}`, `${roomId}-open-window`, roomId === "climate.office" ? "on" : "off");
    });
  }

  private foreign(): void {
    this.add("climate.cabin", OTHER_ENTRY_ID, "off", { friendly_name: "Cabin" }, OTHER_ENTRY_ID);
    this.add("sensor.pid_cabin", `${OTHER_ENTRY_ID}-pid`, "1.0", {}, OTHER_ENTRY_ID);
    this.entries.push({ entity_id: "climate.office", unique_id: "0x00158d0001", platform: "mqtt", config_entry_id: "01JMQTT" });
  }
}
