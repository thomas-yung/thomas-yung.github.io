import type { ReactNode } from "react";
import flowersLarge from "./img/flowers-1800.webp";
import flowersSmall from "./img/flowers-900.webp";
import { links } from "./links";

const experience = [
  { place: "Palantir", detail: "Product software engineer", dates: "2022 – present" },
  { place: "Improbable", detail: "", dates: "2020 – 2022" },
  { place: "Moore Capital", detail: "", dates: "" },
  { place: "Imperial College London", detail: "First class degree", dates: "Graduated 2020" },
];

export const App = () => (
  <>
    <header className="hero">
      <nav className="nav" aria-label="Main">
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#contact">Contact</a>
        <ExternalLink href={links.blog}>Blog</ExternalLink>
      </nav>
      <div className="intro">
        <h1>Thomas Yung</h1>
        <p>Full stack software engineer at Palantir, living in London.</p>
        <div className="actions">
          <ExternalLink className="button" href={links.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink className="button secondary" href={links.resume}>Resume</ExternalLink>
        </div>
      </div>
      <figure className="art">
        <img
          src={flowersLarge}
          srcSet={`${flowersSmall} 900w, ${flowersLarge} 1800w`}
          sizes="(max-width: 800px) 108vw, 64vw"
          width={1800}
          height={1193}
          alt="Ink and paint drawing of large blue, orange and crimson flowers"
          fetchPriority="high"
        />
        <figcaption>Artwork by Louisa Yung</figcaption>
      </figure>
    </header>

    <main>
      <section id="about">
        <h2>About</h2>
        <div className="prose">
          <p className="lead">Hello, world! I'm Tom.</p>
          <p>I grew up in Manchester but have lived in London since I moved here for university.</p>
          <p>
            Music is a big part of my life. You can see what I've been listening to{" "}
            <ExternalLink href={links.lastfm}>on my Last.fm</ExternalLink>.
          </p>
          <p>
            I love to travel and I love to eat. I've been trying to write up trips I've been on{" "}
            <ExternalLink href={links.blog}>on my blog</ExternalLink>.
          </p>
        </div>
      </section>

      <section id="work">
        <h2>Work</h2>
        <div>
          <div className="prose">
            <p className="lead">
              Solving the problem is most interesting to me. I use whatever tools are best for the
              job, rather than sticking to what I know.
            </p>
          </div>
          <ul className="experience">
            {experience.map(({ place, detail, dates }) => (
              <li key={place}>
                <h3>{place}</h3>
                {detail && <p>{detail}</p>}
                {dates && <p className="dates">{dates}</p>}
              </li>
            ))}
          </ul>
          <p>
            The most up-to-date version is{" "}
            <ExternalLink href={links.resume}>on my resume</ExternalLink>.
          </p>
        </div>
      </section>
    </main>

    <footer id="contact">
      <div className="footer-inner">
        <h2>Contact</h2>
        <div className="prose">
          <p className="lead">
            For anything work related, the best way to reach me is{" "}
            <ExternalLink href={links.linkedin}>via LinkedIn</ExternalLink>.
          </p>
          <p className="lead">
            For everything else,{" "}
            <ExternalLink href={links.instagram}>Instagram is the place</ExternalLink>.
          </p>
        </div>
      </div>
    </footer>
  </>
);

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

const ExternalLink = ({ href, className, children }: ExternalLinkProps) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);
