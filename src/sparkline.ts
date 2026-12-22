import type { DailyCoefficient } from "./model";

const PADDING = 6;
const MINIMUM_SPAN = 0.5;

export interface SparklinePoint {
  x: number;
  y: number;
  day: string;
  value: number;
}

export interface SparklineFrame {
  width: number;
  height: number;
}

export class Sparkline {
  private readonly minimum: number;
  private readonly maximum: number;
  private readonly first: number;
  private readonly last: number;

  constructor(private readonly daily: DailyCoefficient[], private readonly frame: SparklineFrame, reference?: number) {
    const values = [...daily.map((entry) => entry.value), ...(reference === undefined ? [] : [reference])];
    const times = daily.map((entry) => Date.parse(entry.day));
    const middle = (Math.min(...values) + Math.max(...values)) / 2;

    this.minimum = Math.min(Math.min(...values), middle - MINIMUM_SPAN);
    this.maximum = Math.max(Math.max(...values), middle + MINIMUM_SPAN);
    this.first = Math.min(...times);
    this.last = Math.max(...times);
  }

  get points(): SparklinePoint[] {
    return this.daily.map((entry) => ({ ...entry, x: this.x(entry.day), y: this.y(entry.value) }));
  }

  get path(): string {
    return this.points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  }

  /** Vertical position of a value inside the frame. */
  y(value: number): number {
    const share = (value - this.minimum) / (this.maximum - this.minimum);
    return this.frame.height - PADDING - share * (this.frame.height - 2 * PADDING);
  }

  private x(day: string): number {
    if (this.last === this.first) {
      return this.frame.width / 2;
    }

    const share = (Date.parse(day) - this.first) / (this.last - this.first);
    return PADDING + share * (this.frame.width - 2 * PADDING);
  }
}
