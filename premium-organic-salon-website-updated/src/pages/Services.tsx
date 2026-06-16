import { SERVICES, SITE } from "../data/site";
import { ButtonLink, PageHero, Reveal, usePageMeta } from "../components/ui";

export default function Services() {
  usePageMeta(
    "Grey Blending Services London NW4 | Grey Transition Specialist green_on_gray",
    "Grey Blending Assessment, The Grey Blend Experience, grey transition services, lived-in color, low-maintenance color and grey coverage alternatives in London NW4."
  );

  return (
    <>
      <PageHero
        eyebrow="Grey blending services"
        title="Specialist colour services for softer grey grow-out"
        sub="From a first Grey Blending Assessment to a complete Grey Blend Experience, every service is designed to reduce harsh root lines and support a lower-maintenance colour plan."
      />

      <section className="bg-beige-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 90}>
                <article className={`group relative h-full overflow-hidden rounded-3xl p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-10 ${s.featured ? "bg-charcoal-900 text-beige-50" : "bg-white text-charcoal-900"}`}>
                  {s.featured && <span className="absolute right-6 top-6 rounded-full bg-sage-600/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-sage-300">Specialist</span>}
                  <div className="flex items-start gap-5">
                    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl transition-colors ${s.featured ? "bg-sage-600/20 text-sage-300 group-hover:bg-sage-600 group-hover:text-white" : "bg-sage-100 text-sage-700 group-hover:bg-sage-600 group-hover:text-white"}`}>{s.icon}</span>
                    <div>
                      <h2 className="font-display text-2xl leading-snug">{s.name}</h2>
                      <p className={`mt-1 text-xs font-semibold uppercase tracking-widest ${s.featured ? "text-sage-300" : "text-sage-600"}`}>◷ {s.duration}</p>
                    </div>
                  </div>
                  <p className={`mt-5 leading-relaxed ${s.featured ? "text-beige-100/75" : "text-charcoal-600"}`}>{s.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 rounded-3xl bg-sage-700 p-10 text-center sm:p-14">
            <h2 className="font-display text-3xl text-white sm:text-4xl">The Grey Blend Experience</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-sage-100">
              A premium package for clients who want a guided grey transition: consultation, custom color placement, toner/gloss, cut and style, plus a home-care plan with a realistic maintenance schedule.
            </p>
            <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
              {["Consultation", "Custom color placement", "Toner/gloss", "Cut & style", "Home-care plan", "Maintenance guidance"].map((item) => (
                <span key={item} className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white">{item}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <ButtonLink to="/booking" variant="light">Book Your Grey Blending Assessment</ButtonLink>
              <ButtonLink href={SITE.phoneHref} variant="outlineLight">☏ {SITE.phone}</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
