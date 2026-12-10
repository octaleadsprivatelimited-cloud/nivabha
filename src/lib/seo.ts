export const siteUrl = "https://nivabha.in";

const defaultKeywords =
  "NIVABHA, home theater design, acoustic soundproofing, luxury interiors, modular kitchens, custom wardrobes, audio video solutions";

const routeKeywords: Record<string, string> = {
  "/": "NIVABHA, home theater design, luxury interiors, modular kitchens, custom wardrobes, acoustic soundproofing, private cinema",
  "/about": "about NIVABHA, home theater designers, interior design studio, acoustic engineering, turnkey interiors",
  "/home-theater": "custom home theater, private cinema room, Dolby Atmos home theater, home theater seating, projector installation, NIVABHA",
  "/acoustic-soundproofing": "acoustic fabric panels, soundproofing, room acoustics, wall acoustic treatment, ceiling acoustic panels, NIVABHA",
  "/audio-video": "audio video solutions, surround sound, 4K laser projector, home cinema calibration, AV integration, NIVABHA",
  "/interior-design": "luxury interior design, residential interiors, living room design, bedroom interiors, TV units, false ceiling, NIVABHA",
  "/modular-kitchens": "modular kitchens, L-shaped kitchen, U-shaped kitchen, island kitchen, contemporary kitchen design, NIVABHA",
  "/wardrobes": "custom wardrobes, sliding wardrobes, hinged wardrobes, walk-in wardrobes, bedroom storage, NIVABHA",
  "/gallery": "NIVABHA projects, home theater gallery, interior design portfolio, modular kitchen projects, wardrobe designs",
  "/contact": "contact NIVABHA, book consultation, home theater quote, interior design consultation",
};

export const seo = (
  title: string,
  description: string,
  path: string,
  image = "/images/theater.jpg",
  keywords?: string,
) => {
  const url = `${siteUrl}${path}`;
  const imageUrl = `${siteUrl}${image}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords ?? routeKeywords[path] ?? defaultKeywords },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "NIVABHA" },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: "NIVABHA home theater and interior design" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: url }],
  };
};
