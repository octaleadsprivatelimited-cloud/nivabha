import theater from "@/assets/theater.jpg";
import theater2 from "@/assets/theater2.jpg";
import acoustic from "@/assets/acoustic.jpg";
import av from "@/assets/av.jpg";
import interior from "@/assets/interior.jpg";
import kitchen from "@/assets/kitchen.jpg";
import wardrobe from "@/assets/wardrobe.jpg";

export const images = { theater, theater2, acoustic, av, interior, kitchen, wardrobe };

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
  { to: "/home-theater", title: "Home Theater Design", img: theater, blurb: "Bespoke private cinemas, planned and installed end to end." },
  { to: "/acoustic-soundproofing", title: "Acoustic Fabric & Soundproofing", img: acoustic, blurb: "Fabric panels, wall and ceiling treatment for pure sound." },
  { to: "/audio-video", title: "Audio & Video Solutions", img: av, blurb: "Projectors, screens, surround sound and calibration." },
  { to: "/interior-design", title: "Interior Design", img: interior, blurb: "Refined residential interiors with warm, layered lighting." },
  { to: "/modular-kitchens", title: "Modular Kitchens", img: kitchen, blurb: "L, U and island kitchens crafted for everyday luxury." },
  { to: "/wardrobes", title: "Wardrobes", img: wardrobe, blurb: "Sliding, hinged and walk-in wardrobes made to measure." },
] as const;

export const serviceNames = services.map((s) => s.title);
