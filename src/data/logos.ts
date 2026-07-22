/** Real club / partner / sponsor crest paths (FotMob + Wikimedia). */

export const clubLogos: Record<string, string> = {
  "Young Africans SC": "/images/logos/clubs/yanga.png",
  "Yanga SC": "/images/logos/clubs/yanga.png",
  Yanga: "/images/logos/clubs/yanga.png",
  YSC: "/images/logos/clubs/yanga.png",
  "Simba SC": "/images/logos/clubs/simba.png",
  Simba: "/images/logos/clubs/simba.png",
  SSC: "/images/logos/clubs/simba.png",
  "Azam FC": "/images/logos/clubs/azam.png",
  Azam: "/images/logos/clubs/azam.png",
  AZM: "/images/logos/clubs/azam.png",
  "Coastal Union FC": "/images/logos/clubs/coastal.png",
  "Coastal Union": "/images/logos/clubs/coastal.png",
  Coastal: "/images/logos/clubs/coastal.png",
  CUF: "/images/logos/clubs/coastal.png",
  "Singida Black Stars": "/images/logos/clubs/singida_bs.png",
  SBS: "/images/logos/clubs/singida_bs.png",
  "TRA United SC": "/images/logos/clubs/tra.png",
  "TRA United": "/images/logos/clubs/tra.png",
  TRA: "/images/logos/clubs/tra.png",
  "JKT Tanzania FC": "/images/logos/clubs/jkt.png",
  "JKT Tanzania": "/images/logos/clubs/jkt.png",
  JKT: "/images/logos/clubs/jkt.png",
  "Pamba Jiji FC": "/images/logos/clubs/pamba.png",
  "Pamba Jiji": "/images/logos/clubs/pamba.png",
  Pamba: "/images/logos/clubs/pamba.png",
  "Dodoma Jiji FC": "/images/logos/clubs/dodoma.png",
  Dodoma: "/images/logos/clubs/dodoma.png",
  "Namungo FC": "/images/logos/clubs/namungo.png",
  Namungo: "/images/logos/clubs/namungo.png",
  NFC: "/images/logos/clubs/namungo.png",
  "Mashujaa FC": "/images/logos/clubs/mashujaa.png",
  Mashujaa: "/images/logos/clubs/mashujaa.png",
  "Singida Fountain Gate": "/images/logos/clubs/fountain.png",
  "Fountain Gate FC": "/images/logos/clubs/fountain.png",
  SFG: "/images/logos/clubs/fountain.png",
  "Tanzania Prisons FC": "/images/logos/clubs/prisons.png",
  Prisons: "/images/logos/clubs/prisons.png",
  "Mbeya City FC": "/images/logos/clubs/mbeya.png",
  "Mbeya City": "/images/logos/clubs/mbeya.png",
  "Mtibwa Sugar FC": "/images/logos/clubs/mtibwa.png",
  Mtibwa: "/images/logos/clubs/mtibwa.png",
  "KMC FC": "/images/logos/clubs/kmc.png",
  KMC: "/images/logos/clubs/kmc.png",
  "Kinondoni MC": "/images/logos/clubs/kmc.png",
};

export function getClubLogo(nameOrShort: string): string | undefined {
  const key = nameOrShort.trim();
  if (clubLogos[key]) return clubLogos[key];

  const lower = key.toLowerCase();
  for (const [name, src] of Object.entries(clubLogos)) {
    const n = name.toLowerCase();
    if (lower === n) return src;
    if (n.length >= 4 && (lower.includes(n) || n.includes(lower))) return src;
  }
  return undefined;
}

export const partnerLogos = {
  sevilla: "/images/logos/partners/sevilla.png",
  yanga: "/images/logos/clubs/yanga.png",
};

export const sponsorLogos = [
  {
    id: "gsm",
    name: "GSM Group",
    src: "/images/logos/sponsors/gsm.png",
  },
  {
    id: "sportpesa",
    name: "SportPesa",
    src: "/images/logos/sponsors/sportpesa.png",
  },
  {
    id: "azam",
    name: "Azam Media",
    src: "/images/logos/sponsors/azam_media.png",
  },
  {
    id: "crdb",
    name: "CRDB Bank",
    src: "/images/logos/sponsors/crdb.png",
  },
  {
    id: "vodacom",
    name: "Vodacom",
    src: "/images/logos/sponsors/vodacom.png",
  },
];
