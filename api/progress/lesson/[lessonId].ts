import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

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

async function computeAndAwardBadges(
  totalStars: number,
  streak: number,
  allLessonProgress: any[],
  existingBadges: any[]
) {
  const existingKeys = new Set(existingBadges.map((b) => b.badge_key));
  const newBadges: string[] = [];

  const completedCount = allLessonProgress.filter((p) => p.completed).length;
  const alphabetCompleted = allLessonProgress.filter(
    (p) =>
      p.completed &&
      [
        "alef-ba-ta",
        "tha-jeem-ha",
        "kha-dal-dhal",
        "ra-zay-seen",
        "shin-sad-dad",
      ].includes(p.lesson_id)
  ).length;
  const quizStars = allLessonProgress.filter(
    (p) =>
      p.completed && p.stars_earned === 3 && ["quiz-1"].includes(p.lesson_id)
  ).length;

  if (completedCount >= 1 && !existingKeys.has("first_steps")) {
    newBadges.push("first_steps");
  }
  if (totalStars >= 10 && !existingKeys.has("star_collector")) {
    newBadges.push("star_collector");
  }
  if (streak >= 3 && !existingKeys.has("on_fire")) {
    newBadges.push("on_fire");
  }
  if (alphabetCompleted >= 5 && !existingKeys.has("alphabet_hero")) {
    newBadges.push("alphabet_hero");
  }
  if (quizStars >= 1 && !existingKeys.has("quiz_master")) {
    newBadges.push("quiz_master");
  }

  if (newBadges.length > 0) {
    await supabase
      .from("badges")
      .insert(newBadges.map((key) => ({ badge_key: key })));
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const { lessonId } = req.query;

  if (req.method === "GET") {
    try {
      const { data: progress, error } = await supabase
        .from("lesson_progress")
        .select("*")
        .eq("lesson_id", lessonId)
        .single();

      if (error && error.code !== "PGRST116") {
        throw error;
      }

      if (!progress) {
        return res.json({
          lessonId,
          starsEarned: 0,
          completed: false,
          attempts: 0,
          bestScore: 0,
          completedAt: null,
        });
      }

      return res.json({
        lessonId: progress.lesson_id,
        starsEarned: progress.stars_earned,
        completed: progress.completed,
        attempts: progress.attempts,
        bestScore: progress.best_score,
        completedAt: progress.completed_at ?? null,
      });
    } catch (err) {
      console.error("Failed to fetch lesson progress:", err);
      return res.status(500).json({ error: "Failed to fetch lesson progress" });
    }
  }

  if (req.method === "POST") {
    const { starsEarned, score, completed } = req.body;

    if (
      typeof starsEarned !== "number" ||
      typeof score !== "number" ||
      typeof completed !== "boolean"
    ) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    try {
      const { data: existing } = await supabase
        .from("lesson_progress")
        .select("*")
        .eq("lesson_id", lessonId)
        .single();

      let lessonProgress;
      const now = new Date().toISOString();

      if (existing) {
        const newBestScore = Math.max(existing.best_score, score);
        const newStars = Math.max(existing.stars_earned, starsEarned);
        const wasCompleted = existing.completed;

        const { data: updated, error: updateError } = await supabase
          .from("lesson_progress")
          .update({
            stars_earned: newStars,
            completed: completed || existing.completed,
            attempts: existing.attempts + 1,
            best_score: newBestScore,
            completed_at:
              completed && !wasCompleted ? now : existing.completed_at,
            updated_at: now,
          })
          .eq("lesson_id", lessonId)
          .select()
          .single();

        if (updateError) throw updateError;
        lessonProgress = updated;
      } else {
        const { data: created, error: createError } = await supabase
          .from("lesson_progress")
          .insert({
            lesson_id: lessonId,
            stars_earned: starsEarned,
            completed,
            attempts: 1,
            best_score: score,
            completed_at: completed ? now : null,
            updated_at: now,
          })
          .select()
          .single();

        if (createError) throw createError;
        lessonProgress = created;
      }

      // Update player progress
      const { data: allProgress } = await supabase
        .from("lesson_progress")
        .select("*");

      const totalStars = (allProgress || []).reduce(
        (sum: number, p: any) => sum + p.stars_earned,
        0
      );
      const totalCompleted = (allProgress || []).filter(
        (p: any) => p.completed
      ).length;

      const player = await getOrCreatePlayerProgress();

      let newStreak = player.current_streak;
      const lastPlayed = player.last_played_at;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (lastPlayed) {
        const lastDay = new Date(lastPlayed);
        lastDay.setHours(0, 0, 0, 0);
        const diffDays = Math.floor(
          (today.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (diffDays === 0) {
          // same day
        } else if (diffDays === 1) {
          newStreak = player.current_streak + 1;
        } else {
          newStreak = 1;
        }
      } else {
        newStreak = 1;
      }

      const newLongest = Math.max(player.longest_streak, newStreak);

      await supabase
        .from("player_progress")
        .update({
          total_stars: totalStars,
          total_lessons_completed: totalCompleted,
          current_streak: newStreak,
          longest_streak: newLongest,
          last_played_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", player.id);

      // Award badges
      const { data: badges } = await supabase.from("badges").select("*");
      await computeAndAwardBadges(
        totalStars,
        newStreak,
        allProgress || [],
        badges || []
      );

      return res.json({
        lessonId: lessonProgress.lesson_id,
        starsEarned: lessonProgress.stars_earned,
        completed: lessonProgress.completed,
        attempts: lessonProgress.attempts,
        bestScore: lessonProgress.best_score,
        completedAt: lessonProgress.completed_at ?? null,
      });
    } catch (err) {
      console.error("Failed to save lesson progress:", err);
      return res.status(500).json({ error: "Failed to save lesson progress" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
