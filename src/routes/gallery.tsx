import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { PageHero, Section, CtaBand, btnOutline } from "@/components/site/ui";

export const Route = createFileRoute("/gallery")({
  head: () => seo("Our Projects – Home Theater & Interior Gallery | NIVABHA", "Browse NIVABHA home theater, acoustic, interior, modular kitchen and wardrobe projects."),
  component: Gallery,
});

const cats = ["All", "Home Theaters", "Acoustic Works", "Interiors", "Modular Kitchens", "Wardrobes"] as const;
const base = [
  { src: images.theater, cat: "Home Theaters", title: "Burgundy recliner cinema" },
  { src: images.theater2, cat: "Home Theaters", title: "Star-ceiling private theater" },
  { src: images.av, cat: "Home Theaters", title: "Projector & speaker setup" },
  { src: images.acoustic, cat: "Acoustic Works", title: "Fabric acoustic wall" },
  { src: images.interior, cat: "Interiors", title: "Living room with cove ceiling" },
  { src: images.kitchen, cat: "Modular Kitchens", title: "Black & marble island kitchen" },
  { src: images.wardrobe, cat: "Wardrobes", title: "Glass walk-in wardrobe" },
];
const items = [...base, ...base.map((b) => ({ ...b, title: b.title + " II" }))];
const PAGE = 8;

function Gallery() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [count, setCount] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const list = items.filter((i) => cat === "All" || i.cat === cat);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  return (
    <>
      <PageHero img={images.theater2} crumb="Projects" eyebrow="Portfolio" title="Our Projects" subtitle="A selection of theaters, acoustics and interiors we've delivered." />
      <Section>
        <div className="mb-10 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => { setCat(c); setCount(PAGE); }} className={`border px-4 py-2 text-xs uppercase tracking-widest transition-colors ${c === cat ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>{c}</button>
          ))}
        </div>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {list.slice(0, count).map((i, n) => (
            <button key={i.title} onClick={() => setOpen(n)} className="group relative mb-4 block w-full break-inside-avoid overflow-hidden border border-border">
              <img src={i.src} alt={`${i.title} – ${i.cat} by NIVABHA`} loading="lazy" className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${n % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
              <div className="absolute inset-0 flex flex-col justify-end bg-veil p-5 text-left opacity-0 transition-opacity group-hover:opacity-100">
                <span className="eyebrow">{i.cat}</span><span className="font-display text-2xl">{i.title}</span>
              </div>
            </button>
          ))}
        </div>
        {count < list.length && <div className="mt-8 text-center"><button onClick={() => setCount(count + PAGE)} className={btnOutline}>Load more</button></div>}
      </Section>
      <Section eyebrow="Video gallery" title="Project walkthroughs">
        <p className="border border-dashed border-border p-8 text-sm text-muted-foreground">Project walkthrough videos are coming soon. Follow us on Instagram for the latest reels.</p>
      </Section>
      {open !== null && list[open] && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/95 p-5" onClick={() => setOpen(null)} role="dialog" aria-modal>
          <button className="absolute right-5 top-5 text-primary" aria-label="Close"><X size={32} /></button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl">
            <img src={list[open].src} alt={list[open].title} className="max-h-[80vh] w-auto border border-border" />
            <figcaption className="mt-3 font-display text-2xl">{list[open].title}</figcaption>
          </figure>
        </div>
      )}
      <CtaBand service="home theater and interior design" />
    </>
  );
}
