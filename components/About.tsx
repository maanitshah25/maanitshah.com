import Image, { StaticImageData } from "next/image";
import Section from "./Section";
import Reveal from "./Reveal";
import Currently from "./Currently";
import VietnamMountains from "../public/vietnam-2.jpg";
import VietnamCoast from "../public/vietnam-1.jpg";
import Graduation from "../public/grad.jpg";
import ClusterWin from "../public/cluster-win.jpg";
import Friends from "../public/friends.jpg";
import Bungee from "../public/bungee.jpg";

type Photo = { image: StaticImageData; caption: string; alt: string; position?: string };

const PHOTOS: Photo[] = [
  {
    image: VietnamMountains,
    caption: "Up in the mountains, Vietnam",
    alt: "Maanit in sunglasses on a stone stairway, with a pagoda and green mountains behind him in Vietnam",
    position: "38% 50%",
  },
  {
    image: Graduation,
    caption: "Graduation day",
    alt: "Maanit and a friend smiling in blue caps and gowns with gold stoles",
  },
  {
    image: ClusterWin,
    caption: "Won the Cluster Cup with my COSMOS mentees, then read their card",
    alt: "Maanit wearing a gold medal and holding a bouquet, reading a card from the COSMOS Cluster 13 students he mentored at UC Davis",
    position: "50% 70%",
  },
  {
    image: VietnamCoast,
    caption: "Down by the coast, Vietnam",
    alt: "Maanit standing on a large boulder above a curved bay in Vietnam",
    position: "50% 60%",
  },
  {
    image: Friends,
    caption: "Sunset with friends",
    alt: "Maanit and six friends standing arm in arm on a wooden deck at sunset",
  },
  {
    image: Bungee,
    caption: "Just hanging out",
    alt: "Maanit in a harness, hanging from a bungee rope in front of a cliff",
    position: "42% 50%",
  },
];

const About = () => {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <Reveal className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
        <div className="space-y-4 text-base leading-relaxed text-text">
          <p>
            I&apos;m a software engineer in the Bay Area who likes turning ideas into shipped
            products. I graduated from UC Davis in December 2026 with a B.S. in Computer Science
            and a minor in Technology Management.
          </p>
          <p>
            Most of what I build is AI. At <span className="font-semibold">TechEquity</span>, I
            work on local LLM agents.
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
        <Currently />
      </Reveal>

      <Reveal className="mt-12">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {PHOTOS.map(({ image, caption, alt, position }) => (
            <li key={caption}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 180px, (min-width: 640px) 33vw, 50vw"
                    style={{ objectPosition: position }}
                    className="object-cover transition-transform duration-300 motion-safe:hover:scale-105"
                  />
                </div>
                <figcaption className="mt-2 text-sm leading-snug text-muted">{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
};

export default About;
