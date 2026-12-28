import { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = { id?: string; eyebrow: string; title: string; children: ReactNode };

const Section = ({ id, eyebrow, title, children }: SectionProps) => (
  <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-16 py-14 md:py-20">
    <Reveal className="mb-8 md:mb-10">
      <p className="text-xs font-medium uppercase tracking-widest text-muted">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-text md:text-4xl">
        {title}
      </h2>
    </Reveal>
    {children}
  </section>
);

export default Section;
