import { Router } from "express";
import { db } from "@workspace/db";
import {
  lessonProgressTable,
  playerProgressTable,
  badgesTable,
} from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { SaveLessonProgressBody } from "@workspace/api-zod";

const router = Router();

const BADGE_DEFINITIONS = [
  { key: "first_steps", label: "First Steps" },
  { key: "star_collector", label: "Star Collector" },
  { key: "on_fire", label: "On Fire" },
  { key: "alphabet_hero", label: "Alphabet Hero" },
  { key: "quiz_master", label: "Quiz Master" },
];

async function getOrCreatePlayerProgress() {
  const [existing] = await db.select().from(playerProgressTable).limit(1);
  if (existing) return existing;

  const [created] = await db
    .insert(playerProgressTable)
    .values({ totalStars: 0, totalLessonsCompleted: 0, currentStreak: 0, longestStreak: 0 })
    .returning();
  return created;
}

async function computeAndAwardBadges(
  totalStars: number,
  streak: number,
  allLessonProgress: Array<typeof lessonProgressTable.$inferSelect>,
  existingBadges: Array<typeof badgesTable.$inferSelect>
) {
  const existingKeys = new Set(existingBadges.map((b) => b.badgeKey));
  const newBadges: string[] = [];

  const completedCount = allLessonProgress.filter((p) => p.completed).length;
  const alphabetCompleted = allLessonProgress.filter(
    (p) =>
      p.completed &&
      ["alef-ba-ta", "tha-jeem-ha", "kha-dal-dhal", "ra-zay-seen", "shin-sad-dad"].includes(
        p.lessonId
      )
  ).length;
  const quizStars = allLessonProgress.filter(
    (p) =>
      p.completed &&
      p.starsEarned === 3 &&
      ["quiz-1"].includes(p.lessonId)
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
    await db
      .insert(badgesTable)
      .values(newBadges.map((key) => ({ badgeKey: key })));
  }
}

router.get("/progress", async (req, res) => {
  try {
    const player = await getOrCreatePlayerProgress();
    const badges = await db.select().from(badgesTable);

    res.json({
      totalStars: player.totalStars,
      totalLessonsCompleted: player.totalLessonsCompleted,
      currentStreak: player.currentStreak,
      badges: badges.map((b) => b.badgeKey),
      lastPlayedAt: player.lastPlayedAt?.toISOString() ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch progress");
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});

router.get("/progress/lesson/:lessonId", async (req, res) => {
  const { lessonId } = req.params;
  try {
    const [progress] = await db
      .select()
      .from(lessonProgressTable)
      .where(eq(lessonProgressTable.lessonId, lessonId))
      .limit(1);

    if (!progress) {
      res.json({
        lessonId,
        starsEarned: 0,
        completed: false,
        attempts: 0,
        bestScore: 0,
        completedAt: null,
      });
      return;
    }

    res.json({
      lessonId: progress.lessonId,
      starsEarned: progress.starsEarned,
      completed: progress.completed,
      attempts: progress.attempts,
      bestScore: progress.bestScore,
      completedAt: progress.completedAt?.toISOString() ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch lesson progress");
    res.status(500).json({ error: "Failed to fetch lesson progress" });
  }
});

router.post("/progress/lesson/:lessonId", async (req, res) => {
  const { lessonId } = req.params;

  const parseResult = SaveLessonProgressBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { starsEarned, score, completed } = parseResult.data;

  try {
    const [existing] = await db
      .select()
      .from(lessonProgressTable)
      .where(eq(lessonProgressTable.lessonId, lessonId))
      .limit(1);

    let lessonProgress;
    const now = new Date();

    if (existing) {
      const newBestScore = Math.max(existing.bestScore, score);
      const newStars = Math.max(existing.starsEarned, starsEarned);
      const wasCompleted = existing.completed;

      const [updated] = await db
        .update(lessonProgressTable)
        .set({
          starsEarned: newStars,
          completed: completed || existing.completed,
          attempts: existing.attempts + 1,
          bestScore: newBestScore,
          completedAt: completed && !wasCompleted ? now : existing.completedAt,
          updatedAt: now,
        })
        .where(eq(lessonProgressTable.lessonId, lessonId))
        .returning();
      lessonProgress = updated;
    } else {
      const [created] = await db
        .insert(lessonProgressTable)
        .values({
          lessonId,
          starsEarned,
          completed,
          attempts: 1,
          bestScore: score,
          completedAt: completed ? now : null,
          updatedAt: now,
        })
        .returning();
      lessonProgress = created;
    }

    const allProgress = await db.select().from(lessonProgressTable);
    const totalStars = allProgress.reduce((sum, p) => sum + p.starsEarned, 0);
    const totalCompleted = allProgress.filter((p) => p.completed).length;

    const player = await getOrCreatePlayerProgress();

    let newStreak = player.currentStreak;
    const lastPlayed = player.lastPlayedAt;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (lastPlayed) {
      const lastDay = new Date(lastPlayed);
      lastDay.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 0) {
        // same day
      } else if (diffDays === 1) {
        newStreak = player.currentStreak + 1;
      } else {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }

    const newLongest = Math.max(player.longestStreak, newStreak);

    await db
      .update(playerProgressTable)
      .set({
        totalStars,
        totalLessonsCompleted: totalCompleted,
        currentStreak: newStreak,
        longestStreak: newLongest,
        lastPlayedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(playerProgressTable.id, player.id));

    const badges = await db.select().from(badgesTable);
    await computeAndAwardBadges(totalStars, newStreak, allProgress, badges);

    res.json({
      lessonId: lessonProgress.lessonId,
      starsEarned: lessonProgress.starsEarned,
      completed: lessonProgress.completed,
      attempts: lessonProgress.attempts,
      bestScore: lessonProgress.bestScore,
      completedAt: lessonProgress.completedAt?.toISOString() ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to save lesson progress");
    res.status(500).json({ error: "Failed to save lesson progress" });
  }
});

router.get("/progress/stats", async (req, res) => {
  try {
    const player = await getOrCreatePlayerProgress();
    const badges = await db.select().from(badgesTable);
    const allLessonProgress = await db
      .select()
      .from(lessonProgressTable)
      .orderBy(desc(lessonProgressTable.completedAt))
      .limit(20);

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

    const recentActivity = allLessonProgress
      .filter((p) => p.completed && p.completedAt)
      .slice(0, 5)
      .map((p) => ({
        lessonId: p.lessonId,
        lessonTitle: LESSON_TITLES[p.lessonId] ?? p.lessonId,
        starsEarned: p.starsEarned,
        completedAt: p.completedAt!.toISOString(),
      }));

    res.json({
      totalStars: player.totalStars,
      currentStreak: player.currentStreak,
      longestStreak: player.longestStreak,
      totalLessonsCompleted: player.totalLessonsCompleted,
      totalLessons: 10,
      badges: badges.map((b) => b.badgeKey),
      recentActivity,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch stats");
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

export default router;
