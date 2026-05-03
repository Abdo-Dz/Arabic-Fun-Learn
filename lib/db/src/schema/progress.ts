import { pgTable, text, integer, boolean, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const playerProgressTable = pgTable("player_progress", {
  id: serial("id").primaryKey(),
  totalStars: integer("total_stars").notNull().default(0),
  totalLessonsCompleted: integer("total_lessons_completed").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastPlayedAt: timestamp("last_played_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const lessonProgressTable = pgTable("lesson_progress", {
  id: serial("id").primaryKey(),
  lessonId: text("lesson_id").notNull(),
  starsEarned: integer("stars_earned").notNull().default(0),
  completed: boolean("completed").notNull().default(false),
  attempts: integer("attempts").notNull().default(0),
  bestScore: integer("best_score").notNull().default(0),
  completedAt: timestamp("completed_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const badgesTable = pgTable("badges", {
  id: serial("id").primaryKey(),
  badgeKey: text("badge_key").notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
});

export const insertPlayerProgressSchema = createInsertSchema(playerProgressTable).omit({ id: true });
export const insertLessonProgressSchema = createInsertSchema(lessonProgressTable).omit({ id: true });
export const insertBadgeSchema = createInsertSchema(badgesTable).omit({ id: true });

export type PlayerProgress = typeof playerProgressTable.$inferSelect;
export type LessonProgress = typeof lessonProgressTable.$inferSelect;
export type Badge = typeof badgesTable.$inferSelect;
export type InsertPlayerProgress = z.infer<typeof insertPlayerProgressSchema>;
export type InsertLessonProgress = z.infer<typeof insertLessonProgressSchema>;
