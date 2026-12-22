import { describe, expect, it } from "vitest";

import { Fixture } from "../demo/fixture";
import { EntityFinder } from "../src/discovery";

describe("EntityFinder", () => {
  const fixture = new Fixture();

  it("lists the climate entities of the integration only", () => {
    expect(EntityFinder.climates(fixture.entries)).toEqual(["climate.home", "climate.cabin"]);
  });

  it("keys shared entities by the end of their unique id", () => {
    const entities = EntityFinder.find(fixture.entries, "climate.home");

    expect(entities?.shared["pid"]).toBe("sensor.pid_home");
    expect(entities?.shared["boiler-status"]).toBe("sensor.boiler_status");
    expect(entities?.shared["heating-curve-recommendation"]).toBe("sensor.heating_curve_recommendation");
  });

  it("groups room entities under the main room and the room climate entities", () => {
    const entities = EntityFinder.find(fixture.entries, "climate.home");

    expect(Object.keys(entities?.rooms ?? {}).sort()).toEqual(["climate.bedroom", "climate.couch", "climate.front_door", "climate.office", "main"]);
    expect(entities?.rooms["main"]["room-balance"]).toBe("sensor.living_room_smart_autotune_thermostat_room_balance");
    expect(entities?.rooms["climate.office"]["pid"]).toBe("sensor.pid_home_climate_office");
    expect(entities?.rooms["climate.office"]["open-window"]).toBe("binary_sensor.home_open_window_climate_office");
  });

  it("leaves out the entities of another config entry", () => {
    const entities = EntityFinder.find(fixture.entries, "climate.home");
    const found = [...Object.values(entities?.shared ?? {}), ...Object.values(entities?.rooms ?? {}).flatMap((room) => Object.values(room))];

    expect(found).not.toContain("sensor.pid_cabin");
    expect(found).not.toContain("climate.home");
  });

  it("finds nothing for a climate entity of another integration", () => {
    expect(EntityFinder.find(fixture.entries, "climate.office")).toBeUndefined();
    expect(EntityFinder.find(fixture.entries, "climate.missing")).toBeUndefined();
  });
});
