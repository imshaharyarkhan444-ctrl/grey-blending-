export interface UserReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string; // ISO string
  photo?: string; // base64 data URL (compressed)
  video?: string; // object URL (session-only preview)
  service?: string;
  source: "local";
}

const STORAGE_KEY = "green_on_gray_reviews";
const MAX_REVIEWS = 100;

export function loadReviews(): UserReview[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as UserReview[];
  } catch {
    return [];
  }
}

/**
 * Adds a review, enforcing the 100-review cap by removing the
 * oldest reviews first. Returns the updated, newest-first list.
 */
export function saveReview(review: UserReview): UserReview[] {
  const existing = loadReviews();
  // newest first
  let updated = [review, ...existing].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  if (updated.length > MAX_REVIEWS) {
    updated = updated.slice(0, MAX_REVIEWS); // drop oldest
  }
  persist(updated);
  return updated;
}

function persist(reviews: UserReview[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Storage full (likely large photos) — drop oldest photos, then oldest reviews.
    const trimmed = [...reviews];
    while (trimmed.length > 0) {
      const oldestWithPhoto = [...trimmed].reverse().find((r) => r.photo);
      if (oldestWithPhoto) {
        oldestWithPhoto.photo = undefined;
      } else {
        trimmed.pop();
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
        return;
      } catch {
        /* keep trimming */
      }
    }
  }
}

/**
 * Compresses an image file to a small base64 JPEG suitable for localStorage.
 */
export function compressImage(file: File, maxDim = 900, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("Invalid image"));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

export function formatReviewDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}
