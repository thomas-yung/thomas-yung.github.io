import type { ComponentPropsWithRef, MouseEvent } from "react";
import { scrollToSection, type SectionId } from "../scroll/scrollToSection";

interface SectionLinkProps extends Omit<ComponentPropsWithRef<"a">, "href" | "onClick"> {
  to: SectionId;
}

/** A link to a section of this page. See useSectionHistory for why it isn't a plain #link. */
export const SectionLink = ({ to, ...props }: SectionLinkProps) => {
  const hash = `#${to}`;

  const onClick = (event: MouseEvent) => {
    // Leave "open in new tab" and similar to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (hash !== location.hash) history.pushState(null, "", hash);
    scrollToSection(hash);
  };

  return <a {...props} href={hash} onClick={onClick} />;
};
