import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Star, Flame, BookOpen, Trophy, CreditCard, List, Hash,
  Palette, MessageCircle, BookMarked, CalendarDays, Shapes,
  ArrowLeftRight, AlignLeft, Layers, Zap, Mic2, Waves, Link2,
  Box, PawPrint, Heart, UtensilsCrossed, Users, PenLine,
} from "lucide-react";
import { useGetProgress, useGetLessons } from "@workspace/api-client-react";
import { StarRating } from "@/components/StarRating";
import { ProgressBar } from "@/components/ProgressBar";
import { LessonTypeIcon } from "@/components/LessonTypeIcon";

const TOOL_SECTIONS = [
  {
    heading: "Letters & Reading",
    color: "text-violet-600",
    tools: [
      { href: "/alphabet", label: "Alphabet", sub: "All 28 letters", icon: List, gradient: "from-violet-500 to-purple-600" },
      { href: "/letter-forms", label: "Letter Forms", sub: "4 shapes each", icon: Layers, gradient: "from-fuchsia-500 to-violet-600" },
      { href: "/flashcards", label: "Flashcards", sub: "Flip & study", icon: CreditCard, gradient: "from-orange-400 to-rose-500" },
      { href: "/sentences", label: "Sentences", sub: "Word by word", icon: AlignLeft, gradient: "from-sky-500 to-blue-600" },
    ],
  },
  {
    heading: "Pronunciation & Vowels",
    color: "text-teal-600",
    tools: [
      { href: "/harakat", label: "Harakat", sub: "Vowel marks", icon: Mic2, gradient: "from-teal-500 to-cyan-600" },
      { href: "/madd", label: "Long Vowels", sub: "ا و ي stretch", icon: Waves, gradient: "from-blue-400 to-indigo-500" },
      { href: "/ligatures", label: "Special Rules", sub: "لا + ☀️🌙", icon: Link2, gradient: "from-violet-400 to-purple-600" },
    ],
  },
  {
    heading: "Vocabulary",
    color: "text-emerald-600",
    tools: [
      { href: "/words", label: "Words", sub: "6 categories", icon: BookMarked, gradient: "from-emerald-400 to-teal-600" },
      { href: "/numbers", label: "Numbers", sub: "١ to ١٠", icon: Hash, gradient: "from-teal-500 to-cyan-500" },
      { href: "/colors", label: "Colors", sub: "10 colors", icon: Palette, gradient: "from-pink-400 to-fuchsia-500" },
      { href: "/shapes", label: "2D Shapes", sub: "9 shapes", icon: Shapes, gradient: "from-indigo-400 to-violet-500" },
      { href: "/shapes-3d", label: "3D Shapes", sub: "Cube, sphere…", icon: Box, gradient: "from-violet-500 to-indigo-600" },
      { href: "/animals", label: "Animals", sub: "27 animals", icon: PawPrint, gradient: "from-green-500 to-emerald-600" },
      { href: "/body", label: "Body Parts", sub: "Head to toe", icon: Heart, gradient: "from-red-400 to-rose-500" },
      { href: "/food", label: "Food & Drinks", sub: "Fruits, meals…", icon: UtensilsCrossed, gradient: "from-orange-400 to-amber-500" },
      { href: "/family", label: "Family", sub: "Family members", icon: Users, gradient: "from-pink-500 to-rose-600" },
      { href: "/opposites", label: "Opposites", sub: "12 word pairs", icon: ArrowLeftRight, gradient: "from-rose-400 to-pink-500" },
    ],
  },
  {
    heading: "Language & Culture",
    color: "text-amber-600",
    tools: [
      { href: "/phrases", label: "Phrases", sub: "Greetings & more", icon: MessageCircle, gradient: "from-amber-400 to-orange-500" },
      { href: "/days", label: "Days & Time", sub: "Days & months", icon: CalendarDays, gradient: "from-blue-400 to-indigo-500" },
      { href: "/pronouns", label: "Pronouns", sub: "أنا، أنتَ، هو…", icon: Users, gradient: "from-violet-400 to-purple-500" },
      { href: "/verbs", label: "Verbs", sub: "Past & present", icon: PenLine, gradient: "from-orange-500 to-red-500" },
    ],
  },
  {
    heading: "Practice & Games",
    color: "text-yellow-600",
    tools: [
      { href: "/quiz", label: "Quiz", sub: "10-question test", icon: Zap, gradient: "from-yellow-400 to-amber-500" },
      { href: "/memory", label: "Memory Game", sub: "Match pairs", icon: Layers, gradient: "from-purple-400 to-violet-500" },
      { href: "/stats", label: "My Progress", sub: "Stars & badges", icon: Trophy, gradient: "from-orange-400 to-rose-500" },
    ],
  },
];

export default function Home() {
  const { data: progress, isLoading: progressLoading } = useGetProgress();
  const { data: lessons, isLoading: lessonsLoading } = useGetLessons();

  const totalLessons = lessons?.length ?? 16;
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
          <Link href="/stats">
            <button className="flex items-center gap-1.5 bg-yellow-50 border border-yellow-200 rounded-full px-3 py-1.5 text-sm font-bold text-yellow-700 hover:bg-yellow-100 transition-colors">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              {progressLoading ? "…" : (progress?.totalStars ?? 0)}
            </button>
          </Link>
          <Link href="/stats">
            <button className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 rounded-full px-3 py-1.5 text-sm font-bold text-orange-700 hover:bg-orange-100 transition-colors">
              <Flame size={16} className="fill-orange-500 text-orange-500" />
              {progressLoading ? "…" : (progress?.currentStreak ?? 0)}
            </button>
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 pb-6">
        {/* Hero */}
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

        {/* Quick start: Quiz banner */}
        <Link href="/quiz">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            whileTap={{ scale: 0.97 }}
            className="mb-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-4 flex items-center gap-4 cursor-pointer shadow-sm"
          >
            <div className="bg-white/20 rounded-2xl p-3">
              <Zap size={26} className="text-white fill-white" />
            </div>
            <div className="flex-1">
              <p className="font-black text-white text-lg leading-tight">Ready to test yourself?</p>
              <p className="text-white/80 text-sm">Take a 10-question quiz on letters & vocabulary</p>
            </div>
            <span className="text-white text-xl">→</span>
          </motion.div>
        </Link>

        {/* Tool sections */}
        {TOOL_SECTIONS.map((section, si) => (
          <div key={section.heading} className="mb-6">
            <h2 className={`text-sm font-extrabold uppercase tracking-wide mb-3 ${section.color}`}>
              {section.heading}
            </h2>
            <div className="grid grid-cols-4 gap-2.5">
              {section.tools.map((t, i) => {
                const Icon = t.icon;
                return (
                  <Link key={t.href} href={t.href}>
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (si * 5 + i) * 0.03 }}
                      whileTap={{ scale: 0.93 }}
                      className={`bg-gradient-to-br ${t.gradient} rounded-2xl p-2.5 flex flex-col items-center gap-1.5 cursor-pointer shadow-sm`}
                    >
                      <div className="bg-white/20 rounded-xl p-1.5">
                        <Icon size={18} className="text-white" />
                      </div>
                      <p className="font-extrabold text-white text-xs text-center leading-tight">{t.label}</p>
                      <p className="text-white/70 text-[10px] text-center leading-tight hidden sm:block">{t.sub}</p>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Lessons section */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-blue-600">Lessons</h2>
          <Link href="/lessons">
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
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {(lessons ?? []).slice(0, 6).map((lesson) => (
              <motion.div
                key={lesson.id}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } }}
              >
                <Link href={`/lessons/${lesson.id}`}>
                  <div
                    className={`rounded-2xl border-2 bg-card p-4 flex flex-col gap-2 cursor-pointer transition-all active:scale-95 hover:shadow-md ${
                      lesson.locked ? "opacity-50 pointer-events-none border-dashed" : "border-border hover:border-primary/40"
                    }`}
                  >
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
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Done ✓</span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        <Link href="/lessons">
          <div className="mt-4 bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:bg-primary/20 transition-colors">
            <BookOpen size={22} className="text-primary" />
            <div>
              <p className="font-bold text-foreground text-sm">View All {totalLessons} Lessons</p>
              <p className="text-xs text-muted-foreground">Alphabet + matching, quiz, listening & tracing games</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
