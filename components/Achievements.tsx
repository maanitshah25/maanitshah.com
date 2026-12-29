import Section from "./Section";
import Reveal from "./Reveal";
import CertificateCarousel, { Certificate } from "./CertificateCarousel";
import Coursera1 from "../public/Coursera1-img.png";
import Coursera2 from "../public/Coursera2-img.png";
import Coursera3 from "../public/Coursera3-img.png";
import Coursera4 from "../public/Coursera4-img.png";
import Coursera5 from "../public/Coursera5-img.png";
import Coursera6 from "../public/Coursera6-img.png";
import Claude1 from "../public/Claude1-img.png";

// Every title, year and line below is printed on the certificate itself.
const CERTIFICATES: Certificate[] = [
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
    <Reveal>
      <CertificateCarousel items={CERTIFICATES} />
    </Reveal>
  </Section>
);

export default Achievements;
