import { contact, images, services as defaultServices } from "./site";

export const serviceSlugs = [
  "home-theater",
  "acoustic-soundproofing",
  "audio-video",
  "interior-design",
  "modular-kitchens",
  "wardrobes",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];
export type CmsFeature = { title: string; description: string };
export type CmsSlide = { image: string; title: string; subtitle: string };
export type CmsProject = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  featured: boolean;
  sortOrder: number;
};
export type CmsService = {
  slug: ServiceSlug;
  title: string;
  blurb: string;
  image: string;
  heroTitle: string;
  heroSubtitle: string;
  introTitle: string;
  intro: string;
  features: CmsFeature[];
  gallery: { image: string; alt: string }[];
  seoTitle: string;
  seoDescription: string;
};
export type CmsContent = {
  settings: {
    siteName: string;
    tagline: string;
    footerDescription: string;
    phone: string;
    email: string;
    instagram: string;
    instagramUrl: string;
    googleReviewUrl: string;
    hours: string;
    whatsappMessage: string;
  };
  home: {
    seoTitle: string;
    seoDescription: string;
    slides: CmsSlide[];
    introTitle: string;
    intro: string;
    sectionTitles: {
      featured: string;
      services: string;
      why: string;
      beforeAfter: string;
      testimonials: string;
    };
    beforeAfter: { beforeImage: string; afterImage: string };
    highlights: CmsFeature[];
    testimonials: { name: string; quote: string }[];
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    heroImage: string;
    heroTitle: string;
    heroSubtitle: string;
    introTitle: string;
    intro: string;
    vision: string;
    mission: string;
    philosophy: string;
    expertise: CmsFeature[];
    process: string[];
  };
  services: Record<ServiceSlug, CmsService>;
  projects: CmsProject[];
  gallery: {
    seoTitle: string;
    seoDescription: string;
    heroTitle: string;
    heroSubtitle: string;
    videoDescription: string;
  };
  contact: {
    seoTitle: string;
    seoDescription: string;
    heroImage: string;
    heroTitle: string;
    heroSubtitle: string;
    mapEmbedUrl: string;
    formTitle: string;
  };
};

const feature = (title: string, description: string): CmsFeature => ({ title, description });

const serviceDetails: Record<
  ServiceSlug,
  Omit<CmsService, "slug" | "title" | "blurb" | "image">
> = {
  "home-theater": {
    heroTitle: "Custom Home Theater Design",
    heroSubtitle: "Luxury home cinema rooms designed, engineered and installed end to end.",
    introTitle: "Every element of your private cinema",
    intro:
      "From the first sketch to final calibration, we handle the acoustics, technology and interiors of your theater.",
    features: [
      feature("Custom theater design", "Layouts tailored to your room and viewing habits."),
      feature("Luxury cinema rooms", "Premium finishes, star ceilings and bespoke décor."),
      feature("Dolby Atmos planning", "Speaker placement planned for immersive sound."),
      feature("Acoustic room treatment", "Balanced absorption and diffusion."),
      feature("Seating arrangements", "Tiered seating with ideal sightlines."),
      feature("Projector & screen installation", "Correct throw, size and alignment."),
      feature("Lighting design", "Scene-based ambient and accent lighting."),
      feature("Soundproofing", "Keep the cinema in, the noise out."),
      feature("Complete installation", "Turnkey delivery by one team."),
    ],
    gallery: [
      { image: "/images/home-theater/theater-1.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-2.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-3.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-4.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-5.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-6.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-7.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-8.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-9.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-10.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-11.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-12.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-13.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-14.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-15.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-16.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-17.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-18.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-19.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-20.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-21.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-22.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-23.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-24.jpg", alt: "Nivabha home theater" },
      { image: "/images/home-theater/theater-25.jpg", alt: "Nivabha home theater" },
    ],
    seoTitle: "Home Theater Design – Luxury Home Cinemas | NIVABHA",
    seoDescription:
      "Custom home theater design, Dolby Atmos planning, acoustic treatment, projector installation and lighting by NIVABHA.",
  },
  "acoustic-soundproofing": {
    heroTitle: "Acoustic Fabric & Soundproofing",
    heroSubtitle: "Beautiful fabric finishes that quietly control sound.",
    introTitle: "Treatment that looks as good as it sounds",
    intro:
      "We design acoustic surfaces that blend into your interiors while taming echo and outside noise.",
    features: [
      feature("Acoustic fabric panels", "Stretched fabric systems in custom sizes."),
      feature("Wall treatment", "Absorption and diffusion for clarity."),
      feature("Ceiling treatment", "Control reflections from above."),
      feature("Sound absorption", "Reduce echo in theaters and living spaces."),
      feature("Soundproof room design", "Isolation for walls, doors and floors."),
      feature("Fabric colours & materials", "A wide palette of textures and tones."),
    ],
    gallery: [
      { image: images.acoustic, alt: "Acoustic fabric project" },
      { image: images.theater2, alt: "Private cinema acoustics" },
      { image: images.theater, alt: "Home theater treatment" },
    ],
    seoTitle: "Acoustic Fabric Panels & Soundproofing | NIVABHA",
    seoDescription:
      "Acoustic fabric panels, wall and ceiling treatment, sound absorption and soundproof room design by NIVABHA.",
  },
  "audio-video": {
    heroTitle: "Audio & Video Solutions",
    heroSubtitle: "Picture and sound, selected and tuned for your room.",
    introTitle: "Complete audio-video integration",
    intro: "We recommend, install and calibrate systems to suit your space and budget.",
    features: [
      feature("Projectors", "Selected for room size and light control."),
      feature("Projection screens", "Fixed, motorised and acoustically transparent."),
      feature("Surround sound systems", "Immersive multi-channel setups."),
      feature("AV receivers", "The heart of your system, correctly configured."),
      feature("Speakers", "In-wall, in-ceiling and floor-standing."),
      feature("Audio calibration", "Room-tuned for balanced sound."),
      feature("Video installation", "Clean mounting and cable management."),
      feature("Full integration", "One remote, one seamless experience."),
    ],
    gallery: [
      { image: images.av, alt: "Audio video installation" },
      { image: images.theater, alt: "Home theater AV" },
      { image: images.theater2, alt: "Private cinema AV" },
    ],
    seoTitle: "Audio & Video Solutions – Projectors, Surround Sound | NIVABHA",
    seoDescription:
      "Projectors, projection screens, surround sound, AV receivers, speakers, calibration and full AV integration.",
  },
  "interior-design": {
    heroTitle: "Interiors with Quiet Luxury",
    heroSubtitle: "Residential spaces shaped by light, texture and comfort.",
    introTitle: "Complete residential interiors",
    intro: "Thoughtful layouts and premium materials for every room of your home.",
    features: [
      feature("Residential interiors", "Whole-home design and execution."),
      feature("Living rooms", "Warm, social spaces built around you."),
      feature("Bedrooms", "Calm, restful and well-organised."),
      feature("Luxury interiors", "Rich materials and bespoke detailing."),
      feature("False ceilings", "Layered ceilings with cove lighting."),
      feature("Lighting design", "Ambient, task and accent layers."),
      feature("Wall panels", "Wood, fabric and textured panels."),
    ],
    gallery: [
      { image: "/images/tv-units/tv-unit-1.jpg", alt: "TV unit project" },
      { image: "/images/tv-units/tv-unit-2.jpg", alt: "TV unit interior project" },
      { image: images.interior, alt: "Interior design project" },
      { image: images.theater2, alt: "Private cinema interior" },
      { image: "/images/wardrobes/wardrobe-1.jpg", alt: "Custom wardrobe" },
    ],
    seoTitle: "Luxury Interior Design – Living & Bedroom Interiors | NIVABHA",
    seoDescription:
      "Residential interior design, living rooms, bedrooms, false ceilings, lighting and wall panels by NIVABHA.",
  },
  "modular-kitchens": {
    heroTitle: "Kitchens Made for Living",
    heroSubtitle: "Modern modular kitchens that balance beauty and everyday use.",
    introTitle: "Layouts for every home",
    intro: "Ergonomic planning, durable materials and finishes that last.",
    features: [
      feature("Modern modular kitchens", "Clean lines and smart fittings."),
      feature("L-shaped kitchens", "Efficient corner layouts."),
      feature("U-shaped kitchens", "Maximum counter and storage."),
      feature("Island kitchens", "A social centre for the home."),
      feature("Contemporary designs", "Matte, gloss and wood finishes."),
      feature("Storage solutions", "Tall units, pull-outs and corner systems."),
    ],
    gallery: [
      { image: "/images/kitchens/kitchen-1.jpg", alt: "Modular kitchen" },
      { image: "/images/kitchens/kitchen-2.jpg", alt: "Modular kitchen" },
      { image: "/images/kitchens/kitchen-3.jpg", alt: "Modular kitchen" },
      { image: "/images/kitchens/kitchen-4.jpg", alt: "Modular kitchen" },
      { image: "/images/kitchens/kitchen-5.jpg", alt: "Modular kitchen" },
    ],
    seoTitle: "Modular Kitchens – L, U & Island Kitchens | NIVABHA",
    seoDescription:
      "Modern modular kitchens in L-shaped, U-shaped and island layouts with smart storage and premium finishes.",
  },
  wardrobes: {
    heroTitle: "Wardrobes, Made to Measure",
    heroSubtitle: "Storage designed around your space and your wardrobe.",
    introTitle: "Storage that fits perfectly",
    intro: "Custom internal layouts with finishes that match your interiors.",
    features: [
      feature("Sliding wardrobes", "Space-saving with smooth glides."),
      feature("Hinged wardrobes", "Classic, versatile and accessible."),
      feature("Walk-in wardrobes", "Boutique-style dressing rooms."),
      feature("Customised storage", "Drawers, lofts and accessories."),
      feature("Modern designs", "Glass, lacquer and wood fronts."),
      feature("Materials & finishes", "Laminates, veneers and acrylics."),
    ],
    gallery: [
      { image: "/images/wardrobes/wardrobe-1.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-2.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-3.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-4.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-5.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-6.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-7.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-8.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-9.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-10.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-11.jpg", alt: "Custom wardrobe" },
      { image: "/images/wardrobes/wardrobe-12.jpg", alt: "Custom wardrobe" },
    ],
    seoTitle: "Custom Wardrobes – Sliding, Hinged & Walk-in | NIVABHA",
    seoDescription:
      "Sliding, hinged and walk-in wardrobes with customised storage and premium material options.",
  },
};

const serviceMap = Object.fromEntries(
  defaultServices.map((service) => {
    const slug = service.to.slice(1) as ServiceSlug;
    const serviceImages: Record<ServiceSlug, string> = {
      "home-theater": "/images/home-theater/theater-1.jpg",
      "acoustic-soundproofing": images.acoustic,
      "audio-video": images.av,
      "interior-design": images.interior,
      "modular-kitchens": "/images/kitchens/kitchen-1.jpg",
      wardrobes: "/images/wardrobes/wardrobe-1.jpg",
    };
    return [
      slug,
      {
        slug,
        title: service.title,
        blurb: service.blurb,
        image: serviceImages[slug],
        ...serviceDetails[slug],
      },
    ];
  }),
) as Record<ServiceSlug, CmsService>;

const newTheaterImages = {
  brownScreenSide: "/images/new-theaters/brown-screen-side.jpg",
  brownRecliners: "/images/new-theaters/brown-recliners.jpg",
  starCeilingLounge: "/images/new-theaters/star-ceiling-lounge.jpg",
  whiteAcousticLounge: "/images/new-theaters/white-acoustic-lounge.jpg",
  burgundyLounge: "/images/new-theaters/burgundy-lounge.jpg",
  curvedCeilingCinema: "/images/new-theaters/curved-ceiling-cinema.jpg",
  whiteAcousticWide: "/images/new-theaters/white-acoustic-wide.jpg",
  blueSideView: "/images/new-theaters/blue-side-view.jpg",
  blueFrontView: "/images/new-theaters/blue-front-view.jpg",
  curvedCeilingWide: "/images/new-theaters/curved-ceiling-wide.jpg",
} as const;

export const defaultContent: CmsContent = {
  settings: {
    siteName: "NIVABHA",
    tagline: "Home Theaters & Interiors",
    footerDescription:
      "Home theater acoustic designers and luxury interiors — crafting cinematic spaces for discerning homes.",
    phone: contact.phone,
    email: contact.email,
    instagram: contact.instagram,
    instagramUrl: contact.instagramUrl,
    googleReviewUrl: contact.googleReviewUrl,
    hours: contact.hours,
    whatsappMessage:
      "Hello NIVABHA, I am interested in your home theater and interior design services. Please share more details.",
  },
  home: {
    seoTitle: "NIVABHA – Experience Cinema at Home | Home Theaters & Interiors",
    seoDescription:
      "Premium home theater design, acoustic treatment, audio-video installation, interiors, modular kitchens and wardrobes by NIVABHA.",
    slides: [
      {
        image: newTheaterImages.blueFrontView,
        title: "Experience Cinema at Home",
        subtitle: "Premium Home Theater Design, Acoustic Solutions & Luxury Interiors",
      },
      {
        image: newTheaterImages.curvedCeilingWide,
        title: "Private Cinemas, Perfectly Tuned",
        subtitle: "Sculpted ceilings, layered lighting and bespoke seating",
      },
      {
        image: newTheaterImages.blueSideView,
        title: "Sound You Can Feel",
        subtitle: "Projectors, screens and surround systems, expertly calibrated",
      },
      {
        image: newTheaterImages.curvedCeilingCinema,
        title: "Acoustics, Crafted for Cinema",
        subtitle: "Thoughtful room treatments for immersive viewing",
      },
      {
        image: images.interior,
        title: "Interiors with Quiet Luxury",
        subtitle: "Living spaces, kitchens and wardrobes designed around you",
      },
    ],
    introTitle: "Acoustic designers who build rooms around sound",
    intro:
      "NIVABHA designs and installs premium home theaters, acoustic treatments and luxury interiors. Every project begins with how a room should sound and feel — then we shape the light, materials and seating to match.",
    sectionTitles: {
      featured: "Home theater projects",
      services: "One studio, every room",
      why: "Engineered for sound, designed for living",
      beforeAfter: "Before & after",
      testimonials: "What our clients say",
    },
    beforeAfter: { beforeImage: images.theater, afterImage: images.theater },
    highlights: [
      feature(
        "Acoustic-first design",
        "Rooms planned around reflection, absorption and seating position.",
      ),
      feature(
        "End-to-end delivery",
        "Design, civil work, AV, lighting and finishing under one team.",
      ),
      feature(
        "Custom craftsmanship",
        "Bespoke panels, seating layouts and finishes for every space.",
      ),
      feature("Calibrated performance", "Every system tuned to the room before handover."),
      feature("Transparent process", "Clear drawings, timelines and quotations from day one."),
      feature("After-sales care", "Support after installation for lasting performance."),
    ],
    testimonials: [],
  },
  about: {
    seoTitle: "About NIVABHA – Home Theater & Interior Designers",
    seoDescription:
      "Our vision, expertise, design philosophy and installation process for premium home theaters and interiors.",
    heroImage: images.theater2,
    heroTitle: "Where sound meets craftsmanship",
    heroSubtitle: "A design studio devoted to home cinemas, acoustics and refined interiors.",
    introTitle: "NIVABHA – Home Theater Acoustic Designers & Interiors",
    intro:
      "We create home theaters that deliver true cinematic performance, and interiors that carry the same attention to detail into every room of the home.",
    vision:
      "To make world-class cinema experiences and thoughtfully crafted interiors accessible to every home.",
    mission:
      "To design, engineer and install spaces that sound right, look timeless and last for years.",
    philosophy: "Acoustics first, aesthetics always — every material earns its place.",
    expertise: [
      feature("Home theater design", "Room layout, screen sizing and seating sightlines."),
      feature("Acoustic engineering", "Absorption, diffusion and soundproofing."),
      feature("AV integration", "Projection, surround sound and calibration."),
      feature("Interior design", "Living, bedroom and luxury interiors."),
      feature("Modular kitchens", "Functional layouts in premium finishes."),
      feature("Wardrobes", "Custom storage designed to fit."),
    ],
    process: [
      "Consultation",
      "Site survey",
      "Design & quote",
      "Installation",
      "Calibration & handover",
    ],
  },
  services: serviceMap,
  projects: [
    {
      id: "theater-recliners",
      title: "Burgundy recliner cinema",
      category: "Home Theaters",
      image: images.theater,
      description: "Private home cinema with luxury recliner seating.",
      featured: true,
      sortOrder: 0,
    },
    {
      id: "star-ceiling",
      title: "Star-ceiling private theater",
      category: "Home Theaters",
      image: images.theater2,
      description: "A cinematic room with immersive sound and a star ceiling.",
      featured: true,
      sortOrder: 1,
    },
    {
      id: "projector-setup",
      title: "Projector & speaker setup",
      category: "Home Theaters",
      image: images.av,
      description: "Projection and surround sound integration.",
      featured: true,
      sortOrder: 2,
    },
    {
      id: "fabric-wall",
      title: "Fabric acoustic wall",
      category: "Acoustic Works",
      image: images.acoustic,
      description: "Tailored fabric acoustic treatment.",
      featured: false,
      sortOrder: 3,
    },
    {
      id: "living-room",
      title: "Living room with cove ceiling",
      category: "Interiors",
      image: images.interior,
      description: "Warm, layered living room interior.",
      featured: false,
      sortOrder: 4,
    },
    {
      id: "island-kitchen",
      title: "Black & marble island kitchen",
      category: "Modular Kitchens",
      image: images.kitchen,
      description: "Modern modular kitchen with island.",
      featured: false,
      sortOrder: 5,
    },
    {
      id: "walk-in-wardrobe",
      title: "Glass walk-in wardrobe",
      category: "Wardrobes",
      image: images.wardrobe,
      description: "Custom walk-in storage.",
      featured: false,
      sortOrder: 6,
    },
    {
      id: "concept-brown-screen-side",
      title: "Warm cinema screen wall",
      category: "Home Theater Concepts",
      image: newTheaterImages.brownScreenSide,
      description: "A compact cinema concept with a projection wall and linear lighting.",
      featured: false,
      sortOrder: 7,
    },
    {
      id: "concept-brown-recliners",
      title: "Plush recliner seating",
      category: "Home Theater Concepts",
      image: newTheaterImages.brownRecliners,
      description: "Recliner seating with a mirrored wall and warm ceiling lights.",
      featured: false,
      sortOrder: 8,
    },
    {
      id: "concept-star-ceiling-lounge",
      title: "Star-ceiling lounge",
      category: "Home Theater Concepts",
      image: newTheaterImages.starCeilingLounge,
      description: "A dark cinema lounge with a star ceiling and curved seating.",
      featured: false,
      sortOrder: 9,
    },
    {
      id: "concept-white-acoustic-lounge",
      title: "Light-toned acoustic lounge",
      category: "Home Theater Concepts",
      image: newTheaterImages.whiteAcousticLounge,
      description: "Soft white seating set against geometric acoustic wall panels.",
      featured: false,
      sortOrder: 10,
    },
    {
      id: "concept-burgundy-lounge",
      title: "Burgundy cinema lounge",
      category: "Home Theater Concepts",
      image: newTheaterImages.burgundyLounge,
      description: "Burgundy lounge seating under a dramatic star ceiling.",
      featured: false,
      sortOrder: 11,
    },
    {
      id: "concept-curved-ceiling-cinema",
      title: "Curved-ceiling cinema",
      category: "Home Theater Concepts",
      image: newTheaterImages.curvedCeilingCinema,
      description: "A private cinema concept with sculptural lighting and tiered seating.",
      featured: false,
      sortOrder: 12,
    },
    {
      id: "concept-white-acoustic-wide",
      title: "Bright acoustic theater",
      category: "Home Theater Concepts",
      image: newTheaterImages.whiteAcousticWide,
      description: "A wider view of pale seating and patterned acoustic walls.",
      featured: false,
      sortOrder: 13,
    },
    {
      id: "concept-blue-side-view",
      title: "Blue-lit cinema side view",
      category: "Home Theater Concepts",
      image: newTheaterImages.blueSideView,
      description: "A theater room with blue accent lighting and staggered seating.",
      featured: false,
      sortOrder: 14,
    },
    {
      id: "concept-blue-front-view",
      title: "Blue-lit private cinema",
      category: "Home Theater Concepts",
      image: newTheaterImages.blueFrontView,
      description: "A wide projection screen framed by blue-lit acoustic walls.",
      featured: false,
      sortOrder: 15,
    },
    {
      id: "concept-curved-ceiling-wide",
      title: "Sculptural ceiling theater",
      category: "Home Theater Concepts",
      image: newTheaterImages.curvedCeilingWide,
      description: "A wide theater concept with a curved illuminated ceiling and lounge seating.",
      featured: false,
      sortOrder: 16,
    },
  ],
  gallery: {
    seoTitle: "Home Theater & Interior Gallery | NIVABHA",
    seoDescription:
      "Browse NIVABHA home theater concepts, acoustic and interior design ideas, and project imagery.",
    heroTitle: "Gallery",
    heroSubtitle: "Explore home theater concepts, acoustic spaces and interiors.",
    videoDescription:
      "Project walkthrough videos are coming soon. Follow us on Instagram for the latest reels.",
  },
  contact: {
    seoTitle: "Contact NIVABHA – Free Home Theater Consultation",
    seoDescription:
      "Call, WhatsApp or email NIVABHA for a free home theater, acoustic or interior design consultation.",
    heroImage: images.interior,
    heroTitle: "Let's talk about your space",
    heroSubtitle: "Book a free consultation for your home theater or interiors.",
    mapEmbedUrl: "https://www.google.com/maps?q=NIVABHA%20Home%20Theaters&output=embed",
    formTitle: "Consultation request",
  },
};
