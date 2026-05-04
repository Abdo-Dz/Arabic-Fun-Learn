import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const LESSON_TITLES: Record<string, string> = {
  "alef-ba-ta": "Letters: Alef, Ba, Ta",
  "tha-jeem-ha": "Letters: Tha, Jeem, Ha",
  "matching-1": "Match Letters!",
  "kha-dal-dhal": "Letters: Kha, Dal, Dhal",
  "quiz-1": "Quiz: First Letters",
  "listening-1": "Listen & Find",
  "ra-zay-seen": "Letters: Ra, Zay, Seen",
  "tracing-1": "Trace the Letters",
  "shin-sad-dad": "Letters: Shin, Sad, Dad",
  "matching-2": "Advanced Matching",
};

async function getOrCreatePlayerProgress() {
  const { data: existing } = await supabase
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
    const { data: badges } = await supabase.from("badges").select("*");
    const { data: allLessonProgress } = await supabase
      .from("lesson_progress")
      .select("*")
      .order("completed_at", { ascending: false })
      .limit(20);

    const recentActivity = (allLessonProgress || [])
      .filter((p: any) => p.completed && p.completed_at)
      .slice(0, 5)
      .map((p: any) => ({
        lessonId: p.lesson_id,
        lessonTitle: LESSON_TITLES[p.lesson_id] ?? p.lesson_id,
        starsEarned: p.stars_earned,
        completedAt: p.completed_at,
      }));

    return res.json({
      totalStars: player.total_stars,
      currentStreak: player.current_streak,
      longestStreak: player.longest_streak,
      totalLessonsCompleted: player.total_lessons_completed,
      totalLessons: 10,
      badges: (badges || []).map((b: any) => b.badge_key),
      recentActivity,
    });
  } catch (err) {
    console.error("Failed to fetch stats:", err);
    return res.status(500).json({ error: "Failed to fetch stats" });
  }
}
