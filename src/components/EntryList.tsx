import type { Entry } from "../content/experience";
import "./EntryList.css";

interface EntryListProps {
  entries: Entry[];
}

export const EntryList = ({ entries }: EntryListProps) => (
  <ul className="entries">
    {entries.map(({ place, dates, role, summary }) => (
      <li key={place} className="entry">
        <h3 className="entry-place">{place}</h3>
        <p className="entry-dates">{dates}</p>
        <p className="entry-role">{role}</p>
        {summary && <p className="entry-summary">{summary}</p>}
      </li>
    ))}
  </ul>
);
