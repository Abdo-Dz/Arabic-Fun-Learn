import { Link } from "wouter";
import { motion } from "framer-motion";
import { Star, Flame, BookOpen, Trophy, CreditCard, List } from "lucide-react";
import { useGetProgress, useGetLessons } from "@workspace/api-client-react";
import { StarRating } from "@/components/StarRating";
import { ProgressBar } from "@/components/ProgressBar";
import { LessonTypeIcon } from "@/components/LessonTypeIcon";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function Home() {
  const { data: progress, isLoading: progressLoading } = useGetProgress();
  const { data: lessons, isLoading: lessonsLoading } = useGetLessons();

  const totalLessons = lessons?.length ?? 10;
  const completedLessons = lessons?.filter((l) => l.completed).length ?? 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-arabic font-bold text-primary">عربي</span>
          <span className="text-xl font-extrabold text-foreground tracking-tight">للأطفال</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/stats" data-testid="link-stats">
            <button className="flex items-center gap-1.5 bg-yellow-50 border border-yellow-200 rounded-full px-3 py-1.5 text-sm font-bold text-yellow-700 hover:bg-yellow-100 transition-colors">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              {progressLoading ? "..." : (progress?.totalStars ?? 0)}
            </button>
          </Link>
          <Link href="/stats" data-testid="link-streak">
            <button className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 rounded-full px-3 py-1.5 text-sm font-bold text-orange-700 hover:bg-orange-100 transition-colors">
              <Flame size={16} className="fill-orange-500 text-orange-500" />
              {progressLoading ? "..." : (progress?.currentStreak ?? 0)}
            </button>
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 pb-10">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-6 mb-6 bg-gradient-to-br from-primary/90 to-teal-600 rounded-3xl p-6 text-white shadow-lg"
        >
          <p className="text-sm font-semibold opacity-80 mb-1">Welcome back!</p>
          <h1 className="text-3xl font-extrabold mb-3">Learn Arabic Today</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-black">{progress?.totalStars ?? 0}</div>
              <div className="text-xs opacity-80">Stars</div>
            </div>
            <div className="w-px h-10 bg-white/30" />
            <div className="text-center">
              <div className="text-2xl font-black">{completedLessons}</div>
              <div className="text-xs opacity-80">Done</div>
            </div>
            <div className="w-px h-10 bg-white/30" />
            <div className="text-center">
              <div className="text-2xl font-black">{progress?.currentStreak ?? 0}</div>
              <div className="text-xs opacity-80">Streak</div>
            </div>
          </div>
          <ProgressBar
            value={completedLessons}
            max={totalLessons}
            label={`${completedLessons} of ${totalLessons} lessons complete`}
            color="bg-white/80"
          />
        </motion.div>

        {/* Quick-access tools */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link href="/alphabet" data-testid="link-alphabet-ref">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              whileTap={{ scale: 0.97 }}
              className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-4 flex items-center gap-3 cursor-pointer shadow-sm"
            >
              <div className="bg-white/20 rounded-xl p-2">
                <List size={22} className="text-white" />
              </div>
              <div>
                <p className="font-extrabold text-white text-sm">Alphabet</p>
                <p className="text-xs text-white/80">All 28 letters</p>
              </div>
            </motion.div>
          </Link>
          <Link href="/flashcards" data-testid="link-flashcards">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              whileTap={{ scale: 0.97 }}
              className="bg-gradient-to-br from-orange-400 to-rose-500 rounded-2xl p-4 flex items-center gap-3 cursor-pointer shadow-sm"
            >
              <div className="bg-white/20 rounded-xl p-2">
                <CreditCard size={22} className="text-white" />
              </div>
              <div>
                <p className="font-extrabold text-white text-sm">Flashcards</p>
                <p className="text-xs text-white/80">Flip & study</p>
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Lessons section */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-foreground">Lessons</h2>
          <Link href="/lessons" data-testid="link-all-lessons">
            <span className="text-sm text-primary font-bold">See all</span>
          </Link>
        </div>

        {lessonsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {(lessons ?? []).slice(0, 6).map((lesson) => (
              <motion.div key={lesson.id} variants={item}>
                <Link href={`/lessons/${lesson.id}`} data-testid={`card-lesson-${lesson.id}`}>
                  <div className={`rounded-2xl border-2 bg-card p-4 flex flex-col gap-2 cursor-pointer transition-all active:scale-95 hover:shadow-md ${lesson.locked ? "opacity-50 pointer-events-none border-dashed" : "border-border hover:border-primary/40"}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-extrabold text-foreground leading-tight">{lesson.title}</p>
                        <p className="text-sm font-arabic text-muted-foreground mt-0.5" dir="rtl">{lesson.titleAr}</p>
                      </div>
                      <LessonTypeIcon type={lesson.type as any} showLabel />
                    </div>
                    <div className="flex items-center justify-between">
                      <StarRating stars={lesson.starsEarned ?? 0} size="sm" />
                      {lesson.completed && (
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Done</span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Bottom navigation grid */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <Link href="/lessons" data-testid="link-all-lessons-2">
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:bg-primary/20 transition-colors">
              <BookOpen size={24} className="text-primary" />
              <div>
                <p className="font-bold text-foreground text-sm">All Lessons</p>
                <p className="text-xs text-muted-foreground">{totalLessons} total</p>
              </div>
            </div>
          </Link>
          <Link href="/stats" data-testid="link-my-progress">
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:bg-yellow-100 transition-colors">
              <Trophy size={24} className="text-yellow-600" />
              <div>
                <p className="font-bold text-foreground text-sm">My Progress</p>
                <p className="text-xs text-muted-foreground">{progress?.badges.length ?? 0} badges</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
