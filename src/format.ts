export class Numbers {
  /** Finite number behind a state or attribute value, when there is one. */
  static of(value: unknown): number | undefined {
    if (value === null || value === undefined || value === "" || typeof value === "boolean") {
      return undefined;
    }

    const number = Number(value);
    return Number.isFinite(number) ? number : undefined;
  }

  /** Share of a range a value covers, as a percentage between 0 and 100. */
  static share(value: number, minimum: number, maximum: number): number {
    if (maximum <= minimum) {
      return 0;
    }

    return Math.min(100, Math.max(0, ((value - minimum) / (maximum - minimum)) * 100));
  }
}

export class Labels {
  /** Enum name or key as a sentence-case label. */
  static humanize(value: string): string {
    const text = value.replace(/[_-]+/g, " ").trim().toLowerCase();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}
