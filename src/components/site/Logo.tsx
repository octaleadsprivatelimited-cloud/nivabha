import { Link } from "@tanstack/react-router";
import { useCmsContent } from "@/lib/cms-context";

export function Logo() {
  const { settings } = useCmsContent();
  return (
    <Link
      to="/"
      className="inline-flex min-w-0 items-center gap-2.5"
      aria-label={`${settings.siteName} home`}
    >
      <img
        src="/images/logo.png"
        alt={settings.siteName}
        className="h-11 w-11 shrink-0 rounded-full object-cover scale-125 sm:h-12 sm:w-12"
      />
      <span className="min-w-0 leading-tight">
        <span className="block font-display text-[1.05rem] tracking-[0.18em] text-gold sm:text-xl sm:tracking-[0.25em]">
          {settings.siteName}
        </span>
        <span className="block text-[0.46rem] uppercase tracking-[0.15em] text-muted-foreground sm:text-[0.55rem] sm:tracking-[0.2em]">
          {settings.tagline}
        </span>
      </span>
    </Link>
  );
}
