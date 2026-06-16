import { useMemo, useState } from "react";
import { GALLERY, type GalleryCategory } from "../data/site";
import { ButtonLink, PageHero, Reveal, usePageMeta } from "../components/ui";
import { cn } from "../utils/cn";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Grey Blending",
  "Herbal Colour",
  "Colour Correction",
  "Haircuts",
  "Client Transformations",
  "Videos",
];

export default function Gallery() {
  usePageMeta(
    "Gallery | green_on_gray – Grey Blending & Herbal Colour Transformations London",
    "Browse real grey blending, herbal colour and colour correction work from green_on_gray, the women-owned organic hairdresser in London NW4."
  );

  const [active, setActive] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items = useMemo(
    () => (active === "All" ? GALLERY : GALLERY.filter((g) => g.category === active)),
    [active]
  );

  const lightboxItem = GALLERY.find((g) => g.id === lightbox);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Real clients. Real transformations."
        sub="Grey blending, herbal colour, careful corrections and precision cuts — browse the work, then imagine your own chapter."
      />

      <section className="bg-beige-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="Gallery categories">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  active === c
                    ? "bg-charcoal-900 text-beige-50 shadow-soft"
                    : "bg-white text-charcoal-700 shadow-soft hover:bg-sage-100"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="mt-12 columns-2 gap-4 sm:gap-5 lg:columns-3 [column-fill:_balance]">
            {items.map((g, i) => (
              <Reveal key={g.id} delay={(i % 3) * 60} className="mb-4 break-inside-avoid sm:mb-5">
                {g.type === "image" ? (
                  <button
                    type="button"
                    onClick={() => setLightbox(g.id)}
                    className="group relative block w-full overflow-hidden rounded-2xl shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "w-full object-cover transition-transform duration-700 group-hover:scale-105",
                        g.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                      )}
                    />
                    <span className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal-950/75 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="text-left text-xs font-semibold uppercase tracking-widest text-sage-300">
                        {g.category}
                      </span>
                    </span>
                  </button>
                ) : (
                  <div className="relative overflow-hidden rounded-2xl shadow-soft">
                    <video
                      src={g.src}
                      poster={g.poster}
                      controls
                      preload="none"
                      playsInline
                      className="aspect-video w-full bg-charcoal-950 object-cover"
                      aria-label={g.alt}
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-charcoal-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-sage-300 backdrop-blur">
                      ▶ Video
                    </span>
                  </div>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 rounded-3xl bg-charcoal-900 p-10 text-center sm:p-12">
            <h2 className="font-display text-2xl text-beige-50 sm:text-3xl">
              Love what you see? Your hair could be next.
            </h2>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <ButtonLink to="/booking">Book Appointment</ButtonLink>
              <ButtonLink href="https://www.instagram.com/green_on_gray/" variant="outlineLight">
                ◎ Follow @green_on_gray
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxItem && lightboxItem.type === "image" && (
        <div
          className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-charcoal-950/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.alt}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20"
            aria-label="Close image"
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
          <figure className="max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-lift"
            />
            <figcaption className="mt-4 text-center text-sm text-beige-100/70">
              {lightboxItem.alt}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
