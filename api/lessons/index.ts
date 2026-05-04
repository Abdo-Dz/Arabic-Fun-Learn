import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { ARABIC_LESSONS } from "../_shared/lessons-data";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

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
    const { data: allProgress, error } = await supabase
      .from("lesson_progress")
      .select("*");

    if (error) throw error;

    const progressMap = new Map(
      (allProgress || []).map((p: any) => [p.lesson_id, p])
    );

    const lessons = ARABIC_LESSONS.map((lesson) => {
      const progress = progressMap.get(lesson.id) as any;
      return {
        ...lesson,
        starsEarned: progress?.stars_earned ?? 0,
        completed: progress?.completed ?? false,
      };
    });

    return res.json(lessons);
  } catch (err) {
    console.error("Failed to fetch lessons:", err);
    return res.status(500).json({ error: "Failed to fetch lessons" });
  }
}
