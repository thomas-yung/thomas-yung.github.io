export interface Entry {
  place: string;
  dates: string;
  role: string;
  summary?: string;
}

export const jobs: Entry[] = [
  {
    place: "Palantir",
    dates: "2022 – present",
    role: "Team Lead, previously Software Engineer",
    summary:
      "I lead a team of four engineers and a product designer. We build developer tools and code review platforms, and I still write code, including a VS Code extension for Palantir Foundry.",
  },
  {
    place: "Improbable",
    dates: "2020 – 2022",
    role: "Software Engineer",
    summary:
      "I helped players on different platforms play MechWarrior 5 together, and ran cloud infrastructure for games with 10,000 concurrent players.",
  },
  {
    place: "Moore Capital",
    dates: "2019",
    role: "Software Engineer Intern",
    summary: "I built a web app for the firm's traders to analyse their portfolios.",
  },
];

export const education: Entry[] = [
  {
    place: "Imperial College London",
    dates: "2016 – 2020",
    role: "MEng Computing, First Class Honours",
  },
];
