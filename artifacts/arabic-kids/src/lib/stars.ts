export function calculateStars(score: number, total: number): number {
  const pct = total > 0 ? (score / total) * 100 : 0;
  if (pct >= 90) return 3;
  if (pct >= 60) return 2;
  return 1;
}

export const BADGE_LABELS: Record<string, string> = {
  first_steps: "First Steps",
  star_collector: "Star Collector",
  on_fire: "On Fire",
  alphabet_hero: "Alphabet Hero",
  quiz_master: "Quiz Master",
};

export const BADGE_DESCRIPTIONS: Record<string, string> = {
  first_steps: "Complete your first lesson",
  star_collector: "Earn 10 total stars",
  on_fire: "Keep a 3-day streak",
  alphabet_hero: "Complete all alphabet lessons",
  quiz_master: "Get 3 stars on a quiz",
};
