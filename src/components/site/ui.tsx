import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MessageCircle, Star } from "lucide-react";
import { contact, waLink } from "@/lib/site";

export const btnGold = "inline-flex items-center justify-center gap-2 bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground shadow-gold transition-transform hover:-translate-y-0.5";
export const btnOutline = "inline-flex items-center justify-center gap-2 border border-primary px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground";

export function PageHero({ img, eyebrow, title, subtitle, crumb }: { img: string; eyebrow: string; title: string; subtitle: string; crumb: string }) {
  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-24">
      <img src={img} alt={title} className="absolute inset-0 h-full w-full object-cover" width={1600} height={1072} />
      <div className="absolute inset-0 bg-veil" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 animate-rise">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground"><Link to="/" className="hover:text-primary">Home</Link> / <span className="text-primary">{crumb}</span></nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-5xl md:text-7xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
      </div>
    </section>
  );
}

export function Section({ eyebrow, title, children, className = "" }: { eyebrow?: string; title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-5 py-20 ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="mt-3 mb-10 max-w-3xl text-4xl md:text-5xl">{title}</h2>}
      {children}
    </section>
  );
}

export function FeatureGrid({ items }: { items: { t: string; d: string }[] }) {
  return (
    <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i, n) => (
        <div key={i.t} className="group bg-background p-8 transition-colors hover:bg-card">
          <span className="font-display text-3xl text-gold">{String(n + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-2xl transition-colors group-hover:text-primary">{i.t}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{i.d}</p>
        </div>
      ))}
    </div>
  );
}

export function ImageRow({ imgs }: { imgs: { src: string; alt: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {imgs.map((i) => (
        <div key={i.alt} className="group overflow-hidden border border-border">
          <img src={i.src} alt={i.alt} loading="lazy" width={1600} height={1072} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Let's design your dream space", service }: { title?: string; service?: string }) {
  const msg = service ? `Hello NIVABHA, I am interested in your ${service} services. Please share more details.` : undefined;
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
        <div>
          <p className="eyebrow">Free consultation</p>
          <h2 className="mt-2 text-4xl">{title}</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className={btnGold}>Get a Free Consultation</Link>
          <a href={waLink(msg)} target="_blank" rel="noreferrer" className={btnOutline}><MessageCircle size={16} /> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function ReviewCta() {
  return (
    <div className="flex flex-col items-center gap-4 border border-border p-10 text-center">
      <div className="flex gap-1 text-primary">{[0,1,2,3,4].map((i) => <Star key={i} size={18} fill="currentColor" />)}</div>
      <h3 className="text-3xl">Share Your Experience</h3>
      <p className="max-w-md text-sm text-muted-foreground">Worked with us? Your feedback helps other families find the right team.</p>
      <a href={contact.googleReviewUrl} target="_blank" rel="noreferrer" className={btnGold}>Review Us on Google</a>
    </div>
  );
}
