import flowerRed from "../assets/flower-red.webp";
import { ExternalLink } from "../components/ExternalLink";
import { Section } from "../components/Section";
import { links } from "../content/links";

export const Contact = () => (
  <Section id="contact" as="footer" flower={flowerRed}>
    <h2>Contact</h2>
    <div className="prose">
      <p className="lead">
        For work, find me <ExternalLink href={links.linkedin}>on LinkedIn</ExternalLink>.
      </p>
      <p className="lead">
        For everything else, I'm{" "}
        <ExternalLink href={links.instagram}>on Instagram</ExternalLink>.
      </p>
      <p className="lead">Come say hi!</p>
    </div>
  </Section>
);
