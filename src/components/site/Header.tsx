import { useEffect, useRef, useState, type RefObject } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  useIsPresent,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";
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

const desktopNavLink =
  "inline-flex min-h-11 shrink-0 items-center border-b-2 border-transparent px-0.5 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary";
const mobileNavLink =
  "flex min-h-11 items-center rounded-md px-4 text-sm font-medium uppercase tracking-[0.08em] text-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary";

function NavigationLinks({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return navItems.map((item) => (
    <Link
      key={item.to}
      to={item.to}
      onClick={onNavigate}
      className={mobile ? mobileNavLink : desktopNavLink}
      activeProps={{
        className: mobile ? "bg-primary/10 text-primary" : "border-primary text-primary",
      }}
      activeOptions={{ exact: true }}
    >
      {item.label}
    </Link>
  ));
}

function MobileNavigation({
  navRef,
  reduceMotion,
  onNavigate,
}: {
  navRef: RefObject<HTMLElement | null>;
  reduceMotion: boolean;
  onNavigate: () => void;
}) {
  const isPresent = useIsPresent();

  return (
    <m.nav
      ref={navRef}
      id="mobile-site-navigation"
      aria-label="Mobile site navigation"
      aria-hidden={!isPresent}
      inert={!isPresent}
      initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] origin-top overflow-y-auto border-b border-border bg-background px-3 py-3 shadow-xl sm:px-4 xl:hidden"
    >
      <NavigationLinks mobile onNavigate={onNavigate} />
    </m.nav>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    mobileNavRef.current?.querySelector("a")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    const desktopViewport = window.matchMedia("(min-width: 1280px)");
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopViewport.addEventListener("change", handleViewportChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopViewport.removeEventListener("change", handleViewportChange);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-5 xl:py-3">
        <Logo />
        <nav aria-label="Site navigation" className="hidden items-center gap-3 xl:flex 2xl:gap-5">
          <NavigationLinks />
        </nav>
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary xl:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>
      <LazyMotion features={domAnimation} strict>
        <AnimatePresence initial={false}>
          {menuOpen && (
            <MobileNavigation
              key="mobile-navigation"
              navRef={mobileNavRef}
              reduceMotion={Boolean(reduceMotion)}
              onNavigate={() => setMenuOpen(false)}
            />
          )}
        </AnimatePresence>
      </LazyMotion>
    </header>
  );
}
