import { useState } from "react";
import { OPENING_HOURS, SERVICES, SITE } from "../data/site";
import {
  Field,
  inputCls,
  PageHero,
  Reveal,
  usePageMeta,
  useSubmitted,
} from "../components/ui";
import { cn } from "../utils/cn";

export default function Booking() {
  usePageMeta(
    "Book a Grey Blending Assessment | green_on_gray London NW4",
    "Book a Grey Blending Assessment with Eugenie in London NW4. Submit hair photos, hair history, grey percentage and desired maintenance level."
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    message: "",
    hairHistory: "",
    maintenance: "",
    greyPercentage: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useSubmitted(8000);

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!form.phone.trim()) errs.phone = "Please enter your phone number.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      errs.email = "Please enter a valid email address.";
    if (!form.service) errs.service = "Please choose a service.";
    if (!form.date) errs.date = "Please pick a preferred date.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitted(true);
    setForm({ name: "", phone: "", email: "", service: "", date: "", time: "", message: "", hairHistory: "", maintenance: "", greyPercentage: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageHero
        eyebrow="Booking"
        title="Book Your Grey Blending Assessment"
        sub="Start with photos, hair history and your ideal maintenance level so Eugenie can plan a softer grey transition before your appointment."
      />

      <section className="bg-beige-50 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-5">
          {/* Sidebar */}
          <Reveal className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl bg-charcoal-900 p-8 text-beige-50 shadow-lift">
              <h2 className="font-display text-2xl">Prefer to call?</h2>
              <p className="mt-2 text-sm text-beige-100/65">
                The quickest way to grab a slot — Eugenie answers personally
                whenever she's not mid-colour.
              </p>
              <a
                href={SITE.phoneHref}
                className="mt-5 block rounded-2xl bg-sage-600 px-6 py-4 text-center font-display text-xl tracking-wide text-white transition hover:bg-sage-500"
              >
                ☏ {SITE.phone}
              </a>
              <p className="mt-4 rounded-xl bg-white/5 p-4 text-xs leading-relaxed text-beige-100/60">
                ✦ Appointments recommended. New colour clients may need a
                quick patch test 48 hours before their first colour service.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-soft">
              <h3 className="font-display text-xl text-charcoal-900">Opening hours</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {OPENING_HOURS.map((d) => (
                  <li key={d.day} className="flex justify-between gap-4 text-charcoal-700">
                    <span className="font-medium">{d.day}</span>
                    <span className="text-charcoal-600/70">{d.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={100} className="lg:col-span-3">
            {submitted && (
              <div
                role="status"
                className="animate-fade-up mb-8 flex items-start gap-4 rounded-3xl border border-sage-300 bg-sage-50 p-6 shadow-soft"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xl text-white">
                  ✓
                </span>
                <div>
                  <p className="font-display text-lg text-charcoal-900">
                    Booking request received!
                  </p>
                  <p className="mt-1 text-sm text-charcoal-600">
                    Eugenie will confirm your appointment shortly. For
                    same-week slots, calling {SITE.phone} is fastest.
                  </p>
                </div>
              </div>
            )}
            <form
              onSubmit={submit}
              noValidate
              className="space-y-6 rounded-3xl bg-white p-7 shadow-lift sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Name" required>
                  <input
                    type="text"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your full name"
                    className={cn(inputCls, errors.name && "border-red-400")}
                  />
                  {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                </Field>
                <Field label="Phone" required>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+44 …"
                    className={cn(inputCls, errors.phone && "border-red-400")}
                  />
                  {errors.phone && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>}
                </Field>
              </div>
              <Field label="Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className={cn(inputCls, errors.email && "border-red-400")}
                />
                {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
              </Field>
              <Field label="Service" required>
                <select
                  value={form.service}
                  onChange={set("service")}
                  className={cn(inputCls, errors.service && "border-red-400")}
                >
                  <option value="">Choose a service…</option>
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                {errors.service && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.service}</p>}
              </Field>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Preferred date" required>
                  <input
                    type="date"
                    value={form.date}
                    onChange={set("date")}
                    min={new Date().toISOString().split("T")[0]}
                    className={cn(inputCls, errors.date && "border-red-400")}
                  />
                  {errors.date && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.date}</p>}
                </Field>
                <Field label="Preferred time">
                  <input
                    type="time"
                    value={form.time}
                    onChange={set("time")}
                    className={inputCls}
                  />
                </Field>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Current grey percentage if known">
                  <select value={form.greyPercentage} onChange={set("greyPercentage")} className={inputCls}>
                    <option value="">Choose an estimate…</option>
                    <option value="20–40% grey">20–40% grey</option>
                    <option value="50%+ grey">50%+ grey</option>
                    <option value="Scattered silver">Scattered silver</option>
                    <option value="Not sure">Not sure</option>
                  </select>
                </Field>
                <Field label="Desired maintenance level">
                  <select value={form.maintenance} onChange={set("maintenance")} className={inputCls}>
                    <option value="">Choose one…</option>
                    <option value="Lowest maintenance possible">Lowest maintenance possible</option>
                    <option value="Every 8–12 weeks">Every 8–12 weeks</option>
                    <option value="Seasonal refresh only">Seasonal refresh only</option>
                    <option value="Open to advice">Open to advice</option>
                  </select>
                </Field>
              </div>
              <Field label="Hair history / current colouring routine">
                <textarea
                  rows={4}
                  value={form.hairHistory}
                  onChange={set("hairHistory")}
                  placeholder="Example: I currently colour my roots every 4 weeks, my ends are dark brown box dye, and I want a softer grey grow-out…"
                  className={cn(inputCls, "resize-y")}
                />
              </Field>
              <Field label="Message">
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Tell us what you would love to achieve, upload/send photos by follow-up message if needed, or mention anything we should know…"
                  className={cn(inputCls, "resize-y")}
                />
              </Field>
              <button
                type="submit"
                className="w-full rounded-full bg-sage-600 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-sage-700 hover:shadow-lift sm:w-auto"
              >
                Request my Grey Blending Assessment
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
