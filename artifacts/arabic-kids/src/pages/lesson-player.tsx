import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star } from "lucide-react";
import confetti from "canvas-confetti";
import {
  useGetLesson,
  getGetLessonQueryKey,
  useSaveLessonProgress,
  getGetLessonsQueryKey,
  getGetProgressQueryKey,
  getGetStatsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AlphabetGame } from "@/components/games/AlphabetGame";
import { QuizGame } from "@/components/games/QuizGame";
import { MatchingGame } from "@/components/games/MatchingGame";
import { ListeningGame } from "@/components/games/ListeningGame";
import { TracingGame } from "@/components/games/TracingGame";
import { StarRating } from "@/components/StarRating";
import { calculateStars } from "@/lib/stars";

type Phase = "intro" | "game" | "result";

interface LessonPlayerProps {
  lessonId: string;
}

function fireCelebration() {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 },
    colors: ["#f59e0b", "#0f766e", "#f97316", "#8b5cf6", "#ec4899"],
  });
  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });
  }, 400);
}

const TYPE_LABELS: Record<string, string> = {
  alphabet: "Learn the Letters",
  matching: "Matching Game",
  quiz: "Letter Quiz",
  listening: "Listen and Find",
  tracing: "Trace the Letters",
};

export default function LessonPlayer({ lessonId }: LessonPlayerProps) {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [phase, setPhase] = useState<Phase>("intro");
  const [stars, setStars] = useState(0);
  const saveProgress = useSaveLessonProgress();

  const { data: lesson, isLoading } = useGetLesson(lessonId, {
    query: { enabled: !!lessonId, queryKey: getGetLessonQueryKey(lessonId) },
  });

  const handleGameComplete = async (score: number, total: number) => {
    const earnedStars = calculateStars(score, total);
    setStars(earnedStars);
    setPhase("result");
    fireCelebration();

    try {
      await saveProgress.mutateAsync({
        lessonId,
        data: { starsEarned: earnedStars, score, completed: true },
      });
      queryClient.invalidateQueries({ queryKey: getGetLessonsQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
    } catch {
      // silently handle — progress is still shown locally
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="px-4 py-3 flex items-center gap-3 border-b border-border">
          <Link href="/lessons">
            <button className="p-2 rounded-xl hover:bg-muted"><ArrowLeft size={20} /></button>
          </Link>
        </header>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="font-bold text-muted-foreground">Lesson not found</p>
        <Link href="/lessons"><button className="text-primary font-bold">Go back</button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/lessons" data-testid="link-back-lessons">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft size={20} />
          </button>
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="font-extrabold text-foreground truncate">{lesson.title}</h1>
          <p className="text-xs text-muted-foreground">{TYPE_LABELS[lesson.type] ?? lesson.type}</p>
        </div>
        <StarRating stars={lesson.starsEarned ?? 0} size="sm" />
      </header>

      <div className="flex-1 max-w-lg mx-auto w-full px-4 py-6">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ type: "spring" as const, stiffness: 280, damping: 26 }}
              className="flex flex-col items-center gap-6 py-8"
            >
              {/* Big letter preview */}
              <div className="bg-gradient-to-br from-primary/10 to-teal-50 rounded-3xl border-2 border-primary/20 w-full p-8 flex flex-col items-center gap-3">
                <div className="flex gap-4 flex-wrap justify-center">
                  {lesson.letters.slice(0, 3).map((l) => (
                    <span key={l.name} className="font-arabic text-6xl text-primary" dir="rtl">{l.letter}</span>
                  ))}
                </div>
                <p className="text-lg font-extrabold text-foreground mt-2">{lesson.title}</p>
                <p className="text-sm font-arabic text-muted-foreground" dir="rtl">{lesson.titleAr}</p>
              </div>

              <div className="text-center space-y-1">
                <p className="text-sm text-muted-foreground font-semibold">
                  {lesson.letters.length} letters to learn
                </p>
                <p className="text-sm text-muted-foreground">
                  Earn up to <Star size={14} className="inline fill-yellow-400 text-yellow-400" /> <Star size={14} className="inline fill-yellow-400 text-yellow-400" /> <Star size={14} className="inline fill-yellow-400 text-yellow-400" />
                </p>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setPhase("game")}
                data-testid="btn-start-lesson"
                className="w-full max-w-xs bg-gradient-to-r from-primary to-teal-500 text-white font-extrabold text-xl px-8 py-5 rounded-2xl shadow-lg hover:opacity-90 transition-opacity"
              >
                Play!
              </motion.button>
            </motion.div>
          )}

          {phase === "game" && (
            <motion.div
              key="game"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ type: "spring" as const, stiffness: 280, damping: 26 }}
            >
              {lesson.type === "alphabet" && (
                <AlphabetGame letters={lesson.letters} onComplete={handleGameComplete} />
              )}
              {lesson.type === "quiz" && (
                <QuizGame letters={lesson.letters} onComplete={handleGameComplete} />
              )}
              {lesson.type === "matching" && (
                <MatchingGame letters={lesson.letters} onComplete={handleGameComplete} />
              )}
              {lesson.type === "listening" && (
                <ListeningGame letters={lesson.letters} onComplete={handleGameComplete} />
              )}
              {lesson.type === "tracing" && (
                <TracingGame letters={lesson.letters} onComplete={handleGameComplete} />
              )}
            </motion.div>
          )}

          {phase === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring" as const, stiffness: 280, damping: 26 }}
              className="flex flex-col items-center gap-6 py-8"
            >
              <div className="text-center">
                <p className="text-4xl font-black text-primary mb-2">
                  {stars === 3 ? "Amazing!" : stars === 2 ? "Great job!" : "Keep going!"}
                </p>
                <p className="text-muted-foreground font-semibold">
                  {lesson.title} complete!
                </p>
              </div>

              {/* Stars display */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" as const, stiffness: 260 }}
                className="flex gap-3"
              >
                {Array.from({ length: 3 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ rotate: -20, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.15, type: "spring" as const, stiffness: 300 }}
                  >
                    <Star
                      size={56}
                      className={i < stars ? "fill-yellow-400 text-yellow-400 drop-shadow-md" : "text-gray-200 fill-gray-100"}
                    />
                  </motion.div>
                ))}
              </motion.div>

              <div className="flex flex-col gap-3 w-full max-w-xs">
                <button
                  onClick={() => { setPhase("intro"); }}
                  data-testid="btn-play-again"
                  className="w-full bg-muted text-foreground font-bold px-6 py-4 rounded-2xl hover:bg-muted/80 active:scale-95 transition-all"
                >
                  Play Again
                </button>
                <Link href="/lessons" className="w-full">
                  <button
                    data-testid="btn-back-to-lessons"
                    className="w-full bg-primary text-white font-bold px-6 py-4 rounded-2xl shadow-md hover:bg-primary/90 active:scale-95 transition-all"
                  >
                    More Lessons
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
