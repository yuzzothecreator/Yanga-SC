export interface BracketMatch {
  id: string;
  teamA: string;
  teamB: string;
  scoreA?: number;
  scoreB?: number;
  winner?: string;
}

export interface BracketRound {
  id: string;
  key: "qf" | "sf" | "final";
  matches: BracketMatch[];
}

/**
 * Young Africa Sports Cup / Academy pathway events.
 * Anchored to the real Sevilla FC World Club Alliance partnership (Feb 2026).
 */
export const youthSchedule = [
  {
    id: "s1",
    date: "Aug 2026",
    title: "Academy Open Trials · Zone A",
    venue: "Chamazi Training Complex",
    note: "U-15 & U-17 · Sevilla methodology clinics",
  },
  {
    id: "s2",
    date: "Aug 2026",
    title: "Grassroots Festival · Zone B",
    venue: "Kariakoo Youth Grounds",
    note: "Regional sides from Dar, Coast & Morogoro",
  },
  {
    id: "s3",
    date: "Sep 2026",
    title: "Quarter-Finals",
    venue: "Benjamin Mkapa Annex",
    note: "Knockout begins",
  },
  {
    id: "s4",
    date: "Sep 2026",
    title: "Semi-Finals",
    venue: "Benjamin Mkapa Stadium",
    note: "National broadcast window",
  },
  {
    id: "s5",
    date: "Sep 2026",
    title: "Grand Final",
    venue: "Benjamin Mkapa Stadium",
    note: "Sevilla FC scouting panel present",
  },
];

export const bracketRounds: BracketRound[] = [
  {
    id: "qf",
    key: "qf",
    matches: [
      { id: "qf1", teamA: "Yanga Academy U17", teamB: "Mwanza Stars" },
      { id: "qf2", teamA: "Arusha Lions", teamB: "Dodoma United Youth" },
      { id: "qf3", teamA: "Coastal Juniors", teamB: "Mbeya Elite" },
      { id: "qf4", teamA: "Simba Youth", teamB: "Morogoro Titans" },
    ],
  },
  {
    id: "sf",
    key: "sf",
    matches: [
      { id: "sf1", teamA: "Winner QF1", teamB: "Winner QF2" },
      { id: "sf2", teamA: "Winner QF3", teamB: "Winner QF4" },
    ],
  },
  {
    id: "final",
    key: "final",
    matches: [{ id: "f1", teamA: "Winner SF1", teamB: "Winner SF2" }],
  },
];

export const venues = [
  "Benjamin Mkapa Stadium (60,000)",
  "Chamazi Training Complex",
  "Kariakoo Youth Grounds",
  "National Stadium Annex",
];

export const partnership = {
  partner: "Sevilla FC",
  program: "World Club Alliance Program",
  signed: "February 2026",
  presidents: {
    yanga: "Eng. Hersi Ally Said",
    sevilla: "José María del Nido Carrasco",
  },
  focus: [
    "Coach education & technical development",
    "Youth talent identification & pathway structuring",
    "Club operations & football business expertise",
  ],
  image: "/images/youth/sevilla.jpg",
  pitchImage: "/images/youth/academy-pitch.jpg",
};
