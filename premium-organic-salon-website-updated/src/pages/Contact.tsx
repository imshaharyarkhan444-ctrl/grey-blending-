import { useState } from "react";
import { OPENING_HOURS, SITE } from "../data/site";
import {
  Field,
  inputCls,
  PageHero,
  Reveal,
  usePageMeta,
  useSubmitted,
} from "../components/ui";
import { cn } from "../utils/cn";

const DETAILS = [
  { icon: "✦", label: "Business", value: "green_on_gray" },
  { icon: "♀", label: "Specialist", value: "Eugenie | Grey Blending & Herbal Expert" },
  { icon: "📍", label: "Location", value: SITE.location },
  { icon: "☏", label: "Phone", value: SITE.phone, href: SITE.phoneHref },
  { icon: "⌂", label: "Website", value: SITE.website, href: SITE.websiteHref },
  { icon: "◎", label: "Instagram", value: "@green_on_gray", href: SITE.instagram },
];

export default function Contact() {
  usePageMeta(
    "Contact | green_on_gray – Eugenie, Hairdresser London NW4",
    "Contact green_on_gray in London NW4. Call +44 7500 600677, follow @green_on_gray on Instagram, or send a message to Eugenie, your grey blending expert."
  );

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useSubmitted(8000);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Please enter a valid email.";
    if (!form.message.trim()) errs.message = "Please write a short message.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Say hello — we'd love to hear from you"
        sub="Questions about grey blending, herbal colour or whether your hair is a candidate for correction? Get in touch."
      />

      <section className="bg-beige-50 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-3xl bg-white p-8 shadow-soft sm:p-10">
                <h2 className="font-display text-2xl text-charcoal-900">Studio details</h2>
                <ul className="mt-6 space-y-4">
                  {DETAILS.map((d) => (
                    <li key={d.label} className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                        {d.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-600/70">
                          {d.label}
                        </p>
                        {d.href ? (
                          <a
                            href={d.href}
                            target={d.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className="break-words text-sm font-medium text-charcoal-900 underline-offset-4 transition hover:text-sage-700 hover:underline"
                          >
                            {d.value}
                          </a>
                        ) : (
                          <p className="break-words text-sm font-medium text-charcoal-900">{d.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 rounded-2xl bg-sage-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sage-700">
                    From the business
                  </p>
                  <p className="mt-2 text-sm text-charcoal-700">
                    ♀ <strong>Women-owned</strong> · Specialities: grey blending,
                    herbal colour, toxin-free transformation, colour correction,
                    colour analysis.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Map placeholder */}
            <Reveal delay={100}>
              <div className="relative overflow-hidden rounded-3xl shadow-soft">
                <iframe
                  title="Map of green_on_gray salon area – London NW4"
                  src="https://www.google.com/maps?q=Hendon,+London+NW4&output=embed"
                  className="h-72 w-full border-0 grayscale-[35%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-charcoal-900/90 px-4 py-2 text-xs font-semibold text-beige-50 backdrop-blur">
                  📍 London, NW4 — exact address shared on booking
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form + hours */}
          <div className="space-y-6">
            <Reveal delay={120}>
              {submitted && (
                <div
                  role="status"
                  className="animate-fade-up mb-6 flex items-start gap-4 rounded-3xl border border-sage-300 bg-sage-50 p-6 shadow-soft"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xl text-white">
                    ✓
                  </span>
                  <div>
                    <p className="font-display text-lg text-charcoal-900">Message sent!</p>
                    <p className="mt-1 text-sm text-charcoal-600">
                      Thank you — Eugenie will reply as soon as she's out from
                      behind the chair.
                    </p>
                  </div>
                </div>
              )}
              <form
                onSubmit={submit}
                noValidate
                className="space-y-6 rounded-3xl bg-white p-8 shadow-lift sm:p-10"
              >
                <h2 className="font-display text-2xl text-charcoal-900">Send a message</h2>
                <Field label="Name" required>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className={cn(inputCls, errors.name && "border-red-400")}
                  />
                  {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                </Field>
                <Field label="Email" required>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={cn(inputCls, errors.email && "border-red-400")}
                  />
                  {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                </Field>
                <Field label="Message" required>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="How can we help your hair?"
                    className={cn(inputCls, "resize-y", errors.message && "border-red-400")}
                  />
                  {errors.message && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>}
                </Field>
                <button
                  type="submit"
                  className="w-full rounded-full bg-sage-600 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-sage-700 hover:shadow-lift sm:w-auto"
                >
                  Send message
                </button>
              </form>
            </Reveal>

            <Reveal delay={160}>
              <div className="rounded-3xl bg-charcoal-900 p-8 text-beige-50 shadow-soft sm:p-10">
                <h3 className="font-display text-xl">Opening hours</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {OPENING_HOURS.map((d) => (
                    <li key={d.day} className="flex justify-between gap-4">
                      <span className="text-beige-100/85">{d.day}</span>
                      <span className="text-beige-100/50">{d.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
