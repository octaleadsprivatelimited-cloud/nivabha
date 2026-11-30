import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { services } from "@/lib/site";

const serviceLabels: Record<(typeof services)[number]["to"], string> = {
  "/home-theater": "Theater",
  "/acoustic-soundproofing": "Acoustics",
  "/audio-video": "Audio/Video",
  "/interior-design": "Interiors",
  "/modular-kitchens": "Kitchens",
  "/wardrobes": "Wardrobes",
};

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  ...services.map((service) => ({
    to: service.to,
    label: serviceLabels[service.to],
  })),
  { to: "/gallery", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

const navLink =
  "inline-flex min-h-11 shrink-0 items-center border-b-2 border-transparent px-0.5 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary";

function NavigationLinks() {
  return navItems.map((item) => (
    <Link
      key={item.to}
      to={item.to}
      className={navLink}
      activeProps={{ className: "border-primary text-primary" }}
      activeOptions={{ exact: true }}
    >
      {item.label}
    </Link>
  ));
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1 sm:px-5 sm:py-2 xl:py-3">
        <Logo />
        <nav aria-label="Site navigation" className="hidden items-center gap-3 xl:flex 2xl:gap-5">
          <NavigationLinks />
        </nav>
      </div>
      <div className="site-header-nav-shell border-t border-border xl:hidden">
        <nav
          aria-label="Site navigation"
          aria-describedby="site-navigation-hint"
          tabIndex={0}
          className="site-header-nav mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto overscroll-x-contain px-4 focus-visible:outline-2 focus-visible:outline-primary sm:gap-5 sm:px-5"
        >
          <NavigationLinks />
        </nav>
        <span id="site-navigation-hint" className="sr-only">
          Scroll horizontally for more navigation links.
        </span>
      </div>
    </header>
  );
}
