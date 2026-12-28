import React from "react";
import Image from "next/image";
import Section from "./Section";
import Reveal from "./Reveal";
import Picture1 from "../public/vietnam-2.jpg";
import Picture2 from "../public/grad.jpg";
import Picture3 from "../public/cluster-win.jpg";
import Picture5 from "../public/friends.jpg";
import Picture4 from "../public/vietnam-1.jpg";
import Picture6 from "../public/bungee.jpg";

const About = () => {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <Reveal className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-4 text-base leading-relaxed text-text">
          <p>
            I&apos;m a software engineer in the Bay Area who likes turning ideas into shipped
            products. I graduated from UC Davis in December 2026 with a B.S. in Computer Science
            and a minor in Technology Management.
          </p>
          <p>
            Most of what I build is AI. At <span className="font-semibold">TechEquity</span>, I
            work on local LLM agents. <span className="font-semibold">Signal</span>, my Chrome
            extension powered by TinyFish agents, has 10 live users.{" "}
            <span className="font-semibold">ASAI</span> is an athlete-performance platform I&apos;m
            building, currently piloting with track &amp; football teams and test athletes.
          </p>
          <p>
            I also led sponsorship for <span className="font-semibold">HackDavis</span>, a hackathon
            with 1,000+ attendees, and raised about $27,000.
          </p>
          <p>
            Outside of code, I&apos;m usually on a soccer or cricket field, at the
            gym, hiking, or with headphones in, chasing the same balance of focus and
            fun that keeps my work interesting.
          </p>
        </div>

        <div className="grid grid-cols-4 grid-rows-3 gap-3 h-[380px] md:h-[420px]">
          <div className="relative col-start-1 col-span-2 row-start-1 row-span-2 rounded-xl overflow-hidden">
            <Image
              src={Picture1}
              alt="Vietnam1"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative col-start-3 col-span-1 row-start-1 row-span-1 rounded-xl overflow-hidden">
            <Image
              src={Picture2}
              alt="Grad"
              fill
              sizes="(max-width: 768px) 25vw, 12vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative col-start-4 col-span-1 row-start-1 row-span-2 rounded-xl overflow-hidden">
            <Image
              src={Picture3}
              alt="Cluster Win"
              fill
              sizes="(max-width: 768px) 25vw, 12vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative col-start-3 col-span-1 row-start-2 row-span-1 rounded-xl overflow-hidden">
            <Image
              src={Picture4}
              alt="As a kid"
              fill
              sizes="(max-width: 768px) 25vw, 12vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative col-start-1 col-span-2 row-start-3 row-span-1 rounded-xl overflow-hidden">
            <Image
              src={Picture5}
              alt="Portrait"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-50 col-start-3 col-span-2 row-start-3 row-span-1 rounded-xl overflow-hidden">
            <Image
              src={Picture6}
              alt="Grad"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default About;
