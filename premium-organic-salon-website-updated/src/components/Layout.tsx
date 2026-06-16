import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SITE, OPENING_HOURS } from "../data/site";
import { cn } from "../utils/cn";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-600 font-display text-xl text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
        g
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-lg tracking-wide",
            light ? "text-beige-50" : "text-charcoal-900"
          )}
        >
          green_on_gray
        </span>
        <span
          className={cn(
            "block text-[10px] font-medium uppercase tracking-[0.22em]",
            light ? "text-sage-300" : "text-sage-600"
          )}
        >
          Eugenie · London NW4
        </span>
      </span>
    </Link>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "bg-charcoal-950/95 shadow-lift backdrop-blur-md"
          : "bg-gradient-to-b from-charcoal-950/70 to-transparent"
      )}
    >
      <div className="mx-auto grid h-18 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 py-3 sm:px-8">
        <div className="justify-self-start"><Logo /></div>
        <nav className="hidden items-center justify-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sage-600/20 text-sage-300"
                    : "text-beige-100/80 hover:bg-white/5 hover:text-beige-50"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            className="ml-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-sage-500 hover:-translate-y-0.5"
          >
            Book Assessment
          </Link>
        </nav>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center justify-self-end rounded-full text-beige-50 transition hover:bg-white/10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-4 w-5">
            <span
              className={cn(
                "absolute left-0 top-0 h-0.5 w-full bg-current transition-all duration-300",
                open && "top-1/2 -translate-y-1/2 rotate-45"
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current transition-opacity duration-300",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 h-0.5 w-full bg-current transition-all duration-300",
                open && "bottom-1/2 translate-y-1/2 -rotate-45"
              )}
            />
          </span>
        </button>
      </div>
      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 lg:hidden",
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="space-y-1 px-5 pb-6 pt-2" aria-label="Mobile navigation">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                  isActive
                    ? "bg-sage-600/20 text-sage-300"
                    : "text-beige-100/85 hover:bg-white/5"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            className="mt-2 block rounded-xl bg-sage-600 px-4 py-3 text-center text-base font-semibold text-white"
          >
            Book Assessment
          </Link>
          <a
            href={SITE.phoneHref}
            className="block rounded-xl border border-white/15 px-4 py-3 text-center text-base font-semibold text-beige-50"
          >
            Call {SITE.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal-950 text-beige-100/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed">
            Women-owned hairdressing studio in London NW4. Grey blending, grey transition services, lived-in color and low-maintenance colour solutions by Eugenie.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-sage-600/15 px-4 py-1.5 text-xs font-semibold text-sage-300">
            ♀ Women-owned business
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg text-beige-50">Specialities</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              "Grey blending specialist",
              "Grey transition specialist",
              "Lived-in color",
              "Low-maintenance color",
              "Grey coverage alternatives",
            ].map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span className="text-sage-400">❧</span> {s}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-beige-50">Opening Hours</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {OPENING_HOURS.map((d) => (
              <li key={d.day} className="flex justify-between gap-4">
                <span>{d.day}</span>
                <span className="text-beige-100/50">{d.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-beige-50">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={SITE.phoneHref} className="transition hover:text-sage-300">
                ☏ {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={SITE.websiteHref}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-sage-300"
              >
                ⌂ {SITE.website}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-sage-300"
              >
                ◎ @green_on_gray
              </a>
            </li>
            <li>📍 {SITE.location}</li>
          </ul>
          <Link
            to="/booking"
            className="mt-6 inline-block rounded-full bg-sage-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-sage-500"
          >
            Book Assessment
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-beige-100/40">
        © {new Date().getFullYear()} green_on_gray · Eugenie | Grey Blending &amp;
        Herbal Expert · London NW4 · 5.0 ★ ({SITE.reviewCount} reviews)
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* Mobile sticky call bar */}
      <a
        href={SITE.phoneHref}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-sage-600 text-xl text-white shadow-lift transition hover:scale-105 lg:hidden"
        aria-label={`Call ${SITE.phone}`}
      >
        ☏
      </a>
    </div>
  );
}
