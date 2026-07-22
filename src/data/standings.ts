export interface StandingRow {
  rank: number;
  club: string;
  short: string;
  isYanga?: boolean;
  gp: number;
  w: number;
  d: number;
  l: number;
  gf: number;
  ga: number;
  gd: number;
  pts: number;
}

export const standings: StandingRow[] = [
  {
    rank: 1,
    club: "Young Africans SC",
    short: "Yanga",
    isYanga: true,
    gp: 28,
    w: 22,
    d: 4,
    l: 2,
    gf: 58,
    ga: 14,
    gd: 44,
    pts: 70,
  },
  {
    rank: 2,
    club: "Simba SC",
    short: "Simba",
    gp: 28,
    w: 20,
    d: 5,
    l: 3,
    gf: 52,
    ga: 18,
    gd: 34,
    pts: 65,
  },
  {
    rank: 3,
    club: "Azam FC",
    short: "Azam",
    gp: 28,
    w: 17,
    d: 6,
    l: 5,
    gf: 45,
    ga: 22,
    gd: 23,
    pts: 57,
  },
  {
    rank: 4,
    club: "Singida Black Stars",
    short: "SBS",
    gp: 28,
    w: 14,
    d: 7,
    l: 7,
    gf: 38,
    ga: 28,
    gd: 10,
    pts: 49,
  },
  {
    rank: 5,
    club: "Namungo FC",
    short: "Namungo",
    gp: 28,
    w: 12,
    d: 8,
    l: 8,
    gf: 34,
    ga: 30,
    gd: 4,
    pts: 44,
  },
  {
    rank: 6,
    club: "Coastal Union",
    short: "Coastal",
    gp: 28,
    w: 11,
    d: 7,
    l: 10,
    gf: 31,
    ga: 33,
    gd: -2,
    pts: 40,
  },
  {
    rank: 7,
    club: "KMC FC",
    short: "KMC",
    gp: 28,
    w: 9,
    d: 9,
    l: 10,
    gf: 27,
    ga: 32,
    gd: -5,
    pts: 36,
  },
  {
    rank: 8,
    club: "Mtibwa Sugar",
    short: "Mtibwa",
    gp: 28,
    w: 8,
    d: 8,
    l: 12,
    gf: 24,
    ga: 35,
    gd: -11,
    pts: 32,
  },
];
