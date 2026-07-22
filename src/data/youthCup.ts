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

export const youthSchedule = [
  {
    id: "s1",
    date: "Aug 12–14",
    title: "Group Stage · Zone A",
    venue: "Chamazi Training Complex",
    note: "U-15 & U-17 academies",
  },
  {
    id: "s2",
    date: "Aug 16–18",
    title: "Group Stage · Zone B",
    venue: "Kariakoo Youth Grounds",
    note: "Regional grassroots sides",
  },
  {
    id: "s3",
    date: "Aug 20–21",
    title: "Quarter-Finals",
    venue: "Benjamin Mkapa Annex",
    note: "Knockout begins",
  },
  {
    id: "s4",
    date: "Aug 23",
    title: "Semi-Finals",
    venue: "Benjamin Mkapa Stadium",
    note: "National broadcast",
  },
  {
    id: "s5",
    date: "Aug 25",
    title: "Grand Final",
    venue: "Benjamin Mkapa Stadium",
    note: "Sevilla FC scouts present",
  },
];

export const bracketRounds: BracketRound[] = [
  {
    id: "qf",
    key: "qf",
    matches: [
      {
        id: "qf1",
        teamA: "Yanga Academy U17",
        teamB: "Mwanza Stars",
        scoreA: 3,
        scoreB: 1,
        winner: "Yanga Academy U17",
      },
      {
        id: "qf2",
        teamA: "Arusha Lions",
        teamB: "Dodoma United Youth",
        scoreA: 2,
        scoreB: 2,
        winner: "Arusha Lions",
      },
      {
        id: "qf3",
        teamA: "Coastal Juniors",
        teamB: "Mbeya Elite",
        scoreA: 1,
        scoreB: 0,
        winner: "Coastal Juniors",
      },
      {
        id: "qf4",
        teamA: "Simba Youth",
        teamB: "Morogoro Titans",
        scoreA: 2,
        scoreB: 0,
        winner: "Simba Youth",
      },
    ],
  },
  {
    id: "sf",
    key: "sf",
    matches: [
      {
        id: "sf1",
        teamA: "Yanga Academy U17",
        teamB: "Arusha Lions",
        scoreA: 2,
        scoreB: 1,
        winner: "Yanga Academy U17",
      },
      {
        id: "sf2",
        teamA: "Coastal Juniors",
        teamB: "Simba Youth",
        scoreA: 0,
        scoreB: 1,
        winner: "Simba Youth",
      },
    ],
  },
  {
    id: "final",
    key: "final",
    matches: [
      {
        id: "f1",
        teamA: "Yanga Academy U17",
        teamB: "Simba Youth",
        scoreA: undefined,
        scoreB: undefined,
      },
    ],
  },
];

export const venues = [
  "Benjamin Mkapa Stadium",
  "Chamazi Training Complex",
  "Kariakoo Youth Grounds",
  "National Stadium Annex",
];
