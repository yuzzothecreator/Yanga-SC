export type NewsBadge =
  | "Match Preview"
  | "Transfer News"
  | "Youth Cup"
  | "Community";

export interface NewsItem {
  id: string;
  title: string;
  titleSw: string;
  excerpt: string;
  excerptSw: string;
  badge: NewsBadge;
  date: string;
  imageTone: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "n1",
    title: "Derby Preview: Yanga vs Simba — What to Expect",
    titleSw: "Utangulizi wa Derby: Yanga dhidi ya Simba",
    excerpt:
      "Tactical keys, form guide and ticket information ahead of the Dar es Salaam Derby at Benjamin Mkapa.",
    excerptSw:
      "Muhimu wa mbinu, hali ya timu na taarifa za tiketi kabla ya Derby ya Dar es Salaam.",
    badge: "Match Preview",
    date: "21 Jul 2026",
    imageTone: "#006B3C",
  },
  {
    id: "n2",
    title: "Youth Cup 2026 Registration Now Open",
    titleSw: "Usajili wa Kombe la Vijana 2026 Umeanza",
    excerpt:
      "Academies and grassroots clubs across Tanzania can register for the Young Africa Sports Cup.",
    excerptSw:
      "Vyuo na klabu za grassroots kote Tanzania zinaweza kujisajili kwa Young Africa Sports Cup.",
    badge: "Youth Cup",
    date: "18 Jul 2026",
    imageTone: "#F0B300",
  },
  {
    id: "n3",
    title: "Squad Update: Midfield Reinforcement Incoming",
    titleSw: "Taarifa ya Kikosi: Uimarishaji wa Midfield Unakuja",
    excerpt:
      "Technical staff confirm advanced talks for a creative midfielder ahead of the CAF campaign.",
    excerptSw:
      "Timu ya ufundi inathibitisha mazungumzo ya mchezaji wa kati kabla ya kampeni ya CAF.",
    badge: "Transfer News",
    date: "15 Jul 2026",
    imageTone: "#0B4F26",
  },
  {
    id: "n4",
    title: "Community Clinic Lights Up Kariakoo",
    titleSw: "Kliniki ya Jamii Imeangaza Kariakoo",
    excerpt:
      "Players and academy coaches hosted a free skills day for 400+ neighbourhood kids.",
    excerptSw:
      "Wachezaji na makocha wa chuo waliandaa siku ya ujuzi kwa watoto zaidi ya 400.",
    badge: "Community",
    date: "12 Jul 2026",
    imageTone: "#1E1E1E",
  },
];

export const highlightVideo = {
  title: "Yanga SC 3–0 Coastal Union | Extended Highlights",
  youtubeId: "dQw4w9WgXcQ",
};
