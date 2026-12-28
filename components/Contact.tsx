import { FaGithub, FaLinkedin, FaSpotify } from "react-icons/fa";
import { FiFileText, FiMail } from "react-icons/fi";
import Section from "./Section";

const LINKS = [
  { href: "https://www.linkedin.com/in/maanit-shah", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://github.com/maanitshah25", label: "GitHub", Icon: FaGithub },
  { href: "/resume.pdf", label: "Resume", Icon: FiFileText },
  { href: "https://open.spotify.com/user/82eo4p5gg9zsjv9745hyvqald", label: "Spotify", Icon: FaSpotify },
];

const Contact = () => {
  return (
    <Section id="Contact" eyebrow="Contact" title="Let's talk">
      <p className="max-w-2xl text-lg leading-relaxed text-text">
        I&apos;m looking for entry-level SWE, AI Engineer, Forward Deployed and Frontend roles,
        starting January 2027. I&apos;m in the Bay Area and open to relocating.
      </p>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        Hiring, building something, or just want to say hi? Send me a note.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="mailto:maanithshah1@gmail.com" className="btn-solid gap-2">
          <FiMail size={16} aria-hidden="true" />
          Email me
        </a>
        {LINKS.map(({ href, label, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-outline gap-2">
            <Icon size={16} aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </Section>
  );
};

export default Contact;
