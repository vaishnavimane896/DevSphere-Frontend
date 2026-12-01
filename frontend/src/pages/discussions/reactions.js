// Pure helpers for like / dislike so the UI can update instantly (optimistic) and roll back on error.

const value = (reaction) => (reaction === "like" ? 1 : reaction === "dislike" ? -1 : 0);

/** Returns a copy of `item` as it would look after the user picks `next` (null clears it). */
export function withReaction(item, next) {
  const prev = item.myReaction ?? null;
  if (prev === next) return item;
  let likeCount = item.likeCount || 0;
  let dislikeCount = item.dislikeCount || 0;
  if (prev === "like") likeCount -= 1;
  if (prev === "dislike") dislikeCount -= 1;
  if (next === "like") likeCount += 1;
  if (next === "dislike") dislikeCount += 1;
  return { ...item, myReaction: next, likeCount, dislikeCount, votes: (item.votes || 0) + value(next) - value(prev) };
}

/** Clicking the reaction you already picked clears it. */
export const nextReaction = (current, clicked) => (current === clicked ? null : clicked);

// ---------- helpful / not helpful classification ----------
// The verdict comes only from the like : dislike ratio, so it is easy to explain:
//   helpful      70% or more of ratings are likes
//   mixed        41% to 69%
//   not helpful  40% or less
// Below MIN_RATINGS total ratings there isn't enough signal, so we say so instead of guessing.
export const MIN_RATINGS = 3;
export const HELPFUL_AT = 70;
export const NOT_HELPFUL_AT = 40;

export const VERDICTS = {
  helpful: { label: "Helpful", tone: "success", bar: "bg-success" },
  mixed: { label: "Mixed", tone: "warning", bar: "bg-warning" },
  not_helpful: { label: "Not helpful", tone: "critical", bar: "bg-critical" },
  unrated: { label: "Not enough ratings", tone: "neutral", bar: "bg-outline-variant" },
};

export function helpfulnessOf({ likeCount = 0, dislikeCount = 0 } = {}) {
  const total = likeCount + dislikeCount;
  const percent = total ? Math.round((likeCount / total) * 100) : null;
  let verdict = "unrated";
  if (total >= MIN_RATINGS) verdict = percent >= HELPFUL_AT ? "helpful" : percent <= NOT_HELPFUL_AT ? "not_helpful" : "mixed";
  return { verdict, percent, total, needed: Math.max(0, MIN_RATINGS - total), ...VERDICTS[verdict] };
}

/**
 * Ranking score for "Best" ordering: the lower bound of the 95% Wilson interval for the like ratio.
 * It keeps 1 like / 0 dislikes from outranking 20 likes / 2 dislikes.
 */
export function qualityScore({ likeCount = 0, dislikeCount = 0 } = {}) {
  const n = likeCount + dislikeCount;
  if (!n) return 0;
  const z = 1.96;
  const p = likeCount / n;
  return (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) / (1 + (z * z) / n);
}
