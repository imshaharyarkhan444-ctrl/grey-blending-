import { Link } from "react-router-dom";
import { SITE, SERVICES, SEED_REVIEWS, GALLERY } from "../data/site";
import { ButtonLink, Reveal, SectionHeading, Stars, usePageMeta } from "../components/ui";

const TRANSFORMATIONS = [
  "20–40% grey hair transformations",
  "50%+ grey transformations",
  "Dark hair with grey blending",
  "Blonde grey blending",
  "Grey grow-out transitions",
  "Dimensional grey blending for brunettes",
];

const FAQS = [
  ["Grey blending vs full grey coverage", "Full coverage hides silver completely and usually needs frequent root touch-ups. Grey blending softens the contrast between your natural silver and coloured hair so regrowth feels less obvious."],
  ["How often will I need appointments?", "Most clients move from 3–4 week root appointments to a more flexible maintenance rhythm. Your exact schedule depends on grey percentage, old colour and desired softness."],
  ["Will grey blending make me look older?", "Not when tone, placement and haircut are chosen carefully. The aim is polished dimension, brightness around the face and a grow-out that feels intentional."],
  ["How much grey do I need before starting?", "You can start with scattered silver, 20–40% grey, or 50%+ grey. The assessment helps decide whether blending, lowlights, glossing or a staged transition is best."],
  ["Can I stop coloring my roots every 4 weeks?", "That is the goal for many clients. Grey blending creates a lower-maintenance alternative to solid coverage, though the transition may take more than one appointment."],
];

export default function Home() {
  usePageMeta(
    "Grey Blending Specialist London NW4 | green_on_gray by Eugenie",
    "Grey blending specialist and grey transition specialist in London NW4. Lived-in color, low-maintenance color, grey coverage alternatives and dimensional grey blending for brunettes."
  );

  const showcase = GALLERY.filter((g) => g.type === "image" && g.category === "Grey Blending").slice(0, 6);
  const services = SERVICES.slice(0, 6);

  return (
    <>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-charcoal-950">
        <img src="/images/hero-botanical.jpg" alt="Soft neutral salon texture for grey blending specialist website" className="absolute inset-0 h-full w-full object-cover opacity-45" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/85 via-charcoal-950/60 to-charcoal-950/95" aria-hidden />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8">
          <div className="max-w-4xl">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-sage-400/30 bg-sage-600/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sage-300">
              Grey blending specialist · London NW4 · 5.0 ★ Google reviews
            </p>
            <h1 className="animate-fade-up delay-100 mt-6 font-display text-5xl leading-[1.03] text-beige-50 sm:text-6xl lg:text-7xl">
              Softer grey blending for a lower-maintenance colour life.
            </h1>
            <p className="animate-fade-up delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-beige-100/78 sm:text-xl">
              For clients tired of constant root touch-ups, Eugenie creates grey transition services, lived-in color and grey coverage alternatives that grow out gracefully.
            </p>
            <div className="animate-fade-up delay-300 mt-9 flex flex-wrap gap-3.5">
              <ButtonLink to="/booking">Book a Grey Blending Assessment</ButtonLink>
              <ButtonLink to="/gallery" variant="outlineLight">View Transformations</ButtonLink>
              <ButtonLink to="/booking" variant="outlineLight">Start Your Grey Transition</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-beige-50 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-sage-200/60" aria-hidden />
              <img src="/images/salon-real-03.png" alt="Soft grey blending transformation with dimensional silver grow-out" className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-lift" loading="lazy" />
              <div className="absolute -bottom-6 -right-3 rounded-2xl bg-charcoal-900 px-6 py-4 text-beige-50 shadow-lift sm:-right-6">
                <p className="font-display text-3xl text-sage-300">Lower-maintenance</p>
                <p className="text-xs uppercase tracking-widest text-beige-100/60">not high-pressure coverage</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="Own the grey transition" title="Become comfortable with your natural silver — without feeling unfinished." sub="Grey blending is not one formula. It is a tailored plan built around your grey percentage, old colour, skin tone, lifestyle and how often you actually want to visit the salon." />
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Grey transition specialist", "Grey coverage alternatives", "Grey blending for brunettes", "Lived-in color", "Low-maintenance color", "Dimensional grey blending"].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-charcoal-800"><span className="mt-0.5 text-sage-600">✦</span>{item}</li>
              ))}
            </ul>
            <div className="mt-8"><ButtonLink to="/booking" variant="outline">Schedule a Consultation</ButtonLink></div>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige-100 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal><SectionHeading center eyebrow="Signature services" title="Grey blending services designed around your maintenance level" sub="Clear, searchable services help new clients find exactly what they need: softer grow-out, fewer root touch-ups and a plan that still feels polished." /></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 80}>
                <Link to="/services" className="group block h-full rounded-3xl bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-xl text-sage-700 transition-colors group-hover:bg-sage-600 group-hover:text-white">{s.icon}</span>
                  <h3 className="mt-5 font-display text-xl text-charcoal-900">{s.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-600">{s.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center"><ButtonLink to="/services">Explore Grey Blending Services</ButtonLink></Reveal>
        </div>
      </section>

      <section className="bg-charcoal-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal><SectionHeading light eyebrow="Before & after" title="Transformations clients need to see before they book" sub="Realistic examples for 20–40% grey, 50%+ grey, dark hair, blondes and grey grow-out transitions." /></Reveal>
            <Reveal delay={100}><ButtonLink to="/gallery" variant="outlineLight">View Grey Blending Results</ButtonLink></Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {showcase.map((g, i) => (
              <Reveal key={g.id} delay={(i % 3) * 90}><Link to="/gallery" className="group block overflow-hidden rounded-2xl"><img src={g.src} alt={g.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></Link></Reveal>
            ))}
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TRANSFORMATIONS.map((t) => <p key={t} className="rounded-2xl bg-white/5 px-5 py-4 text-sm font-medium text-beige-100/80">✦ {t}</p>)}
          </div>
        </div>
      </section>

      <section className="bg-beige-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal><SectionHeading center eyebrow="Education first" title="Grey blending questions, answered before the chair" sub="Many clients do not know grey blending exists until they learn there is another option besides permanent root coverage." /></Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {FAQS.map(([q, a], i) => <Reveal key={q} delay={(i % 2) * 80}><article className="h-full rounded-3xl bg-white p-7 shadow-soft"><h3 className="font-display text-xl text-charcoal-900">{q}</h3><p className="mt-3 text-sm leading-relaxed text-charcoal-600">{a}</p></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-beige-100 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal><SectionHeading center eyebrow="Client testimonials" title="Nervous about changing your colour? Start with real stories." sub="Testimonials are written to show why clients chose grey blending, how often they used to colour, and how maintenance feels now." /></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {SEED_REVIEWS.slice(0, 3).map((r, i) => <Reveal key={r.id} delay={i * 100}><figure className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-soft"><Stars rating={r.rating} /><blockquote className="mt-4 flex-1 text-sm leading-relaxed text-charcoal-700">“{r.comment}”</blockquote><figcaption className="mt-6 text-sm font-semibold text-charcoal-900">{r.name}<span className="block text-xs font-medium uppercase tracking-wider text-sage-600">{r.service}</span></figcaption></figure></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-charcoal-950 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal><SectionHeading light eyebrow="Consultation funnel" title="Book your Grey Blending Assessment" sub="Submit your current hair photos, hair history, desired maintenance level, current colouring routine and grey percentage if known. Eugenie will use this to pre-qualify your best route." /></Reveal>
          <Reveal delay={100} className="rounded-3xl bg-white p-8 shadow-lift"><h3 className="font-display text-2xl text-charcoal-900">The Grey Blend Experience includes</h3><ul className="mt-6 grid gap-3 text-sm text-charcoal-700 sm:grid-cols-2">{["Consultation", "Custom color placement", "Toner/gloss", "Cut & style", "Home-care plan", "Maintenance schedule"].map((x)=><li key={x} className="rounded-2xl bg-sage-50 px-4 py-3">✦ {x}</li>)}</ul><div className="mt-7"><ButtonLink to="/booking">Book Your Grey Blending Assessment</ButtonLink></div></Reveal>
        </div>
      </section>

      <section className="bg-beige-50 py-20">
        <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sage-600">Instagram content mix</p>
          <h2 className="mt-3 font-display text-3xl text-charcoal-900 sm:text-4xl">Follow transformation reels, maintenance tips and client stories</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-charcoal-600">See before-and-after photos, transformation Reels, maintenance schedules, grey blending FAQs and results collages on Instagram. Natural search terms: #greyblending #grayblending #greyhairtransition #livedincolor #lowmaintenancehair #LondonHairdresser #LondonGreyBlending.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5"><ButtonLink href={SITE.instagram} variant="outline">Follow @green_on_gray</ButtonLink><ButtonLink to="/booking">Start Your Low-Maintenance Color Journey</ButtonLink></div>
        </Reveal>
      </section>
    </>
  );
}
