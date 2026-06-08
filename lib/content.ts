export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Future", href: "#future" },
  { label: "Contact", href: "#contact" },
] as const;

export const collections = [
  {
    slug: "universe",
    name: "Universe Collection",
    kicker: "Current",
    description: "Universe visuals and related pieces.",
    status: "Available now",
    href: "/collections/universe",
  },
  {
    slug: "postcards",
    name: "Postcard Set",
    kicker: "Print",
    description: "Printed pieces.",
    status: "In progress",
    href: "/collections/postcards",
  },
  {
    slug: "apparel",
    name: "Wearable Pieces",
    kicker: "Next",
    description: "Clothing and wearable pieces.",
    status: "Coming soon",
    href: "/collections/apparel",
  },
] as const;

export const manifesto = [
  "street, nerdy, free",
  "cool, random, self-made",
  "we hired ourselves",
] as const;
