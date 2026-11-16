import { Link } from "@tanstack/react-router";
export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="NIVABHA home">
      <span className="grid h-10 w-10 place-items-center rounded-full border border-primary font-display text-2xl text-gold">B</span>
      <span className="leading-tight">
        <span className="block font-display text-xl tracking-[0.25em] text-gold">NIVABHA</span>
        <span className="block text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">Home Theaters & Interiors</span>
      </span>
    </Link>
  );
}
