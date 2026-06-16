import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../utils/cn";

/* ---------- Scroll reveal ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/* ---------- Stars ---------- */
export function Stars({
  rating,
  size = "text-base",
  className,
}: {
  rating: number;
  size?: string;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-flex gap-0.5 text-amber-500", size, className)}
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= rating ? "" : "text-charcoal-600/25"}>
          ★
        </span>
      ))}
    </span>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  light,
  center,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.25em]",
            light ? "text-sage-300" : "text-sage-600"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]",
          light ? "text-beige-50" : "text-charcoal-900"
        )}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-beige-100/70" : "text-charcoal-600"
          )}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

/* ---------- Buttons ---------- */
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-400";

export function ButtonLink({
  to,
  href,
  variant = "primary",
  children,
  className,
}: {
  to?: string;
  href?: string;
  variant?: "primary" | "outline" | "outlineLight" | "light";
  children: ReactNode;
  className?: string;
}) {
  const styles = {
    primary:
      "bg-sage-600 text-white shadow-soft hover:bg-sage-700 hover:shadow-lift hover:-translate-y-0.5",
    outline:
      "border border-charcoal-900/20 text-charcoal-900 hover:border-sage-600 hover:text-sage-700 hover:-translate-y-0.5",
    outlineLight:
      "border border-beige-50/40 text-beige-50 hover:bg-beige-50/10 hover:border-beige-50 hover:-translate-y-0.5",
    light:
      "bg-beige-50 text-charcoal-900 shadow-soft hover:bg-white hover:shadow-lift hover:-translate-y-0.5",
  }[variant];

  if (href) {
    return (
      <a href={href} className={cn(btnBase, styles, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? "/"} className={cn(btnBase, styles, className)}>
      {children}
    </Link>
  );
}

/* ---------- Page hero banner (inner pages) ---------- */
export function PageHero({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal-900 pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: "url(/images/hero-botanical.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-charcoal-900/40 to-charcoal-900" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="animate-fade-up mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sage-300">
          {eyebrow}
        </p>
        <h1 className="animate-fade-up delay-100 font-display text-4xl leading-tight text-beige-50 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {sub && (
          <p className="animate-fade-up delay-200 mt-5 max-w-2xl text-base leading-relaxed text-beige-100/75 sm:text-lg">
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------- Form field helpers ---------- */
export const inputCls =
  "w-full rounded-xl border border-charcoal-900/15 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder-charcoal-600/50 transition focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-200";

export function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
        {label}
        {required && <span className="ml-0.5 text-sage-600">*</span>}
      </span>
      {children}
    </label>
  );
}

/* ---------- Hook: page title ---------- */
export function usePageMeta(title: string, description?: string) {
  const ref = useRef(false);
  useEffect(() => {
    document.title = title;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description);
    }
    window.scrollTo({ top: 0, behavior: ref.current ? "smooth" : "auto" });
    ref.current = true;
  }, [title, description]);
}

/* ---------- Hook: simple state for forms ---------- */
export function useSubmitted(timeout = 6000) {
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    if (!submitted) return;
    const t = setTimeout(() => setSubmitted(false), timeout);
    return () => clearTimeout(t);
  }, [submitted, timeout]);
  return [submitted, setSubmitted] as const;
}
