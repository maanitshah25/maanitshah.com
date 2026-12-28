import Image from "next/image";
import Myself from "../public/myself1-img.jpeg";
import AskCaesarButton from "./AskCaesarButton";

const Hero = () => (
  <section className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center gap-10 pb-16 pt-28 md:min-h-0 md:flex-row md:items-center md:justify-start md:gap-16 md:pb-14 md:pt-32 lg:gap-20">
    <div className="group relative w-fit shrink-0">
      <div className="absolute inset-0 scale-110 rounded-full bg-gradient-to-tr from-orange-500 via-orange-300 to-transparent opacity-40 blur-2xl dark:opacity-30" />
      <div className="relative h-40 w-40 rounded-full bg-gradient-to-tr from-orange-500 to-orange-200 p-[3px] transition-transform duration-500 ease-out motion-safe:group-hover:[transform:perspective(700px)_rotateX(6deg)_rotateY(-10deg)] dark:to-orange-900 md:h-64 md:w-64 lg:h-72 lg:w-72">
        <Image
          src={Myself}
          alt="Portrait of Maanit Shah"
          sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, 160px"
          className="h-full w-full rounded-full bg-bg object-cover"
          priority
        />
      </div>
    </div>

    <div>
      <p className="text-sm font-medium text-muted md:text-base">Hey, I&apos;m Maanit Shah</p>
      <h1 className="mt-3 text-balance font-display text-[2rem] font-medium leading-[1.12] tracking-tight text-text sm:text-[3rem] md:text-[2.25rem] lg:text-[3.25rem]">
        Software engineer building <span className="whitespace-nowrap text-accent">AI products</span> — from local LLM
        agents to <span className="whitespace-nowrap">athlete-performance</span> tools.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
        UC Davis Computer Science &apos;26 · Bay Area · open to SWE / AI Engineer / Forward Deployed
        roles from Jan 2027.
      </p>
      <p className="mt-7 border-l-[3px] border-accent pl-4 font-display text-2xl italic text-text md:text-3xl">
        &ldquo;Compiling ideas into impact.&rdquo;
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#Projects" className="btn-solid">See my work</a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline">Resume</a>
        <AskCaesarButton className="btn-interactive">Ask Caesar</AskCaesarButton>
      </div>
    </div>
  </section>
);

export default Hero;
