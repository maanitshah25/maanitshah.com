import React from "react";
import Image from "next/image";
import Section from "./Section";
import Reveal from "./Reveal";
import Coursera1 from "../public/Coursera1-img.png";
import Coursera2 from "../public/Coursera2-img.png";
import Coursera3 from "../public/Coursera3-img.png";
import Coursera4 from "../public/Coursera4-img.png";
import Coursera5 from "../public/Coursera5-img.png";
import Coursera6 from "../public/Coursera6-img.png";
import Claude1 from "../public/Claude1-img.png";

const Achievements = () => {
  return (
    <Section eyebrow="More" title="Other Achievements">
      <Reveal className="carousel">
        <div className="carousel-track">
          <Image src={Coursera1} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera2} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera3} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera5} alt="" className="carousel-item rounded-lg" />
          <Image src={Claude1} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera4} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera6} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera1} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera2} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera3} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera5} alt="" className="carousel-item rounded-lg" />
          <Image src={Claude1} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera4} alt="" className="carousel-item rounded-lg" />
          <Image src={Coursera6} alt="" className="carousel-item rounded-lg" />
        </div>
      </Reveal>
    </Section>
  );
};

export default Achievements;
