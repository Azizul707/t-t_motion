export const site = {
  name: "T&T Motion",
  SITE_URL: "https://t-t-motion.ttmotion.workers.dev",
  messenger: "https://m.me/ttmotionbd",
  facebook: "https://facebook.com/ttmotionbd",
  contactFormUrl:
    process.env.NEXT_PUBLIC_CONTACT_SHEET_URL ||
    "https://script.google.com/macros/s/AKfycbwklE4rOOlNe85s5k1Y7MhxBeSTskZsEPE31piVyL24h89iMrHT54QeJa31MRT2pSfj-Q/exec",
  tagline: "AI product ad videos for online brands.",
  defaultTitle: "T&T Motion | AI Product Ad Videos",
  defaultDescription:
    "Product ad videos for perfume, jewellery, shoes and more. No shoot needed. Ready to post.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  prices: [
    {
      id: "one",
      name: "1 Video",
      summaryLabel: "1 video",
      price: "1,500 Tk",
      note: "Good for trying us.",
      cta: "Order 1 video",
    },
    {
      id: "three",
      name: "3 Videos",
      summaryLabel: "3 videos",
      price: "3,500 Tk",
      note: "For more than one product or offer.",
      cta: "Order 3 videos",
    },
    {
      id: "monthly",
      name: "Monthly",
      summaryLabel: "Monthly, 10 videos",
      price: "10,000 Tk",
      note: "10 videos in a month, for regular posting.",
      cta: "Ask about monthly",
    },
  ],
  samples: [
    {
      id: "perfume",
      title: "Perfume",
      file: "perfume.mp4",
      src: "/videos/perfume.mp4",
    },
    {
      id: "jewellery",
      title: "Jewellery",
      file: "jewellery.mp4",
      src: "/videos/jewellery.mp4",
    },
    {
      id: "shoes",
      title: "Shoes",
      file: "shoes.mp4",
      src: "/videos/shoes.mp4",
    },
  ],
} as const;
