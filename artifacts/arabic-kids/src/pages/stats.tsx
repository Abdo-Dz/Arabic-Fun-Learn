import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Star, Flame, Trophy, BookOpen, Award } from "lucide-react";
import { useGetStats } from "@workspace/api-client-react";
import { StarRating } from "@/components/StarRating";
import { ProgressBar } from "@/components/ProgressBar";
import { BADGE_LABELS, BADGE_DESCRIPTIONS } from "@/lib/stars";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 22 } },
};

const ALL_BADGES = ["first_steps", "star_collector", "on_fire", "alphabet_hero", "quiz_master"];

export default function Stats() {
  const { data: stats, isLoading } = useGetStats();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="px-4 py-3 flex items-center gap-3 border-b border-border">
          <Link href="/"><button className="p-2 rounded-xl hover:bg-muted"><ArrowLeft size={20} /></button></Link>
          <h1 className="text-xl font-extrabold">My Progress</h1>
        </header>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </div>
    );
  }

  const earned = stats?.badges ?? [];
  const earnedSet = new Set(earned);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/" data-testid="link-back-home-stats">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft size={20} />
          </button>
        </Link>
        <h1 className="text-xl font-extrabold">My Progress</h1>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Stats grid */}
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 gap-3">
          {[
            { icon: Star, label: "Total Stars", value: stats?.totalStars ?? 0, color: "text-yellow-500", bg: "bg-yellow-50 border-yellow-200" },
            { icon: Flame, label: "Current Streak", value: `${stats?.currentStreak ?? 0} days`, color: "text-orange-500", bg: "bg-orange-50 border-orange-200" },
            { icon: BookOpen, label: "Lessons Done", value: `${stats?.totalLessonsCompleted ?? 0}/${stats?.totalLessons ?? 10}`, color: "text-teal-600", bg: "bg-teal-50 border-teal-200" },
            { icon: Trophy, label: "Best Streak", value: `${stats?.longestStreak ?? 0} days`, color: "text-purple-500", bg: "bg-purple-50 border-purple-200" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <motion.div key={label} variants={item} className={`rounded-2xl border-2 ${bg} p-4 flex flex-col gap-1`}>
              <Icon size={24} className={color} />
              <div className="text-2xl font-black text-foreground">{value}</div>
              <div className="text-xs text-muted-foreground font-semibold">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl p-5"
        >
          <h2 className="font-extrabold text-foreground mb-3 flex items-center gap-2">
            <BookOpen size={18} className="text-primary" />
            Lesson Progress
          </h2>
          <ProgressBar
            value={stats?.totalLessonsCompleted ?? 0}
            max={stats?.totalLessons ?? 10}
            label={`${stats?.totalLessonsCompleted ?? 0} of ${stats?.totalLessons ?? 10} lessons completed`}
            color="bg-primary"
          />
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-2xl p-5"
        >
          <h2 className="font-extrabold text-foreground mb-4 flex items-center gap-2">
            <Award size={18} className="text-yellow-500" />
            Badges
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {ALL_BADGES.map((key) => {
              const unlocked = earnedSet.has(key);
              return (
                <div
                  key={key}
                  data-testid={`badge-${key}`}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${unlocked ? "bg-yellow-50 border-yellow-200" : "bg-muted/50 border-dashed border-muted-foreground/20 opacity-60"}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${unlocked ? "bg-yellow-400" : "bg-gray-200"}`}>
                    <Trophy size={20} className={unlocked ? "text-white" : "text-gray-400"} />
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold text-sm ${unlocked ? "text-foreground" : "text-muted-foreground"}`}>
                      {BADGE_LABELS[key] ?? key}
                    </p>
                    <p className="text-xs text-muted-foreground">{BADGE_DESCRIPTIONS[key] ?? ""}</p>
                  </div>
                  {unlocked && (
                    <span className="text-xs font-bold text-yellow-700 bg-yellow-200 px-2 py-0.5 rounded-full">Earned</span>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent activity */}
        {(stats?.recentActivity ?? []).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-2xl p-5"
          >
            <h2 className="font-extrabold text-foreground mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {stats!.recentActivity.map((a, i) => (
                <div key={i} className="flex items-center justify-between gap-3 py-2 border-b border-border last:border-0">
                  <div>
                    <p className="font-semibold text-sm text-foreground">{a.lessonTitle}</p>
                    <p className="text-xs text-muted-foreground">{new Date(a.completedAt).toLocaleDateString()}</p>
                  </div>
                  <StarRating stars={a.starsEarned} size="sm" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
