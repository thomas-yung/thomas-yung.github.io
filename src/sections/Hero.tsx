import flowersLarge from "../assets/flowers-1800.webp";
import flowersSmall from "../assets/flowers-900.webp";
import instagram from "../assets/instagram.svg";
import linkedin from "../assets/linkedin.svg";
import { ExternalLink } from "../components/ExternalLink";
import { SectionLink } from "../components/SectionLink";
import { links } from "../content/links";
import "./Hero.css";

export const Hero = () => (
  <header className="hero" id="home">
    <div className="intro">
      <h1>Thomas Yung</h1>
      <p className="tagline">Engineering team lead in London</p>
      <nav className="menu" aria-label="Main">
        <SectionLink to="about">About</SectionLink>
        <SectionLink to="work">Work</SectionLink>
        <SectionLink to="contact">Contact</SectionLink>
      </nav>
      <div className="social">
        <ExternalLink href={links.instagram}>
          <img src={instagram} alt="Instagram" />
        </ExternalLink>
        <ExternalLink href={links.linkedin}>
          <img src={linkedin} alt="LinkedIn" />
        </ExternalLink>
      </div>
    </div>
    <figure className="art">
      <img
        src={flowersLarge}
        srcSet={`${flowersSmall} 900w, ${flowersLarge} 1800w`}
        sizes="(max-width: 900px) 108vw, 64vw"
        width={1800}
        height={1193}
        alt="Ink and paint drawing of large blue, orange and crimson flowers"
        fetchPriority="high"
      />
      <figcaption>Artwork by Louisa Yung</figcaption>
    </figure>
  </header>
);
