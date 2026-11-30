export const images = {
  theater: "/images/theater.jpg",
  theater2: "/images/theater2.jpg",
  acoustic: "/images/acoustic.jpg",
  av: "/images/av.jpg",
  interior: "/images/interior.jpg",
  kitchen: "/images/kitchen.jpg",
  wardrobe: "/images/wardrobe.jpg",
} as const;

export const contact = {
  phone: "8008045434",
  phoneIntl: "918008045434",
  email: "nivabha1105@gmail.com",
  instagram: "nivabha_hometheaters_interiors",
  instagramUrl: "https://instagram.com/nivabha_hometheaters_interiors",
  // TODO: replace with the real Google Business Profile review link
  googleReviewUrl: "https://www.google.com/search?q=NIVABHA+Home+Theater",
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
};

export const defaultWaMessage =
  "Hello NIVABHA, I am interested in your home theater and interior design services. Please share more details.";

export const waLink = (msg: string = defaultWaMessage) =>
  `https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(msg)}`;

export const services = [
  {
    to: "/home-theater",
    title: "Home Theater Design",
    img: images.theater,
    blurb: "Bespoke private cinemas, planned and installed end to end.",
  },
  {
    to: "/acoustic-soundproofing",
    title: "Acoustic Fabric & Soundproofing",
    img: images.acoustic,
    blurb: "Fabric panels, wall and ceiling treatment for pure sound.",
  },
  {
    to: "/audio-video",
    title: "Audio & Video Solutions",
    img: images.av,
    blurb: "Projectors, screens, surround sound and calibration.",
  },
  {
    to: "/interior-design",
    title: "Interior Design",
    img: images.interior,
    blurb: "Refined residential interiors with warm, layered lighting.",
  },
  {
    to: "/modular-kitchens",
    title: "Modular Kitchens",
    img: images.kitchen,
    blurb: "L, U and island kitchens crafted for everyday luxury.",
  },
  {
    to: "/wardrobes",
    title: "Wardrobes",
    img: images.wardrobe,
    blurb: "Sliding, hinged and walk-in wardrobes made to measure.",
  },
] as const;

export const serviceNames = services.map((s) => s.title);
