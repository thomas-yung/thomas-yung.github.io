export type SectionId = "home" | "about" | "work" | "contact";

/** Scrolls to the section named in a URL hash, or to the top if there isn't one. */
export const scrollToSection = (hash: string, behavior: ScrollBehavior = "auto") => {
  const section = document.getElementById(hash.slice(1));
  const top = section ? section.getBoundingClientRect().top + window.scrollY : 0;
  // "auto" follows scroll-behavior in the CSS.
  window.scrollTo({ top, behavior });
};
