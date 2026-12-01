import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { images } from "@/lib/site";
import { seo } from "@/lib/seo";
import { PageHero, Section, CtaBand, btnOutline } from "@/components/site/ui";
import { useCmsContent } from "@/lib/cms-context";
import { contentFromMatches } from "@/lib/cms-display";

export const Route = createFileRoute("/gallery")({
  head: ({ matches }) => {
    const gallery = contentFromMatches(matches).gallery;
    return seo(gallery.seoTitle, gallery.seoDescription, "/gallery", "/images/theater2.jpg");
  },
  component: Gallery,
});

const PAGE = 18;

function Gallery() {
  const { gallery, projects } = useCmsContent();
  const items = [...projects].sort((a, b) => a.sortOrder - b.sortOrder);
  const cats = ["All", ...new Set(items.map((item) => item.category))];
  const [cat, setCat] = useState("All");
  const [count, setCount] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const list = items.filter((item) => cat === "All" || item.category === cat);
  useEffect(() => {
    if (open === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  return (
    <>
      <PageHero
        img={items[0]?.image ?? images.theater2}
        crumb="Projects"
        eyebrow="Portfolio"
        title={gallery.heroTitle}
        subtitle={gallery.heroSubtitle}
      />
      <Section>
        <div className="mb-6 flex flex-wrap gap-2 sm:mb-10">
          {cats.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => {
                setCat(c);
                setCount(PAGE);
              }}
              aria-pressed={c === cat}
              className={`min-h-11 border px-4 py-2 text-xs uppercase tracking-widest transition-colors ${c === cat ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:block lg:columns-3">
          {list.slice(0, count).map((i, n) => (
            <button
              type="button"
              key={i.id}
              onClick={() => setOpen(n)}
              aria-label={`View ${i.title}`}
              className="group relative block min-w-0 w-full overflow-hidden border border-border lg:mb-4 lg:break-inside-avoid"
            >
              <img
                src={i.image}
                alt={
                  i.id.startsWith("concept-")
                    ? `${i.title} – home theater design concept`
                    : `${i.title} – ${i.category} by NIVABHA`
                }
                loading="lazy"
                className={`aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105 ${n % 3 === 1 ? "lg:aspect-[3/4]" : "lg:aspect-[4/3]"}`}
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-veil p-2 text-left transition-opacity sm:p-5 lg:opacity-0 lg:group-hover:opacity-100">
                <span className="eyebrow text-[0.6rem] sm:text-xs">{i.category}</span>
                <span className="font-display text-sm leading-tight [overflow-wrap:anywhere] sm:text-xl lg:text-2xl">
                  {i.title}
                </span>
              </div>
            </button>
          ))}
        </div>
        {count < list.length && (
          <div className="mt-8 text-center">
            <button onClick={() => setCount(count + PAGE)} className={btnOutline}>
              Load more
            </button>
          </div>
        )}
      </Section>
      <Section eyebrow="Video gallery" title="Project walkthroughs">
        <p className="border border-dashed border-border p-5 text-sm text-muted-foreground sm:p-8">
          {gallery.videoDescription}
        </p>
      </Section>
      {open !== null && list[open] && (
        <div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-background/95 p-4 sm:p-8"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={list[open].title}
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center text-primary sm:right-6 sm:top-6"
            aria-label="Close image"
          >
            <X size={28} />
          </button>
          <figure
            onClick={(event) => event.stopPropagation()}
            className="max-w-full pt-10 sm:max-w-5xl"
          >
            <img
              src={list[open].image}
              alt={list[open].title}
              className="max-h-[75dvh] max-w-full border border-border object-contain"
            />
            <figcaption className="mt-3 font-display text-xl sm:text-2xl">
              {list[open].title}
            </figcaption>
          </figure>
        </div>
      )}
      <CtaBand service="home theater and interior design" />
    </>
  );
}
