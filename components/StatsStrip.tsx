import CountUp from "./CountUp";

const STATS = [
  { value: 32, suffix: "%", label: "higher sponsor response rate, from outreach I automated" },
  { value: 3, label: "local LLMs benchmarked to choose my team's model" },
  { value: 1, label: "product acquired (StenoStudy by CourseAssist)" },
  { value: 2, label: "GDSC Best-in-category awards" },
  { value: 27, prefix: "~$", suffix: "k", label: "sponsorship raised for HackDavis" },
];

const StatsStrip = () => (
  <section aria-label="Highlights" className="mx-auto w-full max-w-6xl">
    <dl className="stats-strip grid grid-cols-2 border-y border-line md:grid-cols-5">
      {STATS.map(({ label, ...stat }) => (
        <div
          key={label}
          className="flex flex-col-reverse justify-end gap-1.5 border-line py-6 pr-4 even:border-l even:pl-5 max-md:last:col-span-2 max-md:[&:nth-child(n+3)]:border-t md:py-7 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-4 lg:[&:not(:first-child)]:pl-6"
        >
          <dt className="text-sm leading-snug text-muted">{label}</dt>
          <dd className="font-display text-4xl font-medium tabular-nums tracking-tight text-accent lg:text-5xl">
            <CountUp {...stat} />
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default StatsStrip;
