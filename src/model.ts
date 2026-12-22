import { MAIN_ROOM_ID, type SatEntities } from "./discovery";
import { Labels, Numbers } from "./format";
import type { HassEntity, HomeAssistant } from "./types";

const MINIMUM_FLOW = 10;
const DEFAULT_MAXIMUM_FLOW = 80;
const UNAVAILABLE_STATES = ["unknown", "unavailable"];

const PROBLEM_KEYS = [
  "boiler-fault",
  "boiler-health",
  "cycle-health",
  "boiler-trends",
  "pressure-health",
  "central-heating-synchro",
  "control-setpoint-synchro",
  "relative-modulation-synchro",
];

export type Tone = "good" | "warning" | "critical" | "neutral";

const BALANCE_TONES: Record<string, Tone> = {
  balanced: "good",
  room_fault: "critical",
  oversupplied: "warning",
  undersupplied: "warning",
  sensor_mismatch: "warning",
};

export interface BoilerView {
  entity?: string;
  status?: string;
  icon?: string;
  setpoint?: number;
  requested?: number;
  curve?: number;
  minimum: number;
  maximum: number;
  modulation?: number;
  pressure?: number;
  power?: number;
  dutyCycle?: number;
  blockedBy?: string;
}

export interface ValveView {
  closed: boolean;
  opening?: number;
}

export interface BalanceView {
  entity: string;
  label: string;
  tone: Tone;
}

export interface RoomView {
  id: string;
  name: string;
  entity: string;
  temperature?: number;
  target?: number;
  timeOnTarget?: number;
  heatLoss?: number;
  balance?: BalanceView;
  valve?: ValveView;
  windowOpen: boolean;
}

export interface PidView {
  entity: string;
  output?: number;
  error?: number;
  proportional?: number;
  integral?: number;
  derivative?: number;
}

export interface DailyCoefficient {
  day: string;
  value: number;
}

export interface CurveView {
  entity: string;
  recommendation: string;
  label: string;
  confidence?: string;
  current?: number;
  suggested?: number;
  daily: DailyCoefficient[];
}

export interface ProblemView {
  entity: string;
  name: string;
}

export interface CardView {
  name: string;
  entity: string;
  current?: number;
  target?: number;
  outside?: number;
  action?: string;
  boiler: BoilerView;
  rooms: RoomView[];
  pid?: PidView;
  curve?: CurveView;
  problems: ProblemView[];
}

export class CardModel {
  constructor(private readonly hass: HomeAssistant, private readonly entities: SatEntities) {}

  /** Entity ids whose state the card shows. */
  get watched(): string[] {
    const rooms = Object.values(this.entities.rooms).flatMap((room) => Object.values(room));
    const climates = Object.keys(this.entities.rooms).filter((roomId) => roomId !== MAIN_ROOM_ID);

    return [this.entities.climate, ...Object.values(this.entities.shared), ...rooms, ...climates];
  }

  get view(): CardView {
    const climate = this.hass.states[this.entities.climate];
    const attributes = climate?.attributes ?? {};

    return {
      name: attributes.friendly_name ?? this.entities.climate,
      entity: this.entities.climate,
      current: Numbers.of(attributes.current_temperature),
      target: Numbers.of(attributes.temperature),
      outside: Numbers.of(attributes.outside_temperature),
      action: typeof attributes.hvac_action === "string" ? Labels.humanize(attributes.hvac_action) : undefined,
      boiler: this.boiler(attributes),
      rooms: this.rooms(attributes),
      pid: this.pid(),
      curve: this.curve(),
      problems: this.problems(),
    };
  }

  private boiler(attributes: Record<string, any>): BoilerView {
    const status = this.state("boiler-status");

    return {
      entity: this.entities.shared["boiler-status"],
      status: status === undefined ? undefined : Labels.humanize(status.state),
      icon: status?.attributes.icon,
      setpoint: Numbers.of(attributes.setpoint),
      requested: Numbers.of(attributes.requested_setpoint),
      curve: Numbers.of(attributes.heating_curve),
      minimum: MINIMUM_FLOW,
      maximum: Numbers.of(this.state("boiler-maximum-setpoint")?.state) ?? DEFAULT_MAXIMUM_FLOW,
      modulation: Numbers.of(attributes.relative_modulation_value),
      pressure: Numbers.of(this.state("pressure-health")?.attributes.pressure),
      power: Numbers.of(this.state("boiler-current-power")?.state),
      dutyCycle: attributes.pulse_width_modulation_enabled ? CardModel.dutyCycle(attributes.pulse_width_modulation_duty_cycle) : undefined,
      blockedBy: typeof attributes.heating_blocked_by === "string" ? attributes.heating_blocked_by : undefined,
    };
  }

  private rooms(attributes: Record<string, any>): RoomView[] {
    const rooms = Object.keys(this.entities.rooms).map((roomId) => this.room(roomId, attributes));
    const order = (room: RoomView) => (room.id === MAIN_ROOM_ID ? "" : room.name.toLowerCase());

    return rooms.sort((first, second) => order(first).localeCompare(order(second)));
  }

  private room(roomId: string, attributes: Record<string, any>): RoomView {
    const isMain = roomId === MAIN_ROOM_ID;
    const entity = isMain ? this.entities.climate : roomId;
    const climate = this.hass.states[entity]?.attributes ?? {};

    const error = Numbers.of(attributes.room_errors?.[roomId]);
    const temperature = isMain ? Numbers.of(attributes.current_temperature) : Numbers.of(attributes.room_temperatures?.[roomId]);
    const derivedTarget = temperature !== undefined && error !== undefined ? Math.round((temperature + error) * 10) / 10 : undefined;

    return {
      id: roomId,
      name: climate.friendly_name ?? entity,
      entity,
      temperature,
      target: Numbers.of(climate.temperature) ?? derivedTarget,
      timeOnTarget: Numbers.of(this.state("time-on-target", roomId)?.state),
      heatLoss: Numbers.of(this.state("heat-loss", roomId)?.state),
      balance: this.balance(roomId),
      valve: this.valve(roomId),
      windowOpen: this.state("open-window", roomId)?.state === "on",
    };
  }

  private balance(roomId: string): BalanceView | undefined {
    const state = this.state("room-balance", roomId);
    if (state === undefined) {
      return undefined;
    }

    return {
      entity: state.entity_id,
      label: this.hass.formatEntityState?.(state) ?? Labels.humanize(state.state),
      tone: BALANCE_TONES[state.state] ?? "neutral",
    };
  }

  private valve(roomId: string): ValveView | undefined {
    const statuses: any[] = this.state("valve-control")?.attributes.valves ?? [];
    const valves = statuses.filter((status) => status.room_id === roomId);
    if (valves.length === 0) {
      return undefined;
    }

    const openings = valves.map((valve) => Numbers.of(valve.opening)).filter((opening): opening is number => opening !== undefined);

    return {
      closed: valves.every((valve) => valve.closed === true),
      opening: openings.length > 0 ? Math.max(...openings) : undefined,
    };
  }

  private pid(): PidView | undefined {
    const state = this.state("pid");
    if (state === undefined) {
      return undefined;
    }

    return {
      entity: state.entity_id,
      output: Numbers.of(state.state),
      error: Numbers.of(state.attributes.error),
      proportional: Numbers.of(state.attributes.proportional),
      integral: Numbers.of(state.attributes.integral),
      derivative: Numbers.of(state.attributes.derivative),
    };
  }

  private curve(): CurveView | undefined {
    const state = this.state("heating-curve-recommendation");
    if (state === undefined) {
      return undefined;
    }

    const daily = Object.entries<unknown>(state.attributes.daily_coefficients ?? {})
      .map(([day, value]) => ({ day, value: Numbers.of(value) }))
      .filter((entry): entry is DailyCoefficient => entry.value !== undefined)
      .sort((first, second) => first.day.localeCompare(second.day));

    return {
      entity: state.entity_id,
      recommendation: state.state,
      label: this.hass.formatEntityState?.(state) ?? Labels.humanize(state.state),
      confidence: typeof state.attributes.confidence === "string" ? Labels.humanize(state.attributes.confidence) : undefined,
      current: Numbers.of(state.attributes.current_coefficient),
      suggested: Numbers.of(state.attributes.suggested_coefficient),
      daily,
    };
  }

  private problems(): ProblemView[] {
    return PROBLEM_KEYS.map((key) => this.state(key))
      .filter((state): state is HassEntity => state?.state === "on")
      .map((state) => ({ entity: state.entity_id, name: state.attributes.friendly_name ?? state.entity_id }));
  }

  private state(key: string, roomId?: string): HassEntity | undefined {
    const entityId = roomId === undefined ? this.entities.shared[key] : this.entities.rooms[roomId]?.[key];
    const state = entityId === undefined ? undefined : this.hass.states[entityId];

    return state === undefined || UNAVAILABLE_STATES.includes(state.state) ? undefined : state;
  }

  private static dutyCycle(value: unknown): number | undefined {
    if (!Array.isArray(value) || value.length !== 2) {
      return undefined;
    }

    const on = Numbers.of(value[0]);
    const off = Numbers.of(value[1]);

    return on === undefined || off === undefined || on + off <= 0 ? undefined : (on / (on + off)) * 100;
  }
}
