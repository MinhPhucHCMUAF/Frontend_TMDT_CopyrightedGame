import type { Review } from "../types/index.ts";

export function ratingStats(reviews: Review[], productId: string) {
  const list = reviews.filter((r) => r.productId === productId);
  const count = list.length;
  const average = count ? list.reduce((s, r) => s + r.rating, 0) / count : 0;
  return { count, average };
}
