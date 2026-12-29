type Block = { top: number; height: number; open?: boolean };

// Percent of the day column, so the board fits any card width.
const WEEK: { day: string; blocks: Block[] }[] = [
  { day: "Mon", blocks: [{ top: 6, height: 34 }, { top: 48, height: 30 }] },
  { day: "Tue", blocks: [{ top: 20, height: 40 }] },
  { day: "Wed", blocks: [{ top: 6, height: 28 }, { top: 42, height: 40 }] },
  { day: "Thu", blocks: [{ top: 14, height: 34 }, { top: 58, height: 30 }] },
  { day: "Fri", blocks: [{ top: 6, height: 44 }] },
  { day: "Sat", blocks: [{ top: 20, height: 38, open: true }] },
];

const ScheduleBoard = () => (
  <div
    role="img"
    aria-label="Weekly scheduling board with gray shift blocks from Monday to Friday and one open Saturday shift highlighted in blue"
    className="flex h-full flex-col px-4 pb-[4.5rem] pt-4"
  >
    <div className="grid grid-cols-6 border-b border-line pb-2">
      {WEEK.map(({ day }) => (
        <span key={day} className="text-center text-xs font-medium text-muted">
          {day}
        </span>
      ))}
    </div>
    <div className="relative grid min-h-0 flex-1 grid-cols-6 divide-x divide-line border-b border-line">
      <div className="absolute inset-0 flex flex-col divide-y divide-line">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex-1" />
        ))}
      </div>
      {WEEK.map(({ day, blocks }) => (
        <div key={day} className="relative">
          {blocks.map(({ top, height, open }) => (
            <div
              key={top}
              style={{ top: `${top}%`, height: `${height}%` }}
              className={`absolute inset-x-1 rounded-md p-1.5 sm:inset-x-1.5 sm:p-2 ${
                open
                  ? "flex items-center justify-center border-2 border-dashed border-interactive bg-surface text-xs font-semibold text-interactive"
                  : "space-y-1.5 border border-line bg-bg"
              }`}
            >
              {open ? (
                "Open"
              ) : (
                <>
                  <div className="h-1.5 w-4/5 rounded-full bg-muted opacity-60" />
                  <div className="h-1.5 w-1/2 rounded-full bg-line" />
                </>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default ScheduleBoard;
