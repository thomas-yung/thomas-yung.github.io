import { useEffect, useRef, useState } from "react";
import { SectionLink } from "./SectionLink";
import "./HomeLink.css";

/** Fades in only while its section is at the top of the screen. */
export const HomeLink = () => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.at(-1)?.isIntersecting ?? false),
      // Only the top 15% of the screen counts. Not a threshold of 1, which
      // rounding of fractional pixels can stop it from ever reaching.
      { rootMargin: "0px 0px -85% 0px", threshold: 0.9 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionLink ref={ref} to="home" className={visible ? "home-link visible" : "home-link"}>
      Thomas Yung
    </SectionLink>
  );
};
