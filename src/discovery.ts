import type { HomeAssistant, RegistryEntry } from "./types";

export const PLATFORM = "sat";
export const MAIN_ROOM_ID = "main";

const ROOM_KEYS = ["pid", "heat-loss", "open-window", "room-balance", "preheat-rate", "residual-heat", "time-on-target"];

export interface SatEntities {
  climate: string;
  shared: Record<string, string>;
  rooms: Record<string, Record<string, string>>;
}

export class EntityFinder {
  /** Entity registry as Home Assistant lists it. */
  static load(hass: HomeAssistant): Promise<RegistryEntry[]> {
    return hass.callWS<RegistryEntry[]>({ type: "config/entity_registry/list" });
  }

  /** Climate entities of the integration. */
  static climates(entries: RegistryEntry[]): string[] {
    return entries.filter((entry) => entry.platform === PLATFORM && entry.entity_id.startsWith("climate.")).map((entry) => entry.entity_id);
  }

  /** Entities of the config entry a climate entity belongs to, keyed by what they hold. */
  static find(entries: RegistryEntry[], climateId: string): SatEntities | undefined {
    const climate = entries.find((entry) => entry.entity_id === climateId && entry.platform === PLATFORM);
    if (!climate?.config_entry_id) {
      return undefined;
    }

    const prefix = `${climate.config_entry_id}-`;
    const found: SatEntities = { climate: climateId, shared: {}, rooms: {} };

    for (const entry of entries) {
      if (entry.config_entry_id !== climate.config_entry_id || !entry.unique_id.startsWith(prefix)) {
        continue;
      }

      const key = entry.unique_id.slice(prefix.length);
      const roomKey = ROOM_KEYS.find((candidate) => EntityFinder.roomId(key, candidate) !== undefined);

      if (roomKey === undefined) {
        found.shared[key] = entry.entity_id;
        continue;
      }

      const roomId = EntityFinder.roomId(key, roomKey) as string;
      found.rooms[roomId] = { ...found.rooms[roomId], [roomKey]: entry.entity_id };
    }

    return found;
  }

  private static roomId(key: string, roomKey: string): string | undefined {
    if (!key.endsWith(`-${roomKey}`)) {
      return undefined;
    }

    const roomId = key.slice(0, -(roomKey.length + 1));
    return roomId === MAIN_ROOM_ID || roomId.includes(".") ? roomId : undefined;
  }
}
