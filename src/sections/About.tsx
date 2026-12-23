import flowerBlue from "../assets/flower-blue.webp";
import { ExternalLink } from "../components/ExternalLink";
import { Section } from "../components/Section";
import { links } from "../content/links";

export const About = () => (
  <Section id="about" flower={flowerBlue}>
    <h2>About</h2>
    <div className="prose">
      <p className="lead">Hello, world! I'm Tom.</p>
      <p>I grew up in Manchester but have lived in London since I moved here for university.</p>
      <p>
        Music is a big part of my life. See what I've been listening to{" "}
        <ExternalLink href={links.lastfm}>on my Last.fm</ExternalLink>.
      </p>
      <p>
        I love to travel and I love to eat. I've been trying to write up my trips{" "}
        <ExternalLink href={links.blog}>on my blog</ExternalLink>.
      </p>
    </div>
  </Section>
);
