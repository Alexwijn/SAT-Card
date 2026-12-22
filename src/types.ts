export type SectionId = "boiler" | "rooms" | "pid" | "curve";

export const SECTIONS: SectionId[] = ["boiler", "rooms", "pid", "curve"];

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  locale?: { language: string };
  config?: { unit_system?: { temperature?: string } };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  formatEntityState?(stateObj: HassEntity, state?: string): string;
}

export interface RegistryEntry {
  entity_id: string;
  unique_id: string;
  platform: string;
  config_entry_id: string | null;
}

export interface SatCardConfig {
  type: string;
  entity?: string;
  name?: string;
  header?: boolean;
  sections?: SectionId[];
}
