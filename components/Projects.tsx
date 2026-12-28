import React from "react";
import Image, { StaticImageData } from "next/image";
import { FaGithub } from "react-icons/fa";
import Section from "./Section";
import Reveal from "./Reveal";
import StudySpace from "../public/studyspace-new.png";
import Marketplace from "../public/Marketplace.png";
import FOMO from "../public/fomo-new.png";
import Signal from "../public/Signal.png";

type ProjectItem = {
  title: string;
  tag: string;
  description: string;
  github?: string;
  image?: StaticImageData;
  placeholder?: boolean;
};

const PROJECTS: ProjectItem[] = [
  {
    title: "Signal",
    tag: "Browser Extension / AI",
    description:
      "A Chrome sidebar extension that tracks researchers and labs, using TinyFish AI agents to autonomously surface new papers, citation spikes, grants, and patents.",
    github: "https://github.com/maanitshah25/signal",
    image: Signal,
  },
  {
    title: "StudySpace",
    tag: "Web Development",
    description:
      "A gamified study platform that rewards focused time with points and a leaderboard, pairing a Pomodoro timer with progress-based incentives.",
    github: "https://github.com/maanitshah25/studyspace",
    image: StudySpace,
  },
  {
    title: "FOMO",
    tag: "App Development",
    description:
      "An event-discovery app for UC Davis students that surfaces nearby events with ML-driven personalization and real-time listings.",
    github: "https://github.com/maanitshah25/Fomo",
    image: FOMO,
  },
  {
    title: "Aggie Marketplace",
    tag: "App Development",
    description:
      "A marketplace that makes buying and selling items among UC Davis students easy and efficient.",
    github: "https://github.com/maanitshah25/marketplace",
    image: Marketplace,
  },
  {
    title: "WorkforceOS",
    tag: "TBD",
    description: "Coming Soon.",
    placeholder: true,
  },
  {
    title: "ASAI",
    tag: "TBD",
    description: "Coming Soon.",
    placeholder: true,
  },
];

const Project = () => {
  return (
    <Section id="Projects" eyebrow="Work" title="Projects">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 80} className="group">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              {project.placeholder ? (
                <div className="w-full h-full flex items-center justify-center rounded-xl border-2 border-dashed border-line bg-surface">
                  <span className="text-xs uppercase tracking-widest text-muted">
                    Coming soon
                  </span>
                </div>
              ) : project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full rounded-xl bg-surface" />
              )}
            </div>

            <div className="flex items-center justify-between mt-4">
              <h3
                className={`font-display text-xl font-medium ${
                  project.placeholder
                    ? "text-muted italic"
                    : "text-text"
                }`}
              >
                {project.title}
              </h3>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="-m-2 rounded-full p-2 text-text transition-colors duration-200 hover:bg-surface"
                >
                  <FaGithub size={20} />
                </a>
              )}
            </div>
            <p className="mt-0.5 text-sm text-muted">{project.tag}</p>
            <p className="mt-2 text-sm leading-relaxed text-text">
              {project.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Project;
