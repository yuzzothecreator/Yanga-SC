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
  note?: string;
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

/** Featured banner — 2025/26 Kariakoo Derby (RSSSF Round 22, 3 May 2026) */
export const featuredMatch = {
  home: "Yanga SC",
  away: "Simba SC",
  stadium: "KMC Complex Stadium, Dar es Salaam",
  status: "finished" as MatchStatus,
  competition: "NBC Premier League 2025/26",
  date: "Sun 3 May 2026",
  time: "18:00",
  score: "2–2",
  note: "Kariakoo Derby · Season champions Yanga finished 1st with 75 pts",
};

/** Next competitive outlook — CAF / new season prep (post 2025/26 title) */
export const upcomingMatches: Fixture[] = [
  {
    id: "u1",
    home: "Yanga SC",
    away: "TBD (CAF Draw)",
    homeShort: "YSC",
    awayShort: "CAF",
    date: "Aug–Sep 2026",
    time: "TBC",
    stadium: "Benjamin Mkapa Stadium",
    competition: "CAF Champions League 2026/27 Qualifiers",
    status: "upcoming",
    ticketPriceTsh: 20000,
    note: "As 2025/26 NBC Premier League Champions",
  },
  {
    id: "u2",
    home: "Yanga SC",
    away: "Simba SC",
    homeShort: "YSC",
    awayShort: "SSC",
    date: "TBC 2026/27",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "NBC Premier League",
    status: "upcoming",
    isDerby: true,
    ticketPriceTsh: 15000,
    note: "Kariakoo Derby · next season",
  },
  {
    id: "u3",
    home: "Azam FC",
    away: "Yanga SC",
    homeShort: "AZM",
    awayShort: "YSC",
    date: "TBC 2026/27",
    time: "19:00",
    stadium: "Azam Complex, Dar es Salaam",
    competition: "NBC Premier League",
    status: "upcoming",
    ticketPriceTsh: 10000,
  },
  {
    id: "u4",
    home: "Yanga SC",
    away: "Coastal Union",
    homeShort: "YSC",
    awayShort: "CUF",
    date: "TBC 2026/27",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "NBC Premier League",
    status: "upcoming",
    ticketPriceTsh: 8000,
  },
];

/** Verified NBC Premier League 2025/26 results (source: RSSSF) */
export const recentResults: Result[] = [
  {
    id: "r1",
    home: "JKT Tanzania",
    away: "Yanga SC",
    homeShort: "JKT",
    awayShort: "YSC",
    date: "Tue 30 Jun 2026",
    time: "16:00",
    stadium: "National venue",
    competition: "NBC Premier League · Round 30",
    status: "finished",
    homeScore: 0,
    awayScore: 3,
    scorers: [
      "Prince Dube",
      "Maxi Nzengeli",
      "Clement Mzize — title sealed (75 pts)",
    ],
    stats: {
      possession: [38, 62],
      shots: [6, 16],
      shotsOnTarget: [1, 8],
      corners: [3, 7],
    },
  },
  {
    id: "r2",
    home: "Yanga SC",
    away: "TRA United",
    homeShort: "YSC",
    awayShort: "TRA",
    date: "Fri 27 Jun 2026",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "NBC Premier League · Round 29",
    status: "finished",
    homeScore: 3,
    awayScore: 0,
    scorers: ["Yanga 3–0 TRA United — Mkapa fortress"],
    stats: {
      possession: [61, 39],
      shots: [17, 5],
      shotsOnTarget: [9, 2],
      corners: [8, 2],
    },
  },
  {
    id: "r3",
    home: "Yanga SC",
    away: "Azam FC",
    homeShort: "YSC",
    awayShort: "AZM",
    date: "Tue 24 Jun 2026",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "NBC Premier League · Round 28",
    status: "finished",
    homeScore: 3,
    awayScore: 0,
    scorers: ["Yanga 3–0 Azam FC — title-run statement"],
    stats: {
      possession: [55, 45],
      shots: [14, 8],
      shotsOnTarget: [7, 3],
      corners: [6, 4],
    },
  },
  {
    id: "r4",
    home: "Simba SC",
    away: "Yanga SC",
    homeShort: "SSC",
    awayShort: "YSC",
    date: "Sun 3 May 2026",
    time: "18:00",
    stadium: "KMC Complex Stadium, Dar es Salaam",
    competition: "NBC Premier League · Kariakoo Derby",
    status: "finished",
    isDerby: true,
    homeScore: 2,
    awayScore: 2,
    scorers: ["Kariakoo Derby ended 2–2 (HT 2–1)"],
    stats: {
      possession: [49, 51],
      shots: [12, 13],
      shotsOnTarget: [5, 6],
      corners: [5, 5],
    },
  },
  {
    id: "r5",
    home: "Yanga SC",
    away: "Coastal Union",
    homeShort: "YSC",
    awayShort: "CUF",
    date: "Sat 9 May 2026",
    time: "16:00",
    stadium: "Benjamin Mkapa Stadium",
    competition: "NBC Premier League · Round 21",
    status: "finished",
    homeScore: 3,
    awayScore: 0,
    scorers: ["Yanga 3–0 Coastal Union"],
    stats: {
      possession: [64, 36],
      shots: [18, 6],
      shotsOnTarget: [10, 2],
      corners: [9, 3],
    },
  },
  {
    id: "r6",
    home: "Yanga SC",
    away: "Simba SC",
    homeShort: "YSC",
    awayShort: "SSC",
    date: "Sun 1 Mar 2026",
    time: "20:15",
    stadium: "New Amaan Complex, Zanzibar",
    competition: "NBC Premier League · Kariakoo Derby",
    status: "finished",
    isDerby: true,
    homeScore: 0,
    awayScore: 0,
    scorers: ["Goalless draw in Zanzibar"],
    stats: {
      possession: [52, 48],
      shots: [11, 9],
      shotsOnTarget: [3, 3],
      corners: [6, 4],
    },
  },
];
