const ITEMS = [
  {
    name: "TechEquity",
    text: "AI Systems Engineer. Building an agent that turns event agendas and transcripts into branded posts, email drafts and event covers.",
  },
  {
    name: "HackDavis",
    text: "Director. I lead sponsorship, with a workflow I built to research and prioritize sponsors.",
  },
  {
    name: "ASAI",
    text: "An athlete-performance platform I'm building, currently piloting with track & football teams and test athletes.",
  },
  { name: "Straw", text: "Something new. More when it's ready." },
  { name: "Open to", text: "SWE / AI Engineer / Forward Deployed roles from Jan 2027." },
];

const Currently = () => (
  <aside aria-labelledby="currently-title" className="rounded-2xl border border-line bg-surface p-6 md:p-7">
    <div className="flex items-baseline justify-between gap-4">
      <h3 id="currently-title" className="font-display text-2xl font-medium text-text">
        Currently
      </h3>
      <p className="text-sm text-muted">
        <time dateTime="2026-12">December 2026</time>
      </p>
    </div>
    <dl className="mt-3 divide-y divide-line">
      {ITEMS.map(({ name, text }) => (
        <div key={name} className="grid grid-cols-[5.25rem_1fr] gap-3 py-3 last:pb-0">
          <dt className="text-sm font-semibold leading-relaxed text-text">{name}</dt>
          <dd className="text-sm leading-relaxed text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  </aside>
);

export default Currently;
