import { z } from "zod";

const text = (max = 500) => z.string().trim().min(1).max(max);
const optionalText = (max = 500) => z.string().trim().max(max);
const webUrl = z
  .string()
  .url()
  .refine((value) => /^https?:\/\//i.test(value), "Use an HTTP or HTTPS URL");
const imageUrl = z
  .string()
  .trim()
  .refine(
    (value) => (value.startsWith("/") && !value.startsWith("//")) || /^https?:\/\//i.test(value),
    "Use a site path or HTTP/HTTPS URL",
  );
const feature = z.object({ title: text(120), description: text(500) });
const slide = z.object({ image: imageUrl, title: text(150), subtitle: text(300) });
const project = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/),
  title: text(150),
  category: text(80),
  image: imageUrl,
  description: optionalText(1000),
  featured: z.boolean(),
  sortOrder: z.number().int().min(0).max(10000),
});
const service = z.object({
  slug: z.enum([
    "home-theater",
    "acoustic-soundproofing",
    "audio-video",
    "interior-design",
    "modular-kitchens",
    "wardrobes",
  ]),
  title: text(100),
  blurb: text(300),
  image: imageUrl,
  heroTitle: text(150),
  heroSubtitle: text(300),
  introTitle: text(150),
  intro: text(3000),
  features: z.array(feature).max(30),
  gallery: z.array(z.object({ image: imageUrl, alt: text(160) })).max(30),
  seoTitle: text(160),
  seoDescription: text(300),
});

export const cmsContentSchema = z.object({
  settings: z.object({
    siteName: text(80),
    tagline: text(150),
    footerDescription: text(1000),
    phone: z.string().regex(/^\+?[0-9\s-]{10,20}$/),
    email: z.string().email().max(120),
    instagram: text(80),
    instagramUrl: webUrl,
    googleReviewUrl: webUrl,
    hours: text(150),
    whatsappMessage: text(1000),
  }),
  home: z.object({
    seoTitle: text(160),
    seoDescription: text(300),
    slides: z.array(slide).min(1).max(12),
    introTitle: text(200),
    intro: text(3000),
    sectionTitles: z.object({
      featured: text(150),
      services: text(150),
      why: text(150),
      beforeAfter: text(150),
      testimonials: text(150),
    }),
    beforeAfter: z.object({ beforeImage: imageUrl, afterImage: imageUrl }),
    highlights: z.array(feature).max(24),
    testimonials: z.array(z.object({ name: text(100), quote: text(1000) })).max(30),
  }),
  about: z.object({
    seoTitle: text(160),
    seoDescription: text(300),
    heroImage: imageUrl,
    heroTitle: text(150),
    heroSubtitle: text(300),
    introTitle: text(200),
    intro: text(3000),
    vision: text(1500),
    mission: text(1500),
    philosophy: text(1500),
    expertise: z.array(feature).max(24),
    process: z.array(text(120)).max(20),
  }),
  services: z.object({
    "home-theater": service,
    "acoustic-soundproofing": service,
    "audio-video": service,
    "interior-design": service,
    "modular-kitchens": service,
    wardrobes: service,
  }),
  projects: z.array(project).max(200),
  gallery: z.object({
    seoTitle: text(160),
    seoDescription: text(300),
    heroTitle: text(150),
    heroSubtitle: text(300),
    videoDescription: text(1000),
  }),
  contact: z.object({
    seoTitle: text(160),
    seoDescription: text(300),
    heroImage: imageUrl,
    heroTitle: text(150),
    heroSubtitle: text(300),
    mapEmbedUrl: webUrl,
    formTitle: text(150),
  }),
});

export const enquirySchema = z.object({
  name: text(80).refine((value) => value.length >= 2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,20}$/),
  email: z.union([z.literal(""), z.string().trim().email().max(120)]),
  service: text(120),
  location: text(100),
  budget: optionalText(40).optional(),
  time: optionalText(40).optional(),
  message: optionalText(1000).optional(),
  website: optionalText(200).optional(),
});
