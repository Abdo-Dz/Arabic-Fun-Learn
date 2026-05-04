import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function getOrCreatePlayerProgress() {
  const { data: existing, error: fetchError } = await supabase
    .from("player_progress")
    .select("*")
    .limit(1)
    .single();

  if (existing) return existing;

  const { data: created, error: insertError } = await supabase
    .from("player_progress")
    .insert({
      total_stars: 0,
      total_lessons_completed: 0,
      current_streak: 0,
      longest_streak: 0,
    })
    .select()
    .single();

  if (insertError) throw insertError;
  return created;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const player = await getOrCreatePlayerProgress();
    const { data: badges, error: badgesError } = await supabase
      .from("badges")
      .select("*");

    if (badgesError) throw badgesError;

    return res.json({
      totalStars: player.total_stars,
      totalLessonsCompleted: player.total_lessons_completed,
      currentStreak: player.current_streak,
      badges: (badges || []).map((b: any) => b.badge_key),
      lastPlayedAt: player.last_played_at ?? null,
    });
  } catch (err) {
    console.error("Failed to fetch progress:", err);
    return res.status(500).json({ error: "Failed to fetch progress" });
  }
}

export { getOrCreatePlayerProgress };
