import type { ReactNode } from "react";
import type { SectionId } from "../scroll/scrollToSection";
import { HomeLink } from "./HomeLink";
import "./Section.css";

interface SectionProps {
  id: SectionId;
  as?: "section" | "footer";
  /** A single flower from the artwork, shown in the bottom right. */
  flower?: string;
  children: ReactNode;
}

/** A full-screen page, with a heading on the left and content on the right. */
export const Section = ({ id, as: Tag = "section", flower, children }: SectionProps) => (
  <Tag id={id} className={flower ? "section has-flower" : "section"}>
    <HomeLink />
    {children}
    {flower && <img className="flower" src={flower} alt="" />}
  </Tag>
);
