export type NewsBadge =
  | "Match Preview"
  | "Transfer News"
  | "Youth Cup"
  | "Community"
  | "Champions";

export interface NewsItem {
  id: string;
  title: string;
  titleSw: string;
  excerpt: string;
  excerptSw: string;
  badge: NewsBadge;
  date: string;
  image: string;
  source?: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "n1",
    title: "Yanga SC crowned 2025/26 NBC Premier League Champions",
    titleSw: "Yanga SC watwaa ubingwa wa Ligi Kuu NBC 2025/26",
    excerpt:
      "Young Africans finished the season with 75 points (23W–6D–1L), scoring 71 and conceding only 9 — pipping Simba SC (73 pts) to the title.",
    excerptSw:
      "Young Africans wamaliza msimu wenye pointi 75 (23U–6S–1K), wakiingiza magoli 71 na kubeba 9 tu — wakiwashinda Simba SC (pointi 73).",
    badge: "Champions",
    date: "30 Jun 2026",
    image: "/images/news/trophy.jpg",
    source: "RSSSF / NBC Premier League",
  },
  {
    id: "n2",
    title: "Kariakoo Derby ends 2–2 at KMC Complex",
    titleSw: "Derby ya Kariakoo inaisha 2–2 katika KMC Complex",
    excerpt:
      "Simba and Yanga shared the spoils on 3 May 2026 in Round 22. The fixture was moved from Benjamin Mkapa Stadium due to renovations and weather conditions.",
    excerptSw:
      "Simba na Yanga waligawana pointi tarehe 3 Mei 2026. Mechi ilihamishwa kutoka Uwanja wa Benjamin Mkapa kwa sababu ya ukarabati.",
    badge: "Match Preview",
    date: "3 May 2026",
    image: "/images/news/derby.jpg",
    source: "TPLB / Match reports",
  },
  {
    id: "n3",
    title: "Sevilla FC partnership: Yanga joins World Club Alliance",
    titleSw: "Ushirikiano na Sevilla FC: Yanga jiunga na World Club Alliance",
    excerpt:
      "President Eng. Hersi Ally Said signed with Sevilla FC at Ramón Sánchez-Pizjuán. Focus: coach education, youth pathways, and club operations.",
    excerptSw:
      "Rais Eng. Hersi Ally Said alitia saini na Sevilla FC. Lengo: mafunzo ya makocha, njia za vijana, na uendeshaji wa klabu.",
    badge: "Youth Cup",
    date: "Feb 2026",
    image: "/images/youth/sevilla.jpg",
    source: "Sevilla FC Innovation Center",
  },
  {
    id: "n4",
    title: "Academy & grassroots drive under Sevilla technical support",
    titleSw: "Chuo na grassroots chini ya msaada wa kiufundi wa Sevilla",
    excerpt:
      "Through the World Club Alliance Program, Sevilla provides sporting expertise to nurture Tanzanian talent from grassroots to first team.",
    excerptSw:
      "Kupitia World Club Alliance, Sevilla hutoa utaalamu wa michezo kukuza vipaji vya Tanzania kutoka grassroots hadi timu ya kwanza.",
    badge: "Community",
    date: "Feb 2026",
    image: "/images/news/academy.jpg",
    source: "Yanga SC / Sevilla FC",
  },
];

export const highlightVideo = {
  title: "JKT Tanzania 0–3 Yanga SC | Title-clinching highlights | 30 Jun 2026",
  titleSw: "JKT Tanzania 0–3 Yanga SC | Makala ya ubingwa | 30 Juni 2026",
  channel: "Azam TV",
  channelUrl: "https://www.youtube.com/@azamtvtz",
  /** Real Azam TV broadcast highlights — NBC PL title clincher */
  youtubeId: "G5GkNTdv_xY",
  related: [
    {
      youtubeId: "zXHbdz4goP8",
      title: "Yanga SC 3–0 TRA United | Highlights | 27 Jun 2026",
    },
    {
      youtubeId: "O8OCcPiGoQg",
      title: "Yanga SC 3–0 Singida BS | Highlights | 22 May 2026",
    },
  ],
};
