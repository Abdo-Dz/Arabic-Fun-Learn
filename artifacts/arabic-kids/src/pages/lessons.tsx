import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Lock } from "lucide-react";
import { useGetLessons } from "@workspace/api-client-react";
import { StarRating } from "@/components/StarRating";
import { LessonTypeIcon } from "@/components/LessonTypeIcon";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

const DIFFICULTY_COLOR = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function Lessons() {
  const { data: lessons, isLoading } = useGetLessons();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/" data-testid="link-back-home">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors" aria-label="Back">
            <ArrowLeft size={20} />
          </button>
        </Link>
        <h1 className="text-xl font-extrabold">All Lessons</h1>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-36 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {(lessons ?? []).map((lesson) => (
              <motion.div key={lesson.id} variants={item}>
                <Link href={lesson.locked ? "#" : `/lessons/${lesson.id}`} data-testid={`card-lesson-${lesson.id}`}>
                  <div className={`relative rounded-2xl border-2 bg-card p-5 flex flex-col gap-3 cursor-pointer transition-all ${lesson.locked ? "opacity-50 cursor-not-allowed border-dashed border-muted-foreground/30" : "border-border hover:border-primary/50 hover:shadow-md active:scale-95"}`}>
                    {lesson.locked && (
                      <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-background/50">
                        <Lock size={28} className="text-muted-foreground" />
                      </div>
                    )}

                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0 mr-2">
                        <p className="font-extrabold text-foreground leading-tight">{lesson.title}</p>
                        <p className="text-sm font-arabic text-muted-foreground mt-0.5" dir="rtl">{lesson.titleAr}</p>
                      </div>
                      <span className="text-lg font-black text-primary/40">#{lesson.order}</span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <LessonTypeIcon type={lesson.type as any} showLabel />
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${DIFFICULTY_COLOR[lesson.difficulty as keyof typeof DIFFICULTY_COLOR] ?? ""}`}>
                        {lesson.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <StarRating stars={lesson.starsEarned ?? 0} size="sm" />
                      {lesson.completed ? (
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Completed</span>
                      ) : (
                        <span className="text-xs text-muted-foreground">{lesson.letters.length} letters</span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
