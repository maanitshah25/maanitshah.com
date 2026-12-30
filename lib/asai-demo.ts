// Sample data for the ASAI preview. Every athlete and reading here is made up.
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export type Metric = "sleep" | "restingHr";
export type Series = { usual: [low: number, high: number]; readings: number[] };

export const METRICS: Record<Metric, { label: string; unit: string; digits: number }> = {
  sleep: { label: "Sleep", unit: "h", digits: 1 },
  restingHr: { label: "Resting heart rate", unit: "bpm", digits: 0 },
};

export const ATHLETES: Record<string, Record<Metric, Series>> = {
  "Athlete A": {
    sleep: { usual: [7.2, 8.4], readings: [7.6, 8.0, 7.4, 7.9, 8.1, 7.7, 7.9] },
    restingHr: { usual: [45, 51], readings: [48, 47, 49, 48, 47, 49, 48] },
  },
  "Athlete B": {
    sleep: { usual: [7.0, 8.2], readings: [7.5, 7.8, 7.2, 7.6, 7.1, 6.0, 5.2] },
    restingHr: { usual: [50, 56], readings: [52, 53, 52, 54, 55, 57, 60] },
  },
  "Athlete C": {
    sleep: { usual: [7.6, 8.6], readings: [8.2, 7.9, 8.4, 8.0, 8.3, 8.1, 8.2] },
    restingHr: { usual: [42, 47], readings: [44, 45, 44, 43, 45, 46, 49] },
  },
};

export function compareLatest({ usual: [low, high], readings }: Series) {
  const latest = readings[readings.length - 1];
  const status = latest < low ? "Below usual" : latest > high ? "Above usual" : "In usual range";
  return { latest, status };
}

// Positions in percent, measured from the top left of the chart.
export function plot({ usual: [low, high], readings }: Series) {
  const min = Math.min(low, ...readings);
  const max = Math.max(high, ...readings);
  const y = (value: number) => 90 - ((value - min) / (max - min)) * 80;
  return {
    band: { top: y(high), height: y(low) - y(high) },
    points: readings.map((value, i) => ({ x: ((i + 0.5) / readings.length) * 100, y: y(value) })),
  };
}
