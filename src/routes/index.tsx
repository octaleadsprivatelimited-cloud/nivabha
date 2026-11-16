import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, MessageCircle } from "lucide-react";
import { images, services, contact, waLink } from "@/lib/site";
import { seo } from "@/lib/seo";
import { Section, FeatureGrid, CtaBand, ReviewCta, btnGold, btnOutline } from "@/components/site/ui";

export const Route = createFileRoute("/")({
  head: () => seo("NIVABHA – Experience Cinema at Home | Home Theaters & Interiors", "Premium home theater design, acoustic treatment, audio-video installation, interiors, modular kitchens and wardrobes by NIVABHA."),
  component: Index,
});

const slides = [
  { img: images.theater, title: "Experience Cinema at Home", sub: "Premium Home Theater Design, Acoustic Solutions & Luxury Interiors" },
  { img: images.theater2, title: "Private Cinemas, Perfectly Tuned", sub: "Dolby Atmos planning, star ceilings and bespoke seating" },
  { img: images.av, title: "Sound You Can Feel", sub: "Projectors, screens and surround systems, expertly calibrated" },
  { img: images.acoustic, title: "Acoustics, Crafted in Fabric", sub: "Wall and ceiling treatment that looks as good as it sounds" },
  { img: images.interior, title: "Interiors with Quiet Luxury", sub: "Living spaces, kitchens and wardrobes designed around you" },
];

function Slider() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(t); }, []);
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);
  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {slides.map((s, n) => (
        <div key={n} className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} aria-hidden={n !== i}>
          <img src={s.img} alt={s.title} className="h-full w-full object-cover" width={1920} height={1088} loading={n === 0 ? "eager" : "lazy"} />
          <div className="absolute inset-0 bg-veil" />
        </div>
      ))}
      <div key={i} className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-28 animate-rise">
        <p className="eyebrow">NIVABHA · Home Theaters & Interiors</p>
        <h1 className="mt-4 max-w-4xl text-5xl leading-none md:text-8xl">{slides[i]?.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">{slides[i]?.sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className={btnGold}>Get a Free Consultation</Link>
          <Link to="/gallery" className={btnOutline}>Explore Our Projects</Link>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous slide" className="text-primary"><ChevronLeft /></button>
        {slides.map((_, n) => <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className={`h-0.5 transition-all ${n === i ? "w-10 bg-primary" : "w-5 bg-muted-foreground"}`} />)}
        <button onClick={() => go(1)} aria-label="Next slide" className="text-primary"><ChevronRight /></button>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const [v, setV] = useState(50);
  return (
    <div className="relative aspect-[16/9] overflow-hidden border border-border select-none">
      <img src={images.theater} alt="After: finished NIVABHA home theater" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${v}%` }}>
        <img src={images.theater} alt="Before: untreated room" className="h-full w-full max-w-none object-cover grayscale brightness-50" style={{ width: `${10000 / v}%` }} loading="lazy" />
      </div>
      <div className="absolute inset-y-0 w-0.5 bg-primary" style={{ left: `${v}%` }} />
      <span className="absolute left-4 top-4 eyebrow">Before</span><span className="absolute right-4 top-4 eyebrow">After</span>
      <input type="range" min={5} max={95} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Compare before and after" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}

function Index() {
  return (
    <>
      <Slider />
      <Section eyebrow="About NIVABHA" title="Acoustic designers who build rooms around sound">
        <div className="grid gap-10 md:grid-cols-2">
          <p className="text-muted-foreground">NIVABHA designs and installs premium home theaters, acoustic treatments and luxury interiors. Every project begins with how a room should sound and feel — then we shape the light, materials and seating to match.</p>
          <div><Link to="/about" className={btnOutline}>Our Story</Link></div>
        </div>
      </Section>
      <Section eyebrow="Featured" title="Home theater projects" className="pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {[images.theater, images.theater2, images.av].map((src, n) => (
            <Link key={n} to="/gallery" className={`group relative overflow-hidden border border-border ${n === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
              <img src={src} alt="NIVABHA home theater project" loading="lazy" className="h-full min-h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-veil opacity-70" />
              <span className="absolute bottom-5 left-5 font-display text-2xl">Private Cinema {String(n + 1).padStart(2, "0")}</span>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="Our services" title="One studio, every room">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.to} to={s.to} className="group border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-gold">
              <div className="overflow-hidden"><img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <div className="p-6"><h3 className="text-2xl group-hover:text-primary">{s.title}</h3><p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p></div>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="Why NIVABHA" title="Engineered for sound, designed for living">
        <FeatureGrid items={[
          { t: "Acoustic-first design", d: "Rooms planned around reflection, absorption and seating position." },
          { t: "End-to-end delivery", d: "Design, civil work, AV, lighting and finishing under one team." },
          { t: "Custom craftsmanship", d: "Bespoke panels, seating layouts and finishes for every space." },
          { t: "Calibrated performance", d: "Every system tuned to the room before handover." },
          { t: "Transparent process", d: "Clear drawings, timelines and quotations from day one." },
          { t: "After-sales care", d: "Support after installation for lasting performance." },
        ]} />
      </Section>
      <Section eyebrow="Transformation" title="Before & after">
        <BeforeAfter />
      </Section>
      <Section eyebrow="Testimonials" title="What our clients say">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-dashed border-border p-8 text-sm text-muted-foreground">Client testimonials will appear here. We only publish genuine feedback from our customers.</div>
          <ReviewCta />
        </div>
      </Section>
      <Section eyebrow="Instagram" title={`@${contact.instagram}`}>
        <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
          {Object.values(images).slice(0, 6).map((src, n) => (
            <a key={n} href={contact.instagramUrl} target="_blank" rel="noreferrer" className="group overflow-hidden"><img src={src} alt="NIVABHA on Instagram" loading="lazy" className="aspect-square w-full object-cover transition-transform group-hover:scale-110" /></a>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={contact.instagramUrl} target="_blank" rel="noreferrer" className={btnOutline}><Instagram size={16} /> Follow us</a>
          <a href={waLink()} target="_blank" rel="noreferrer" className={btnOutline}><MessageCircle size={16} /> WhatsApp us</a>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
