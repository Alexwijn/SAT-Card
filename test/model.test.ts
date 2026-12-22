import { describe, expect, it } from "vitest";

import { Fixture } from "../demo/fixture";
import { EntityFinder, type SatEntities } from "../src/discovery";
import { Labels, Numbers } from "../src/format";
import { CardModel, type CardView } from "../src/model";
import { Sparkline } from "../src/sparkline";

class Scenario {
  readonly fixture = new Fixture();
  readonly entities = EntityFinder.find(this.fixture.entries, "climate.home") as SatEntities;

  get model(): CardModel {
    return new CardModel(this.fixture.hass, this.entities);
  }

  get view(): CardView {
    return this.model.view;
  }
}

describe("CardModel", () => {
  it("reads the thermostat and boiler values", () => {
    const view = new Scenario().view;

    expect(view).toMatchObject({ name: "Home", current: 19.6, target: 20.5, outside: 3.4, action: "Heating" });
    expect(view.boiler).toMatchObject({ status: "Modulating up", setpoint: 41.5, requested: 43, curve: 38.2, maximum: 75, modulation: 34, pressure: 1.89, power: 8.2 });
    expect(view.boiler.dutyCycle).toBeCloseTo(29.44, 1);
    expect(view.boiler.blockedBy).toBeUndefined();
  });

  it("leaves the duty cycle out while pulse width modulation is disabled", () => {
    const scenario = new Scenario();
    scenario.fixture.states["climate.home"].attributes.pulse_width_modulation_enabled = false;

    expect(scenario.view.boiler.dutyCycle).toBeUndefined();
  });

  it("falls back to defaults for unavailable entities", () => {
    const scenario = new Scenario();
    scenario.fixture.states["sensor.boiler_status"].state = "unavailable";
    scenario.fixture.states["number.maximum_setpoint_home_boiler"].state = "unknown";
    delete scenario.fixture.states["sensor.current_power_home_boiler"];

    expect(scenario.view.boiler).toMatchObject({ status: undefined, maximum: 80, power: undefined });
  });

  it("puts the main room first and the other rooms in name order", () => {
    expect(new Scenario().view.rooms.map((room) => room.name)).toEqual(["Home", "Bedroom", "Couch", "Front door", "Office"]);
  });

  it("reads the temperature, target and learned values of a room", () => {
    const rooms = new Scenario().view.rooms;
    const office = rooms.find((room) => room.id === "climate.office");
    const main = rooms.find((room) => room.id === "main");

    expect(office).toMatchObject({ entity: "climate.office", temperature: 19.6, target: 20, timeOnTarget: 96.9, heatLoss: 0.14, windowOpen: true });
    expect(office?.balance).toMatchObject({ label: "Balanced", tone: "good" });
    expect(main).toMatchObject({ entity: "climate.home", temperature: 19.6, target: 20.5, timeOnTarget: 98.8, windowOpen: false });
  });

  it("derives the target from the error when the room climate has none", () => {
    const scenario = new Scenario();
    delete scenario.fixture.states["climate.bedroom"].attributes.temperature;

    expect(scenario.view.rooms.find((room) => room.id === "climate.bedroom")?.target).toBe(18);
  });

  it("marks rooms that are short of heat or lack data", () => {
    const rooms = new Scenario().view.rooms;

    expect(rooms.find((room) => room.id === "climate.bedroom")?.balance).toMatchObject({ label: "Undersupplied", tone: "warning" });
    expect(rooms.find((room) => room.id === "climate.front_door")?.balance).toMatchObject({ label: "Insufficient data", tone: "neutral" });
    expect(rooms.find((room) => room.id === "climate.front_door")?.timeOnTarget).toBeUndefined();
  });

  it("combines the valves of a room", () => {
    const rooms = new Scenario().view.rooms;
    const valve = (roomId: string) => rooms.find((room) => room.id === roomId)?.valve;

    expect(valve("main")).toEqual({ closed: false, opening: undefined });
    expect(valve("climate.couch")).toEqual({ closed: true, opening: 0 });
    expect(valve("climate.bedroom")).toEqual({ closed: false, opening: 100 });
    expect(valve("climate.front_door")).toBeUndefined();
  });

  it("reads the PID terms", () => {
    expect(new Scenario().view.pid).toEqual({ entity: "sensor.pid_home", output: 4.8, error: 0.9, proportional: 3.9, integral: 1.4, derivative: -0.5 });
  });

  it("orders the daily coefficients by day and drops the empty ones", () => {
    const curve = new Scenario().view.curve;

    expect(curve).toMatchObject({ recommendation: "increase", label: "Increase", confidence: "Medium", current: 2.4, suggested: 2.6 });
    expect(curve?.daily.map((entry) => entry.day)).toEqual(["2026-11-25", "2026-11-28", "2026-12-02", "2026-12-06", "2026-12-09", "2026-12-14", "2026-12-18", "2026-12-20"]);
  });

  it("lists the problem sensors that are on", () => {
    expect(new Scenario().view.problems).toEqual([{ entity: "binary_sensor.cycle_health", name: "Home Cycle Health" }]);
  });

  it("uses the state translation of Home Assistant when there is one", () => {
    const scenario = new Scenario();
    const hass = { ...scenario.fixture.hass, formatEntityState: () => "Gebalanceerd" };

    expect(new CardModel(hass, scenario.entities).view.rooms[0].balance?.label).toBe("Gebalanceerd");
  });

  it("watches the room climate entities next to its own", () => {
    const watched = new Scenario().model.watched;

    expect(watched).toContain("climate.home");
    expect(watched).toContain("climate.office");
    expect(watched).toContain("sensor.pid_home_climate_office");
    expect(watched).not.toContain("main");
  });
});

describe("Sparkline", () => {
  const frame = { width: 320, height: 56 };
  const daily = [
    { day: "2026-12-01", value: 2 },
    { day: "2026-12-02", value: 3 },
    { day: "2026-12-05", value: 2.5 },
  ];

  it("spreads the points over the frame by date", () => {
    const points = new Sparkline(daily, frame).points;

    expect(points[0].x).toBe(6);
    expect(points[2].x).toBe(314);
    expect(points[1].x).toBeCloseTo(6 + 308 / 4, 5);
  });

  it("puts higher values higher in the frame", () => {
    const sparkline = new Sparkline(daily, frame);

    expect(sparkline.y(3)).toBe(6);
    expect(sparkline.y(2)).toBe(50);
    expect(sparkline.path.startsWith("M6.0 50.0 L")).toBe(true);
  });

  it("keeps the reference inside the frame", () => {
    const sparkline = new Sparkline(daily, frame, 5);

    expect(sparkline.y(5)).toBe(6);
  });

  it("centres values that do not vary", () => {
    const flat = [
      { day: "2026-12-01", value: 2 },
      { day: "2026-12-02", value: 2 },
    ];

    expect(new Sparkline(flat, frame).y(2)).toBe(28);
  });
});

describe("format", () => {
  it("reads numbers and rejects states without one", () => {
    expect(Numbers.of("21.5")).toBe(21.5);
    expect(Numbers.of(0)).toBe(0);
    expect(Numbers.of("unknown")).toBeUndefined();
    expect(Numbers.of(null)).toBeUndefined();
    expect(Numbers.of(true)).toBeUndefined();
  });

  it("limits a share to the range", () => {
    expect(Numbers.share(45, 10, 80)).toBe(50);
    expect(Numbers.share(5, 10, 80)).toBe(0);
    expect(Numbers.share(90, 10, 80)).toBe(100);
    expect(Numbers.share(5, 10, 10)).toBe(0);
  });

  it("turns enum names into labels", () => {
    expect(Labels.humanize("MODULATING_UP")).toBe("Modulating up");
    expect(Labels.humanize("insufficient_data")).toBe("Insufficient data");
  });
});
