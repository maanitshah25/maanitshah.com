import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaDiscord,
  FaInstagram,
  FaSpotify,
} from "react-icons/fa";
import { AiFillMail } from "react-icons/ai";
import Section from "./Section";

const Contact = () => {
  return (
    <Section id="Contact" eyebrow="Get in touch" title="Contact">
      <p className="max-w-xl text-base leading-relaxed text-text">
        Have an opportunity or idea worth exploring? My inbox is always open —
        reach out by email or say hi on social.
      </p>
      <div className="-ml-2.5 flex flex-wrap gap-1 py-6 text-2xl sm:gap-4 md:text-3xl">
        <a
          href="mailto:maanithshah1@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-2.5 transition-colors duration-200 hover:bg-surface"
          aria-label="Email"
        >
          <AiFillMail />
        </a>
        <a
          href="http://www.linkedin.com/in/maanit-shah"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-2.5 transition-colors duration-200 hover:bg-surface"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/maanitshah25"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-2.5 transition-colors duration-200 hover:bg-surface"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.instagram.com/_maanitshah?igsh=MXU2bjNjankwMTR5OQ%3D%3D&utm_source=qr"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-2.5 transition-colors duration-200 hover:bg-surface"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://discord.com/channels/maanitshah25"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-2.5 transition-colors duration-200 hover:bg-surface"
          aria-label="Discord"
        >
          <FaDiscord />
        </a>
        <a
          href="https://open.spotify.com/user/82eo4p5gg9zsjv9745hyvqald?si=914c536b9f704ad3"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-2.5 transition-colors duration-200 hover:bg-surface"
          aria-label="Spotify"
        >
          <FaSpotify />
        </a>
      </div>
    </Section>
  );
};

export default Contact;
