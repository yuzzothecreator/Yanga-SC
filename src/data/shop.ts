export interface MembershipTier {
  id: string;
  key: "standard" | "gold" | "vip";
  priceTsh: number;
  priceUsd: number;
  benefits: string[];
  featured?: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  category: string;
  priceTsh: number;
  priceUsd: number;
  tag?: string;
  image: string;
}

export const membershipTiers: MembershipTier[] = [
  {
    id: "m1",
    key: "standard",
    priceTsh: 50000,
    priceUsd: 20,
    benefits: [
      "Official Wananchi membership card",
      "10% official shop discount",
      "Priority matchday newsletter",
      "Access to Fan Zone community events",
    ],
  },
  {
    id: "m2",
    key: "gold",
    priceTsh: 150000,
    priceUsd: 58,
    featured: true,
    benefits: [
      "All Standard benefits",
      "Reserved seating offers at Mkapa",
      "Meet & greet lottery with first team",
      "Exclusive Gold scarf",
      "Away-day travel alerts (EAT)",
    ],
  },
  {
    id: "m3",
    key: "vip",
    priceTsh: 450000,
    priceUsd: 175,
    benefits: [
      "All Gold benefits",
      "VIP hospitality lounge access",
      "Season ticket discount",
      "Player training open day",
      "Signed commemorative kit",
    ],
  },
];

/** Official 2025/26 Yanga SC GSM kits (SportPesa front-of-shirt) */
export const shopItems: ShopItem[] = [
  {
    id: "shop1",
    name: "2025/26 Home Kit · Green",
    category: "Official Kit",
    priceTsh: 85000,
    priceUsd: 33,
    tag: "Champions Edition",
    image: "/images/shop/home-kit.jpg",
  },
  {
    id: "shop2",
    name: "2025/26 Away Kit · Yellow",
    category: "Official Kit",
    priceTsh: 85000,
    priceUsd: 33,
    tag: "90th Anniversary",
    image: "/images/shop/away-kit.jpg",
  },
  {
    id: "shop3",
    name: "2025/26 Third Kit · Navy",
    category: "Official Kit",
    priceTsh: 85000,
    priceUsd: 33,
    tag: "New",
    image: "/images/shop/third-kit.jpg",
  },
  {
    id: "shop4",
    name: "Classic Scarf · Green/Gold",
    category: "Accessories",
    priceTsh: 25000,
    priceUsd: 10,
    image: "/images/shop/scarf.jpg",
  },
  {
    id: "shop5",
    name: "Snapback · Jang'o",
    category: "Accessories",
    priceTsh: 30000,
    priceUsd: 12,
    image: "/images/shop/cap.jpg",
  },
  {
    id: "shop6",
    name: "Matchday Duffel",
    category: "Accessories",
    priceTsh: 65000,
    priceUsd: 25,
    image: "/images/shop/bag.jpg",
  },
];
