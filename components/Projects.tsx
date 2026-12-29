import { ReactNode } from "react";
import Image, { StaticImageData } from "next/image";
import { FaChrome, FaGithub } from "react-icons/fa";
import { FiAward } from "react-icons/fi";
import Section from "./Section";
import Reveal from "./Reveal";
import DemoStage from "./DemoStage";
import StudySpaceDemo from "./demos/StudySpaceDemo";
import SignalDemo from "./demos/SignalDemo";
import FomoDemo from "./demos/FomoDemo";
import StrawDemo from "./demos/StrawDemo";
import ScheduleBoard from "./ScheduleBoard";
import StudySpace from "../public/studyspace-new.webp";
import Marketplace from "../public/Marketplace.webp";
import FOMO from "../public/fomo-new.webp";
import Signal from "../public/Signal.png";

type Status = "Live" | "Building";

type ProjectItem = {
  title: string;
  role?: string;
  description: string;
  status?: Status;
  statusNote?: string;
  award?: string;
  tags: string[];
  github?: string;
  extension?: string;
  cover: ReactNode;
  demo?: { note: string; content: ReactNode };
};

const Cover = ({ image, alt }: { image: StaticImageData; alt: string }) => (
  <Image
    src={image}
    alt={alt}
    fill
    sizes="(max-width: 768px) 100vw, 560px"
    className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
  />
);

const LANES = [0, 1, 2, 3, 4, 5];

const TrackLanes = () => (
  <svg viewBox="0 0 560 384" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
    {LANES.map((lane) => (
      <rect
        key={lane}
        x={50 + lane * 24}
        y={32 + lane * 24}
        width={460 - lane * 48}
        height={320 - lane * 48}
        rx={160 - lane * 24}
        fill="none"
        stroke={lane === 2 ? "var(--muted)" : "var(--line)"}
        strokeWidth={lane === 2 ? 3 : 2}
      />
    ))}
  </svg>
);

const PROJECTS: ProjectItem[] = [
  {
    title: "Signal",
    description:
      "A Chrome sidebar extension that tracks researchers and labs, using TinyFish AI agents to surface new publications.",
    status: "Live",
    statusNote: "50+ live users",
    tags: ["JavaScript", "TinyFish", "Chrome extension"],
    github: "https://github.com/maanitshah25/signal",
    extension: "https://chromewebstore.google.com/detail/signal-%E2%80%93-research-intelli/lenefecgbhdddenbmhhecppicjcbkpjb",
    cover: <Cover image={Signal} alt="Signal's sidebar open beside a Google Scholar profile" />,
    demo: { note: "Demo · sample data", content: <SignalDemo /> },
  },
  {
    title: "StudySpace",
    description: "A gamified study platform that rewards focused time with points and a leaderboard.",
    award: "Best UI/UX Design",
    tags: ["MongoDB", "Node.js", "Three.js"],
    github: "https://github.com/maanitshah25/studyspace",
    cover: <Cover image={StudySpace} alt="StudySpace's Pomodoro timer on a tablet" />,
    demo: { note: "Demo · 1 point per focused minute", content: <StudySpaceDemo /> },
  },
  {
    title: "FOMO",
    description: "An event-discovery app for UC Davis students, with ML-driven personalization and real-time listings.",
    award: "Best Advanced Project",
    tags: ["Ionic Angular", "Firebase", "Google Maps API"],
    github: "https://github.com/maanitshah25/Fomo",
    cover: <Cover image={FOMO} alt="FOMO's welcome screen on a phone" />,
    demo: { note: "Demo · sample events, not real listings", content: <FomoDemo /> },
  },
  {
    title: "ASAI",
    description:
      "An athlete-performance platform I'm building, currently working with track & football teams and piloting with test athletes.",
    status: "Building",
    tags: [],
    cover: <TrackLanes />,
  },
  {
    title: "Aggie Marketplace",
    description: "A marketplace that makes buying and selling items among UC Davis students easy and efficient.",
    tags: ["App Development"],
    github: "https://github.com/maanitshah25/marketplace",
    cover: <Cover image={Marketplace} alt="Aggie Marketplace's login screen on a phone" />,
  },
  {
    title: "Straw",
    role: "Founding Lead AI Engineer",
    description:
      "Workforce scheduling for hourly teams, built with a UC Davis campus department. Managers build and publish shifts, staff pick up open shifts and request coverage, and an AI assistant proposes schedule changes that a manager confirms before anything is applied.",
    status: "Building",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "PostgreSQL", "Prisma"],
    cover: <ScheduleBoard />,
    demo: { note: "Demo · sample data", content: <StrawDemo /> },
  },
];

const DOT: Record<Status, string> = {
  Live: "bg-text",
  Building: "border border-dashed border-text",
};

const Badge = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs font-medium text-muted">
    {icon}
    {children}
  </span>
);

const Project = () => {
  return (
    <Section id="Projects" eyebrow="Work" title="Projects">
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {PROJECTS.map(({ title, role, description, status, statusNote, award, tags, github, extension, cover, demo }, i) => (
          <Reveal key={title} delay={(i % 2) * 80} className="group min-w-0">
            <article>
              <div className="relative h-[22rem] overflow-hidden rounded-xl border border-line bg-surface md:h-[24rem]">
                {demo ? (
                  <DemoStage name={title} note={demo.note} cover={cover}>
                    {demo.content}
                  </DemoStage>
                ) : (
                  cover
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="font-display text-2xl font-medium leading-tight text-text">{title}</h3>
                {status && (
                  <Badge icon={<span aria-hidden="true" className={`h-2 w-2 rounded-full ${DOT[status]}`} />}>
                    {status}
                  </Badge>
                )}
                {award && (
                  <Badge icon={<FiAward size={13} aria-hidden="true" className="text-accent" />}>{award}</Badge>
                )}
                {statusNote && <span className="text-sm text-muted">{statusNote}</span>}
              </div>
              {role && <p className="mt-1 text-sm font-semibold text-text">{role}</p>}
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-text">{description}</p>
              {tags.length > 0 && <p className="mt-2 text-sm text-muted">{tags.join(" · ")}</p>}
              {(github || extension) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {extension && (
                    <a href={extension} target="_blank" rel="noopener noreferrer" className="btn-outline gap-2">
                      <FaChrome size={15} aria-hidden="true" />
                      Get the extension
                    </a>
                  )}
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${title} on GitHub`}
                      className="btn-outline gap-2"
                    >
                      <FaGithub size={15} aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Project;
