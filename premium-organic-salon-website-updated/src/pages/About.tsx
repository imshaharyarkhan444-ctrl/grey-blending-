import { SITE } from "../data/site";
import {
  ButtonLink,
  PageHero,
  Reveal,
  SectionHeading,
  usePageMeta,
} from "../components/ui";

const VALUES = [
  {
    icon: "❧",
    title: "Toxin-free first",
    text: "Ammonia-free and herbal colour lines are always the starting point. Your scalp and long-term hair health matter more than a quick result.",
  },
  {
    icon: "◐",
    title: "Colour analysis led",
    text: "Every transformation is mapped against your skin undertone, eye colour and natural grey pattern — so the colour suits you, not a trend.",
  },
  {
    icon: "♀",
    title: "Women-owned & independent",
    text: "A small, personal studio where you'll always see the same expert — no juniors finishing your colour, no conveyor-belt appointments.",
  },
  {
    icon: "✦",
    title: "Long-term relationships",
    text: "Many clients have sat in Eugenie's chair for years. Honest advice — even when it means recommending less — is how that trust is earned.",
  },
];

export default function About() {
  usePageMeta(
    "About Eugenie | green_on_gray – Women-Owned Hairdresser London NW4",
    "Meet Eugenie – grey blending and herbal hair colour expert in London NW4. Women-owned, toxin-free, colour analysis led hairdressing built on long-term client trust."
  );

  return (
    <>
      <PageHero
        eyebrow="About"
        title="The stylist behind green_on_gray"
        sub="Professional hairdresser. Colour correction specialist. Herbal colour expert. And above all — someone who genuinely listens."
      />

      {/* Story */}
      <section className="bg-beige-50 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <div className="relative lg:sticky lg:top-28">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-sage-200/60" aria-hidden />
              <img
                src="/images/salon-real-13.png"
                alt="Real herbal colour client result from the salon"
                className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
                loading="lazy"
              />
              <div className="absolute -bottom-5 left-5 rounded-2xl bg-charcoal-900 px-5 py-3.5 text-beige-50 shadow-lift">
                <p className="text-xs uppercase tracking-widest text-sage-300">Based in</p>
                <p className="font-display text-xl">London, NW4</p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-6 lg:col-span-3">
            <Reveal>
              <SectionHeading
                eyebrow="Eugenie's story"
                title="Colour that respects your hair — and your time of life"
              />
            </Reveal>
            <Reveal delay={80}>
              <p className="leading-relaxed text-charcoal-600">
                green_on_gray began with a simple observation: too many women
                were being told their only options were to cover every silver
                strand with harsh chemical dye every three weeks — or give up
                on colour altogether. Eugenie knew there was a kinder, more
                beautiful middle path.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="leading-relaxed text-charcoal-600">
                Today, from her <strong className="text-charcoal-900">women-owned studio in London NW4</strong>,
                she has built a reputation as one of the city's most trusted{" "}
                <strong className="text-charcoal-900">grey blending</strong> and{" "}
                <strong className="text-charcoal-900">herbal hair colour</strong>{" "}
                specialists. Her work softens the contrast between natural
                silver and coloured lengths, so regrowth becomes a feature —
                not an emergency.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="leading-relaxed text-charcoal-600">
                As a <strong className="text-charcoal-900">colour correction specialist</strong>,
                Eugenie is often the stylist clients find after something has
                gone wrong elsewhere — banding, brassiness, allergic reactions
                to harsh dyes. Her approach is calm and methodical: assess the
                hair honestly, protect its integrity, and rebuild the colour in
                stages using the gentlest professional products available.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="leading-relaxed text-charcoal-600">
                Every transformation is bespoke, guided by a personal{" "}
                <strong className="text-charcoal-900">colour analysis</strong> —
                because the most flattering shade for you has far more to do
                with your skin's undertone than with whatever is trending. And
                because the studio is small and personal, you'll always be
                welcomed by name, with tea, and never rushed.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <blockquote className="rounded-3xl border-l-4 border-sage-500 bg-white p-7 shadow-soft">
                <p className="font-display text-lg italic leading-relaxed text-charcoal-800">
                  “My favourite moment is when a client looks in the mirror and
                  says, ‘That's me — just better.’ That's the whole point.
                  Not a different person. You, beautifully blended.”
                </p>
                <footer className="mt-3 text-sm font-semibold text-sage-700">
                  — Eugenie, founder of green_on_gray
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-charcoal-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              light
              center
              eyebrow="How we work"
              title="What every client can expect"
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full rounded-3xl border border-white/10 bg-charcoal-800/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sage-500/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-600/20 text-xl text-sage-300">
                    {v.icon}
                  </span>
                  <h3 className="mt-5 font-display text-xl text-beige-50">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-beige-100/65">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-beige-100 py-20">
        <Reveal className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <h2 className="font-display text-3xl text-charcoal-900 sm:text-4xl">
            Come and meet Eugenie in person
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-charcoal-600">
            The best way to start is a relaxed consultation — bring your hair
            history, your questions, and your inspiration photos.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <ButtonLink to="/booking">Book a Consultation</ButtonLink>
            <ButtonLink href={SITE.phoneHref} variant="outline">
              ☏ {SITE.phone}
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
