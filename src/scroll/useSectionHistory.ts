import { useLayoutEffect } from "react";
import { scrollToSection } from "./scrollToSection";

/**
 * Scrolls to the section in the URL on load and on back/forward.
 *
 * The browser's own handling misbehaves with CSS scroll snapping: after going
 * back, Chrome jumps to the section it last snapped to before scrolling.
 */
export const useSectionHistory = () => {
  useLayoutEffect(() => {
    history.scrollRestoration = "manual";
    scrollToSection(location.hash, "instant");

    const onPopState = () => scrollToSection(location.hash);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
};
