import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/home-theater", label: "Home Theater" },
  { to: "/acoustic-soundproofing", label: "Acoustics" },
  { to: "/audio-video", label: "Audio & Video" },
  { to: "/interior-design", label: "Interiors" },
  { to: "/modular-kitchens", label: "Kitchens" },
  { to: "/wardrobes", label: "Wardrobes" },
  { to: "/gallery", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-5 xl:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="xl:hidden text-primary" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border bg-background px-5 py-4 xl:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-sm uppercase tracking-widest text-muted-foreground hover:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
