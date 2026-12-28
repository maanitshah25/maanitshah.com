import Image from "next/image";
import AskCaesarButton from "./AskCaesarButton";
import Reveal from "./Reveal";
import Avatar from "../public/caesar-avatar.webp";

const QUESTIONS = [
  "What is he working on?",
  "Why hire him for an FDE role?",
  "What has he shipped?",
  "What's he like outside work?",
  "How do I reach him?",
];

const AskCaesar = () => (
  <section id="ask-caesar" className="mx-auto w-full max-w-6xl scroll-mt-16 py-14 md:py-20">
    <Reveal className="flex flex-col items-start gap-6 rounded-2xl border border-line bg-surface p-6 md:flex-row md:items-center md:gap-12 md:p-12">
      <Image
        src={Avatar}
        alt="Cartoon portrait of Caesar, Maanit's AI assistant"
        sizes="(min-width: 768px) 208px, 112px"
        className="h-28 w-28 shrink-0 rounded-full md:h-52 md:w-52"
      />
      <div>
        <h2 className="text-xs font-medium uppercase tracking-widest text-muted">Ask Caesar, my AI assistant</h2>
        <p className="mt-3 max-w-xl font-display text-2xl font-medium leading-snug tracking-tight text-text md:text-3xl">
          Hey, I&apos;m Caesar. I know Maanit&apos;s work pretty well. Ask me anything.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {QUESTIONS.map((question) => (
            <li key={question}>
              <AskCaesarButton question={question} className="btn-interactive hover:bg-bg">
                {question}
              </AskCaesarButton>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  </section>
);

export default AskCaesar;
