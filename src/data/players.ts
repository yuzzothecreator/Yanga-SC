export type Position = "GK" | "DF" | "MF" | "FW";

export interface Player {
  id: string;
  name: string;
  number: number;
  position: Position;
  nationality: string;
  flag: string;
  goals: number;
  cleanSheets?: number;
  accent: string;
}

export const players: Player[] = [
  {
    id: "p1",
    name: "Djigui Diarra",
    number: 39,
    position: "GK",
    nationality: "Mali",
    flag: "🇲🇱",
    goals: 0,
    cleanSheets: 14,
    accent: "#006B3C",
  },
  {
    id: "p2",
    name: "Ali Amani",
    number: 1,
    position: "GK",
    nationality: "Tanzania",
    flag: "🇹🇿",
    goals: 0,
    cleanSheets: 6,
    accent: "#0B4F26",
  },
  {
    id: "p3",
    name: "Ibrahim Hamad",
    number: 5,
    position: "DF",
    nationality: "Tanzania",
    flag: "🇹🇿",
    goals: 2,
    accent: "#006B3C",
  },
  {
    id: "p4",
    name: "Dickson Job",
    number: 2,
    position: "DF",
    nationality: "Tanzania",
    flag: "🇹🇿",
    goals: 1,
    accent: "#0B4F26",
  },
  {
    id: "p5",
    name: "Bakari Mwamnyeto",
    number: 4,
    position: "DF",
    nationality: "Tanzania",
    flag: "🇹🇿",
    goals: 3,
    accent: "#006B3C",
  },
  {
    id: "p6",
    name: "Ibrahim Bacca",
    number: 15,
    position: "DF",
    nationality: "Tanzania",
    flag: "🇹🇿",
    goals: 0,
    accent: "#0B4F26",
  },
  {
    id: "p7",
    name: "Khalid Aucho",
    number: 6,
    position: "MF",
    nationality: "Uganda",
    flag: "🇺🇬",
    goals: 4,
    accent: "#F0B300",
  },
  {
    id: "p8",
    name: "Mudathir Yahya",
    number: 8,
    position: "MF",
    nationality: "Tanzania",
    flag: "🇹🇿",
    goals: 7,
    accent: "#FFD100",
  },
  {
    id: "p9",
    name: "Duke Abuya",
    number: 10,
    position: "MF",
    nationality: "Kenya",
    flag: "🇰🇪",
    goals: 5,
    accent: "#F0B300",
  },
  {
    id: "p10",
    name: "Stephane Aziz Ki",
    number: 17,
    position: "FW",
    nationality: "Burkina Faso",
    flag: "🇧🇫",
    goals: 12,
    accent: "#FFD100",
  },
  {
    id: "p11",
    name: "Pacome Zouzoua",
    number: 7,
    position: "FW",
    nationality: "Côte d'Ivoire",
    flag: "🇨🇮",
    goals: 15,
    accent: "#F0B300",
  },
  {
    id: "p12",
    name: "Clement Mzize",
    number: 9,
    position: "FW",
    nationality: "Tanzania",
    flag: "🇹🇿",
    goals: 11,
    accent: "#FFD100",
  },
];
