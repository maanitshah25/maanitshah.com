import { DAYS, type Series, plot } from "@/lib/asai-demo";

// Decorative: whoever uses it describes the readings in words.
const TrendChart = ({ series, label = false }: { series: Series; label?: boolean }) => {
  const { band, points } = plot(series);
  const last = points[points.length - 1];

  return (
    <div aria-hidden="true" className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1 border-b border-line">
        <div
          className="absolute inset-x-0 border-y border-dashed border-muted bg-line opacity-60"
          style={{ top: `${band.top}%`, height: `${band.height}%` }}
        />
        {label && (
          <span className="absolute left-1.5 text-[11px] leading-none text-muted" style={{ top: `calc(${band.top}% + 6px)` }}>
            Usual range
          </span>
        )}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <polyline
            points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
            fill="none"
            stroke="var(--text)"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {points.map((point) => (
          <span
            key={point.x}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface ${
              point === last ? "h-4 w-4 bg-accent" : "h-2.5 w-2.5 bg-text"
            }`}
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
          />
        ))}
      </div>
      <div className="grid grid-cols-7 pt-1.5">
        {DAYS.map((day) => (
          <span key={day} className="text-center text-xs text-muted">
            {day}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TrendChart;
