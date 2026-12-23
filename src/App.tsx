import { useSectionHistory } from "./scroll/useSectionHistory";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Work } from "./sections/Work";

export const App = () => {
  useSectionHistory();

  return (
    <>
      <Hero />
      <main>
        <About />
        <Work />
      </main>
      <Contact />
    </>
  );
};
