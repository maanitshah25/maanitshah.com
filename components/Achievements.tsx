import Image, { StaticImageData } from "next/image";
import Section from "./Section";
import Reveal from "./Reveal";
import Coursera1 from "../public/Coursera1-img.png";
import Coursera2 from "../public/Coursera2-img.png";
import Coursera3 from "../public/Coursera3-img.png";
import Coursera4 from "../public/Coursera4-img.png";
import Coursera5 from "../public/Coursera5-img.png";
import Coursera6 from "../public/Coursera6-img.png";
import Claude1 from "../public/Claude1-img.png";

type Achievement = { title: string; year?: string; context: string; alt: string; image: StaticImageData };

// Every title, year and line below is printed on the certificate itself.
const ACHIEVEMENTS: Achievement[] = [
  {
    title: "AI Fluency: Framework & Foundations",
    context: "Certificate of completion from Anthropic.",
    alt: "Anthropic certificate of completion for AI Fluency: Framework & Foundations, awarded to Maanit Shah",
    image: Claude1,
  },
  {
    title: "Cybersecurity for Everyone",
    year: "2023",
    context: "University of Maryland course on Coursera.",
    alt: "Coursera certificate for Cybersecurity for Everyone from the University of Maryland, dated September 7, 2023",
    image: Coursera4,
  },
  {
    title: "Coding for Everyone: C and C++",
    year: "2022",
    context: "Four-course UC Santa Cruz specialization on Coursera.",
    alt: "Coursera specialization certificate for Coding for Everyone: C and C++ from UC Santa Cruz, dated August 11, 2022",
    image: Coursera3,
  },
  {
    title: "Java Programming and Software Engineering Fundamentals",
    year: "2022",
    context: "Five-course Duke University specialization on Coursera.",
    alt: "Coursera specialization certificate for Java Programming and Software Engineering Fundamentals from Duke University, dated March 30, 2022",
    image: Coursera2,
  },
  {
    title: "Learn to Program: The Fundamentals",
    year: "2020",
    context: "University of Toronto course on Coursera.",
    alt: "Coursera certificate for Learn to Program: The Fundamentals from the University of Toronto, dated June 24, 2020",
    image: Coursera1,
  },
  {
    title: "Sastra Prathibha Contest, Certificate of Excellence",
    year: "2020",
    context: "Passed the Elementary level and qualified for Intermediate. Science India Forum, UAE.",
    alt: "Science India Forum UAE Certificate of Excellence for qualifying to the Intermediate level of the Sastra Prathibha Contest 2020",
    image: Coursera5,
  },
  {
    title: "Sastra Prathibha Contest, Certificate of Appreciation",
    year: "2020",
    context: "Took part at the Elementary level, Senior category. Science India Forum, UAE.",
    alt: "Science India Forum UAE Certificate of Appreciation for taking part in the Sastra Prathibha Contest 2020",
    image: Coursera6,
  },
];

const Achievements = () => (
  <Section eyebrow="More" title="Other Achievements">
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {ACHIEVEMENTS.map(({ title, year, context, alt, image }, i) => (
        <li key={title}>
          <Reveal delay={(i % 4) * 60}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-3 font-display text-lg font-medium leading-snug text-text">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {year && <span className="font-medium text-text">{year}. </span>}
              {context}
            </p>
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);

export default Achievements;
