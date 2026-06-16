export const SITE = {
  name: "green_on_gray",
  specialist: "Eugenie",
  title: "Grey Blending & Herbal Hair Colour Expert in London",
  phone: "+44 7500 600677",
  phoneHref: "tel:+447500600677",
  website: "theorganichairdresserlondon.co.uk",
  websiteHref: "https://theorganichairdresserlondon.co.uk",
  instagram: "https://www.instagram.com/green_on_gray/",
  location: "London, NW4",
  rating: 5.0,
  reviewCount: 12,
};

export const OPENING_HOURS = [
  { day: "Monday", hours: "8:30 AM – 10 PM" },
  { day: "Tuesday", hours: "8 AM – 9:30 PM" },
  { day: "Wednesday", hours: "8 AM – 9:30 PM" },
  { day: "Thursday", hours: "8 AM – 9:30 PM" },
  { day: "Friday", hours: "8 AM – 9:30 PM" },
  { day: "Saturday", hours: "8 AM – 9:30 PM" },
  { day: "Sunday", hours: "9 AM – 9 PM" },
];

export interface Service {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: string;
  duration: string;
  featured?: boolean;
}

export const SERVICES: Service[] = [
  {
    slug: "grey-blending-assessment",
    name: "Grey Blending Assessment",
    short: "A focused consultation for your grey percentage, hair history and ideal maintenance level.",
    description:
      "Start here if you are tired of colouring your roots every four weeks. Eugenie reviews your current photos, grey pattern, previous colour, texture and desired maintenance level, then maps out the safest route into grey blending or a softer grey transition.",
    icon: "◐",
    duration: "45–60 mins",
    featured: true,
  },
  {
    slug: "grey-blend-experience",
    name: "The Grey Blend Experience",
    short: "Consultation, custom colour placement, toner/gloss, cut, style and home-care plan.",
    description:
      "A signature grey blending package designed for lower-maintenance colour. Includes consultation, bespoke colour placement, toner or gloss, cut and style, plus a personalised home-care plan so your grow-out stays soft between visits.",
    icon: "✦",
    duration: "2.5–4 hours",
    featured: true,
  },
  {
    slug: "grey-transition-services",
    name: "Grey Transition Services",
    short: "A calm route from full coverage to a softer silver grow-out.",
    description:
      "For clients ready to stop fighting their natural silver. Grey transition services soften old colour, reduce harsh root lines and create a staged plan for brunettes, blondes and darker hair with 20–40% or 50%+ grey.",
    icon: "☾",
    duration: "2–5 hours",
    featured: true,
  },
  {
    slug: "lived-in-color",
    name: "Lived-In Color",
    short: "Dimensional colour that looks polished today and grows out beautifully.",
    description:
      "Hand-placed highlights, lowlights and tonal glossing create soft dimension without obvious regrowth. Ideal for busy clients who want expensive-looking, low-maintenance color with fewer salon visits.",
    icon: "✶",
    duration: "2–3 hours",
    featured: true,
  },
  {
    slug: "low-maintenance-color",
    name: "Low-Maintenance Color Solutions",
    short: "Stretch appointments without letting your hair look neglected.",
    description:
      "A practical colour plan for clients who want fewer root touch-ups. Eugenie chooses placement, tone and depth around your natural grey pattern so the colour fades and grows out with intention.",
    icon: "❧",
    duration: "2–3 hours",
  },
  {
    slug: "grey-coverage-alternatives",
    name: "Grey Coverage Alternatives",
    short: "Softer options when solid root coverage feels too demanding.",
    description:
      "Instead of opaque grey coverage, explore glossing, lowlights, face-framing brightness, dimensional grey blending and herbal colour options that reduce contrast and make maintenance feel easier.",
    icon: "◌",
    duration: "Consultation-led",
  },
  {
    slug: "grey-blending-brunettes",
    name: "Grey Blending for Brunettes",
    short: "Dimensional grey blending for dark hair without stripy contrast.",
    description:
      "Brunette grey blending requires careful depth control. Eugenie uses lowlights, ribbons of brightness and glossing to soften silver regrowth while keeping richness through the lengths.",
    icon: "◒",
    duration: "2.5–4 hours",
  },
  {
    slug: "herbal-colour",
    name: "Herbal Hair Colour",
    short: "Plant-powered colour rich in henna, indigo, cassia and Ayurvedic botanicals.",
    description:
      "For clients who want colour without compromise, Eugenie blends professional-grade herbal pigments mixed fresh for your hair. Herbal colour can add shine, softness and depth while supporting a more natural salon experience.",
    icon: "✿",
    duration: "2.5–4 hours",
  },
  {
    slug: "colour-correction",
    name: "Colour Correction",
    short: "Banding, brassiness and old box dye calmly diagnosed and repaired.",
    description:
      "A careful correction plan for hair colour that feels too dark, too warm or too blocked. Hair integrity comes first, especially when transitioning from repeated grey coverage into softer blending.",
    icon: "❀",
    duration: "3–5 hours",
  },
  {
    slug: "cut-style",
    name: "Cut & Style",
    short: "A polished finish that supports your colour placement and daily routine.",
    description:
      "Precision cutting, face-framing and styling advice to make your grey blend, lived-in color or herbal colour result feel complete and easy to wear at home.",
    icon: "✂",
    duration: "45–75 mins",
  },
];

export type GalleryCategory =
  | "All"
  | "Grey Blending"
  | "Herbal Colour"
  | "Colour Correction"
  | "Haircuts"
  | "Client Transformations"
  | "Videos";

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
  tall?: boolean;
}

export const GALLERY: GalleryItem[] = [
  {
    id: "real-01",
    type: "image",
    src: "/images/salon-real-01.png",
    alt: "Long softly blended hair transformation, back view",
    category: "Grey Blending",
    tall: true,
  },
  {
    id: "real-02",
    type: "image",
    src: "/images/salon-real-02.png",
    alt: "Bright organic salon studio interior",
    category: "Client Transformations",
    tall: false,
  },
  {
    id: "real-03",
    type: "image",
    src: "/images/salon-real-03.png",
    alt: "Smooth long grey-blended hair result, back view",
    category: "Grey Blending",
    tall: true,
  },
  {
    id: "real-04",
    type: "image",
    src: "/images/salon-real-04.png",
    alt: "Soft natural herbal colour finish, side view",
    category: "Herbal Colour",
    tall: true,
  },
  {
    id: "real-05",
    type: "image",
    src: "/images/salon-real-05.png",
    alt: "Long dimensional blonde and brunette hair transformation",
    category: "Client Transformations",
    tall: true,
  },
  {
    id: "real-06",
    type: "image",
    src: "/images/salon-real-06.png",
    alt: "Glossy precision bob haircut, back view",
    category: "Haircuts",
    tall: false,
  },
  {
    id: "real-07",
    type: "image",
    src: "/images/salon-real-07.png",
    alt: "Warm copper herbal colour finish, side view",
    category: "Herbal Colour",
    tall: true,
  },
  {
    id: "real-08",
    type: "image",
    src: "/images/salon-real-08.png",
    alt: "Kids braided hairstyle with colourful finish",
    category: "Haircuts",
    tall: false,
  },
  {
    id: "real-09",
    type: "image",
    src: "/images/salon-real-09.png",
    alt: "Men's haircut and beard styling result",
    category: "Haircuts",
    tall: true,
  },
  {
    id: "real-10",
    type: "image",
    src: "/images/salon-real-10.png",
    alt: "Cool blonde grey blending and highlights result",
    category: "Grey Blending",
    tall: false,
  },
  {
    id: "real-11",
    type: "image",
    src: "/images/salon-real-11.png",
    alt: "Face-framing highlights and grey blending result",
    category: "Grey Blending",
    tall: false,
  },
  {
    id: "real-12",
    type: "image",
    src: "/images/salon-real-12.png",
    alt: "Sharp copper bob haircut, side view",
    category: "Haircuts",
    tall: false,
  },
  {
    id: "real-13",
    type: "image",
    src: "/images/salon-real-13.png",
    alt: "Curly herbal copper colour client result",
    category: "Herbal Colour",
    tall: false,
  },
  {
    id: "real-14",
    type: "image",
    src: "/images/salon-real-14.png",
    alt: "Blonde colour correction result, back view",
    category: "Colour Correction",
    tall: false,
  },
  {
    id: "real-15",
    type: "image",
    src: "/images/salon-real-15.png",
    alt: "Vibrant copper colour transformation, side view",
    category: "Herbal Colour",
    tall: true,
  },
  {
    id: "real-16",
    type: "image",
    src: "/images/salon-real-16.png",
    alt: "Men's textured haircut result",
    category: "Haircuts",
    tall: false,
  },
  {
    id: "real-17",
    type: "image",
    src: "/images/salon-real-17.png",
    alt: "Dimensional brunette colour correction, side view",
    category: "Colour Correction",
    tall: false,
  },
  {
    id: "real-18",
    type: "image",
    src: "/images/salon-real-18.png",
    alt: "Long curled balayage transformation, back view",
    category: "Client Transformations",
    tall: false,
  },
  {
    id: "real-19",
    type: "image",
    src: "/images/salon-real-19.png",
    alt: "Natural curly haircut client result",
    category: "Haircuts",
    tall: false,
  },
  {
    id: "real-20",
    type: "image",
    src: "/images/salon-real-20.png",
    alt: "Soft grey blending with face-framing layers",
    category: "Grey Blending",
    tall: false,
  },
  {
    id: "real-21",
    type: "image",
    src: "/images/salon-real-21.png",
    alt: "Dimensional blonde brunette colour correction",
    category: "Colour Correction",
    tall: false,
  },
  {
    id: "real-22",
    type: "image",
    src: "/images/salon-real-22.png",
    alt: "Long warm copper herbal colour, back view",
    category: "Herbal Colour",
    tall: false,
  },
  {
    id: "real-23",
    type: "image",
    src: "/images/salon-real-23.png",
    alt: "Before and after herbal hair colour first visit",
    category: "Client Transformations",
    tall: false,
  },
  {
    id: "real-24",
    type: "image",
    src: "/images/salon-real-24.png",
    alt: "Before and after copper colour second visit",
    category: "Client Transformations",
    tall: false,
  },
  {
    id: "real-25",
    type: "image",
    src: "/images/salon-real-25.png",
    alt: "Soft layered hair colour client selfie",
    category: "Client Transformations",
    tall: true,
  }
];

export interface SeedReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  service?: string;
  source: "google";
}

export const SEED_REVIEWS: SeedReview[] = [
  {
    id: "s1",
    name: "Maria K.",
    rating: 5,
    comment:
      "I am always very happy with results. Eugenie listens carefully, never rushes, and my grey blending grows out so softly that I've stopped panicking about regrowth completely.",
    date: "2025-11-02",
    service: "Grey Blending",
    source: "google",
  },
  {
    id: "s2",
    name: "Sarah T.",
    rating: 5,
    comment:
      "Extremely talented and knowledgeable hairdresser. She explained exactly why my old colour kept turning brassy and fixed it gently over two visits instead of frying my hair in one.",
    date: "2025-09-18",
    service: "Colour Correction",
    source: "google",
  },
  {
    id: "s3",
    name: "Joanna P.",
    rating: 5,
    comment:
      "No one can cut my asymmetric bob hairstyle as amazing as Eugenie. I've tried other salons when travelling and always come straight back. Worth every minute of the journey to NW4.",
    date: "2025-08-05",
    service: "Asymmetric Bob",
    source: "google",
  },
  {
    id: "s4",
    name: "Helen W.",
    rating: 5,
    comment:
      "The herbal colour has completely changed my hair. No scalp irritation, gorgeous shine, and the colour is so much richer than the chemical dyes I used for years.",
    date: "2025-07-12",
    service: "Herbal Hair Colour",
    source: "google",
  },
  {
    id: "s5",
    name: "Amrita D.",
    rating: 5,
    comment:
      "The colour analysis consultation was eye-opening. Eugenie showed me which tones actually suit my skin — I'd been asking for the wrong colour for a decade!",
    date: "2025-06-20",
    service: "Colour Analysis",
    source: "google",
  },
  {
    id: "s6",
    name: "Caroline B.",
    rating: 5,
    comment:
      "She takes my daughter for her haircuts too — so patient and kind. A genuinely welcoming, family-friendly salon experience every single time.",
    date: "2025-05-08",
    service: "Kids Haircut",
    source: "google",
  },
];
