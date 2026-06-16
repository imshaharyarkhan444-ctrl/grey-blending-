import { useEffect, useMemo, useRef, useState } from "react";
import { SEED_REVIEWS, SERVICES, SITE } from "../data/site";
import {
  compressImage,
  formatReviewDate,
  loadReviews,
  saveReview,
  type UserReview,
} from "../lib/reviews";
import {
  Field,
  inputCls,
  PageHero,
  Reveal,
  Stars,
  usePageMeta,
} from "../components/ui";
import { cn } from "../utils/cn";

type AnyReview = UserReview | (typeof SEED_REVIEWS)[number];

function isLocal(r: AnyReview): r is UserReview {
  return r.source === "local";
}

export default function Reviews() {
  usePageMeta(
    "Reviews | green_on_gray – 5.0★ Rated Hairdresser London NW4",
    "Read 5.0★ client reviews for Eugenie at green_on_gray, London NW4 — and share your own grey blending or herbal colour experience with photos."
  );

  const [userReviews, setUserReviews] = useState<UserReview[]>([]);
  useEffect(() => setUserReviews(loadReviews()), []);

  const allReviews = useMemo<AnyReview[]>(() => {
    return [...userReviews, ...SEED_REVIEWS].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [userReviews]);

  /* ---------- form state ---------- */
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [service, setService] = useState("");
  const [comment, setComment] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const photoInput = useRef<HTMLInputElement>(null);
  const videoInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLElement>(null);

  const handlePhoto = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((e) => ({ ...e, photo: "Please choose an image file." }));
      return;
    }
    try {
      const data = await compressImage(file);
      setPhotoPreview(data);
      setErrors(({ photo: _drop, ...rest }) => rest);
    } catch {
      setErrors((e) => ({ ...e, photo: "Couldn't process that image — try another." }));
    }
  };

  const handleVideo = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setErrors((e) => ({ ...e, video: "Please choose a video file." }));
      return;
    }
    if (videoPreview) URL.revokeObjectURL(videoPreview);
    setVideoPreview(URL.createObjectURL(file));
    setErrors(({ video: _drop, ...rest }) => rest);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Please enter your name.";
    if (!comment.trim() || comment.trim().length < 10)
      errs.comment = "Please share a few words (at least 10 characters).";
    if (rating < 1 || rating > 5) errs.rating = "Please choose a rating.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSubmitting(true);
    const review: UserReview = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      rating,
      comment: comment.trim(),
      service: service || undefined,
      date: new Date().toISOString(),
      photo: photoPreview ?? undefined,
      video: videoPreview ?? undefined,
      source: "local",
    };
    const updated = saveReview(review);
    // keep session-only video previews for reviews submitted this session
    setUserReviews((prev) => {
      const videos = new Map(prev.filter((r) => r.video).map((r) => [r.id, r.video]));
      return updated.map((r) =>
        r.video || !videos.has(r.id) ? r : { ...r, video: videos.get(r.id) }
      );
    });
    setSubmitting(false);
    setSuccess(true);
    setName("");
    setRating(5);
    setService("");
    setComment("");
    setPhotoPreview(null);
    setVideoPreview(null);
    if (photoInput.current) photoInput.current.value = "";
    if (videoInput.current) videoInput.current.value = "";
    window.setTimeout(() => setSuccess(false), 7000);
  };

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Trusted by clients, year after year"
        sub="Every Google review green_on_gray has ever received is 5 stars. Read real experiences — and share your own, with photos of your result."
      />

      {/* Rating summary */}
      <section className="bg-beige-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-charcoal-900 p-9 shadow-lift sm:p-12 lg:flex-row">
              <div className="text-center lg:text-left">
                <p className="font-display text-6xl text-beige-50 sm:text-7xl">
                  {SITE.rating.toFixed(1)}
                </p>
                <Stars rating={5} size="text-2xl" className="mt-2" />
                <p className="mt-2 text-sm text-beige-100/60">
                  Based on {SITE.reviewCount} Google reviews
                </p>
              </div>
              <div className="hidden h-24 w-px bg-white/10 lg:block" aria-hidden />
              <div className="grid max-w-xl gap-4 text-center sm:grid-cols-3 lg:text-left">
                {[
                  ["100%", "5-star reviews"],
                  ["NW4", "London local"],
                  ["♀", "Women-owned"],
                ].map(([big, small]) => (
                  <div key={small}>
                    <p className="font-display text-3xl text-sage-300">{big}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-beige-100/55">
                      {small}
                    </p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-full bg-sage-600 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-sage-500"
              >
                ✎ Write a review
              </button>
            </div>
          </Reveal>

          {/* Review cards */}
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {allReviews.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 70}>
                <article className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-200 font-display text-lg text-sage-800">
                        {r.name.charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-charcoal-900">{r.name}</p>
                        <p className="text-xs text-charcoal-600">
                          {formatReviewDate(r.date)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                        r.source === "google"
                          ? "bg-beige-100 text-charcoal-600"
                          : "bg-sage-100 text-sage-700"
                      )}
                    >
                      {r.source === "google" ? "Google" : "Verified visit"}
                    </span>
                  </div>
                  <Stars rating={r.rating} className="mt-4" />
                  {r.service && (
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-sage-600">
                      {r.service}
                    </p>
                  )}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-700">
                    {r.comment}
                  </p>
                  {isLocal(r) && (r.photo || r.video) && (
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {r.photo && (
                        <img
                          src={r.photo}
                          alt={`Result photo shared by ${r.name} with their review`}
                          loading="lazy"
                          className="aspect-square w-full rounded-xl object-cover"
                        />
                      )}
                      {r.video && (
                        <video
                          src={r.video}
                          controls
                          preload="metadata"
                          className="aspect-square w-full rounded-xl bg-charcoal-950 object-cover"
                          aria-label={`Result video shared by ${r.name}`}
                        />
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Submission form */}
      <section ref={formRef} className="bg-beige-100 py-20 sm:py-28 scroll-mt-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sage-600">
                Share your experience
              </p>
              <h2 className="mt-3 font-display text-3xl text-charcoal-900 sm:text-4xl">
                Write a review
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-charcoal-600">
                Had a grey blending treatment or herbal colour with Eugenie?
                Tell others about it — and upload a photo or video of your
                result if you'd like.
              </p>
            </div>
          </Reveal>

          {success && (
            <div
              role="status"
              className="animate-fade-up mt-8 flex items-start gap-4 rounded-3xl border border-sage-300 bg-sage-50 p-6 shadow-soft"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xl text-white">
                ✓
              </span>
              <div>
                <p className="font-display text-lg text-charcoal-900">
                  Thank you — your review is live!
                </p>
                <p className="mt-1 text-sm text-charcoal-600">
                  It's now showing at the top of the reviews above. We truly
                  appreciate you taking the time. 💚
                </p>
              </div>
            </div>
          )}

          <Reveal delay={100}>
            <form
              onSubmit={submit}
              noValidate
              className="mt-10 space-y-6 rounded-3xl bg-white p-7 shadow-lift sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Your name" required>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anna M."
                    className={cn(inputCls, errors.name && "border-red-400")}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                  )}
                </Field>
                <Field label="Service (optional)">
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Select a service…</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Your rating" required>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className={cn(
                        "text-3xl transition-transform hover:scale-110 focus:outline-none",
                        star <= (hoverRating || rating)
                          ? "text-amber-500"
                          : "text-charcoal-600/20"
                      )}
                      aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    >
                      ★
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-medium text-charcoal-600">
                    {rating}/5
                  </span>
                </div>
              </Field>

              <Field label="Your review" required>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  placeholder="e.g. I had a grey blending treatment and I'm thrilled with the result…"
                  className={cn(inputCls, "resize-y", errors.comment && "border-red-400")}
                />
                {errors.comment && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">{errors.comment}</p>
                )}
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Result photo (optional)">
                  <input
                    ref={photoInput}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhoto(e.target.files?.[0])}
                    className="block w-full cursor-pointer text-sm text-charcoal-600 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-sage-100 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-sage-700 hover:file:bg-sage-200"
                  />
                  {errors.photo && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.photo}</p>
                  )}
                  {photoPreview && (
                    <div className="relative mt-3 inline-block">
                      <img
                        src={photoPreview}
                        alt="Preview of your uploaded result photo"
                        className="h-28 w-28 rounded-xl object-cover shadow-soft"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoPreview(null);
                          if (photoInput.current) photoInput.current.value = "";
                        }}
                        className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-charcoal-900 text-xs text-white"
                        aria-label="Remove photo"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </Field>
                <Field label="Result video (optional)">
                  <input
                    ref={videoInput}
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleVideo(e.target.files?.[0])}
                    className="block w-full cursor-pointer text-sm text-charcoal-600 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-sage-100 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-sage-700 hover:file:bg-sage-200"
                  />
                  {errors.video && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.video}</p>
                  )}
                  {videoPreview && (
                    <div className="relative mt-3 inline-block">
                      <video
                        src={videoPreview}
                        className="h-28 w-44 rounded-xl bg-charcoal-950 object-cover shadow-soft"
                        controls
                        preload="metadata"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (videoPreview) URL.revokeObjectURL(videoPreview);
                          setVideoPreview(null);
                          if (videoInput.current) videoInput.current.value = "";
                        }}
                        className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-charcoal-900 text-xs text-white"
                        aria-label="Remove video"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                  <p className="mt-2 text-[11px] leading-snug text-charcoal-600/70">
                    Videos are previewed for this browsing session; photos are
                    saved with your review on this device.
                  </p>
                </Field>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-sage-600 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-sage-700 hover:shadow-lift disabled:opacity-60 sm:w-auto"
              >
                {submitting ? "Publishing…" : "Publish my review"}
              </button>
              <p className="text-xs leading-relaxed text-charcoal-600/70">
                Reviews are stored locally in your browser (up to 100 — the
                oldest is removed automatically once the limit is reached).
                Newest reviews always appear first.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
