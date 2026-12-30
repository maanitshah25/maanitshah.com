import TrendChart from "./TrendChart";
import { ATHLETES, METRICS, compareLatest } from "@/lib/asai-demo";

const NAME = "Athlete B";
const { sleep, restingHr } = ATHLETES[NAME];
const TILES = [
  { ...METRICS.sleep, series: sleep },
  { ...METRICS.restingHr, series: restingHr },
];

const RecoveryBoard = () => (
  <div
    role="img"
    aria-label="Recovery dashboard for a sample athlete, with sleep and resting heart rate above a line chart of the week"
    className="flex h-full flex-col gap-3 px-4 pb-[4.5rem] pt-4"
  >
    <div className="grid grid-cols-2 gap-3">
      {TILES.map(({ label, unit, digits, series }) => {
        const { latest, status } = compareLatest(series);
        return (
          <div key={label} className="rounded-lg border border-line bg-bg px-3 py-2">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-0.5 font-display text-2xl font-medium leading-tight tabular-nums text-text">{latest.toFixed(digits)} {unit}</p>
            <p className="text-xs text-muted">{status}</p>
          </div>
        );
      })}
    </div>
    <div className="min-h-0 flex-1">
      <TrendChart series={restingHr} label />
    </div>
  </div>
);

export default RecoveryBoard;
