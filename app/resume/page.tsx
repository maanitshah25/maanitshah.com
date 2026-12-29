import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiDownload } from "react-icons/fi";
import resume from "./resume.png";
import { links } from "./resume.json";

// Some browsers save every PDF instead of showing it, so the resume opens here
// as a picture. After replacing the PDF, run scripts/resume-preview.js.
export const metadata: Metadata = {
  title: "Resume | Maanit Shah",
  description: "Maanit Shah's resume.",
  alternates: { canonical: "/resume" },
  robots: { index: false },
};

const ResumePage = () => (
  <main className="mx-auto min-h-screen w-full max-w-4xl px-3 pb-24 pt-4 sm:px-6 sm:pt-6">
    <header className="mb-4 flex items-center justify-between gap-4 sm:mb-6">
      <div>
        <h1 className="font-display text-2xl font-medium text-text">Resume</h1>
        <Link href="/" className="text-sm text-muted underline-offset-4 hover:text-text hover:underline">
          Maanit Shah
        </Link>
      </div>
      <a href="/resume.pdf" download="Maanit-Shah-Resume.pdf" className="btn-outline gap-2">
        <FiDownload size={16} aria-hidden="true" />
        Download PDF
      </a>
    </header>
    <div className="relative overflow-hidden rounded-lg border border-line bg-white shadow-lg">
      <Image
        src={resume}
        alt="Maanit Shah's one-page resume. Download the PDF for a version with readable text."
        preload
        sizes="848px"
        className="h-auto w-full"
      />
      {links.map(({ href, text, left, top, width, height }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${text}: ${href.replace(/^(https?:\/\/|mailto:)(www\.)?/, "").split(/[?#]/)[0]}`}
          className="absolute rounded-sm hover:bg-[#1155cc]/10"
          style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
        />
      ))}
    </div>
  </main>
);

export default ResumePage;
