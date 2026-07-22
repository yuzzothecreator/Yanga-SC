export type MatchStatus = "live" | "upcoming" | "finished";

export interface Fixture {
  id: string;
  home: string;
  away: string;
  homeShort: string;
  awayShort: string;
  date: string;
  time: string;
  stadium: string;
  competition: string;
  status: MatchStatus;
  isDerby?: boolean;
  ticketPriceTsh?: number;
}

export interface Result extends Fixture {
  homeScore: number;
  awayScore: number;
  scorers: string[];
  stats: {
    possession: [number, number];
    shots: [number, number];
    shotsOnTarget: [number, number];
    corners: [number, number];
  };
}

export const featuredMatch = {
  home: "Yanga SC",
  away: "Simba SC",
  stadium: "Benjamin Mkapa Stadium",
  status: "upcoming" as MatchStatus,
  competition: "Tanzanian Premier League",
  date: "Sat 26 Jul",
  time: "16:00",
};

export const upcomingMatches: Fixture[] = [
  {
    id: "u1",
    home: "Yanga SC",
    away: "Simba SC",
    homeShort: "YSC",
    awayShort: "SSC",
    date: "Sat 26 Jul 2026",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "Premier League",
    status: "upcoming",
    isDerby: true,
    ticketPriceTsh: 15000,
  },
  {
    id: "u2",
    home: "Azam FC",
    away: "Yanga SC",
    homeShort: "AZM",
    awayShort: "YSC",
    date: "Wed 30 Jul 2026",
    time: "19:00",
    stadium: "Chamazi Stadium",
    competition: "Premier League",
    status: "upcoming",
    ticketPriceTsh: 10000,
  },
  {
    id: "u3",
    home: "Yanga SC",
    away: "Namungo FC",
    homeShort: "YSC",
    awayShort: "NFC",
    date: "Sun 3 Aug 2026",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "Premier League",
    status: "upcoming",
    ticketPriceTsh: 8000,
  },
  {
    id: "u4",
    home: "Yanga SC",
    away: "Al Merreikh",
    homeShort: "YSC",
    awayShort: "ALM",
    date: "Sat 9 Aug 2026",
    time: "18:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "CAF Champions League",
    status: "upcoming",
    ticketPriceTsh: 20000,
  },
];

export const recentResults: Result[] = [
  {
    id: "r1",
    home: "Yanga SC",
    away: "Coastal Union",
    homeShort: "YSC",
    awayShort: "CUF",
    date: "Sun 13 Jul 2026",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "Premier League",
    status: "finished",
    homeScore: 3,
    awayScore: 0,
    scorers: ["Salum (12')", "Mudathir (41')", "Kipanga (78')"],
    stats: {
      possession: [62, 38],
      shots: [18, 7],
      shotsOnTarget: [9, 2],
      corners: [8, 3],
    },
  },
  {
    id: "r2",
    home: "KMC FC",
    away: "Yanga SC",
    homeShort: "KMC",
    awayShort: "YSC",
    date: "Wed 9 Jul 2026",
    time: "16:00",
    stadium: "Chamazi Stadium",
    competition: "Premier League",
    status: "finished",
    homeScore: 1,
    awayScore: 2,
    scorers: ["KMC 34' · Yanga: Maxi (55'), Clement (88')"],
    stats: {
      possession: [44, 56],
      shots: [10, 14],
      shotsOnTarget: [4, 7],
      corners: [4, 6],
    },
  },
  {
    id: "r3",
    home: "Yanga SC",
    away: "Singida Black Stars",
    homeShort: "YSC",
    awayShort: "SBS",
    date: "Sat 5 Jul 2026",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "Premier League",
    status: "finished",
    homeScore: 2,
    awayScore: 2,
    scorers: ["Yanga: Stephane (22'), Pacome (67') · SBS 40', 81'"],
    stats: {
      possession: [58, 42],
      shots: [15, 11],
      shotsOnTarget: [6, 5],
      corners: [7, 4],
    },
  },
];
