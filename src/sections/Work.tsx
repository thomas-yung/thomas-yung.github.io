import { EntryList } from "../components/EntryList";
import { ExternalLink } from "../components/ExternalLink";
import { Section } from "../components/Section";
import { education, jobs } from "../content/experience";
import { links } from "../content/links";
import "./Work.css";

export const Work = () => (
  <Section id="work">
    <div className="work-heading">
      <h2>Work</h2>
      <ExternalLink className="cv-link" href={links.cv}>
        View CV
      </ExternalLink>
    </div>
    <p className="work-intro lead">
      What I enjoy most is solving the problem. I'll use whatever tools suit the job, even if I have
      to learn them first.
    </p>
    <EntryList entries={jobs} />
    <h2 className="education-heading">Education</h2>
    <EntryList entries={education} />
  </Section>
);
