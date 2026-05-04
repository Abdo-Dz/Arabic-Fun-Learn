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

  const { lessonId } = req.query;
  const lesson = ARABIC_LESSONS.find((l) => l.id === lessonId);

  if (!lesson) {
    return res.status(404).json({ error: "Lesson not found" });
  }

  try {
    const { data: progress, error } = await supabase
      .from("lesson_progress")
      .select("*")
      .eq("lesson_id", lessonId)
      .single();

    if (error && error.code !== "PGRST116") {
      // PGRST116 = no rows found
      throw error;
    }

    return res.json({
      ...lesson,
      starsEarned: progress?.stars_earned ?? 0,
      completed: progress?.completed ?? false,
    });
  } catch (err) {
    console.error("Failed to fetch lesson:", err);
    return res.json({ ...lesson, starsEarned: 0, completed: false });
  }
}
