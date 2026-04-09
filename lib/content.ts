export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Future", href: "#future" },
  { label: "Contact", href: "#contact" },
] as const;

export const stickers = [
  {
    title: "Sticker 01",
    src: "/images/sticker_1.png",
    alt: "Coooool sticker artwork 1",
    className:
      "sm:col-span-5 sm:row-span-2 sm:translate-y-10 sm:-rotate-3 lg:col-span-4",
  },
  {
    title: "Sticker 02",
    src: "/images/sticker_2.png",
    alt: "Coooool sticker artwork 2",
    className:
      "sm:col-span-3 sm:row-span-1 sm:rotate-2 lg:col-span-3 lg:translate-x-8",
  },
  {
    title: "Sticker 03",
    src: "/images/sticker_3.png",
    alt: "Coooool sticker artwork 3",
    className:
      "sm:col-span-4 sm:row-span-2 sm:-translate-y-4 sm:rotate-1 lg:col-span-3",
  },
  {
    title: "Sticker 04",
    src: "/images/sticker_4.png",
    alt: "Coooool sticker artwork 4",
    className:
      "sm:col-span-4 sm:row-span-1 sm:-rotate-2 lg:col-span-2 lg:-translate-y-8",
  },
  {
    title: "Sticker 05",
    src: "/images/sticker_5.png",
    alt: "Coooool sticker artwork 5",
    className:
      "sm:col-span-5 sm:row-span-2 sm:translate-x-6 sm:rotate-3 lg:col-span-5",
  },
  {
    title: "Sticker 06",
    src: "/images/sticker_6.png",
    alt: "Coooool sticker artwork 6",
    className:
      "sm:col-span-4 sm:row-span-2 sm:-translate-y-10 sm:-rotate-1 lg:col-span-4",
  },
] as const;

export const manifesto = [
  "street, nerdy, free",
  "cool, random, self-made",
  "we hired ourselves",
] as const;

export const contactLinks = [
  {
    label: "Instagram",
    value: "@coooool.label",
    href: "https://instagram.com",
  },
  {
    label: "Email",
    value: "hello@coooool.studio",
    href: "mailto:hello@coooool.studio",
  },
] as const;
