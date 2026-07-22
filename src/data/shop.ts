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
  color: string;
}

export const membershipTiers: MembershipTier[] = [
  {
    id: "m1",
    key: "standard",
    priceTsh: 50000,
    priceUsd: 20,
    benefits: [
      "Official membership card",
      "10% shop discount",
      "Priority newsletter",
      "Access to Fan Zone events",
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
      "Reserved seating offers",
      "Meet & greet lottery",
      "Exclusive Gold scarf",
      "Away-day travel alerts",
    ],
  },
  {
    id: "m3",
    key: "vip",
    priceTsh: 450000,
    priceUsd: 175,
    benefits: [
      "All Gold benefits",
      "VIP hospitality lounge",
      "Season ticket discount",
      "Player training open day",
      "Signed commemorative kit",
    ],
  },
];

export const shopItems: ShopItem[] = [
  {
    id: "shop1",
    name: "2025/26 Green Home Kit",
    category: "Jersey",
    priceTsh: 85000,
    priceUsd: 33,
    tag: "Bestseller",
    color: "#006B3C",
  },
  {
    id: "shop2",
    name: "2025/26 Yellow Away Kit",
    category: "Jersey",
    priceTsh: 85000,
    priceUsd: 33,
    tag: "New",
    color: "#FFD100",
  },
  {
    id: "shop3",
    name: "Wananchi Training Tee",
    category: "Apparel",
    priceTsh: 35000,
    priceUsd: 14,
    color: "#0B4F26",
  },
  {
    id: "shop4",
    name: "Classic Scarf · Green/Gold",
    category: "Accessories",
    priceTsh: 25000,
    priceUsd: 10,
    color: "#F0B300",
  },
  {
    id: "shop5",
    name: "Snapback · Jang'o",
    category: "Accessories",
    priceTsh: 30000,
    priceUsd: 12,
    color: "#121212",
  },
  {
    id: "shop6",
    name: "Matchday Duffel",
    category: "Accessories",
    priceTsh: 65000,
    priceUsd: 25,
    color: "#1E1E1E",
  },
];
