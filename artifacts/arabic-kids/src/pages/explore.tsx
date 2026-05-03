import { useState, useMemo } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import {
  Search, List, Layers, CreditCard, AlignLeft, Mic2, Waves, Link2,
  BookMarked, Hash, Palette, Shapes, Box, PawPrint, ArrowLeftRight,
  MessageCircle, CalendarDays, Zap, Trophy, BookOpen, Heart, UtensilsCrossed,
  Gamepad2, Users, PenLine, SmilePlus, Shirt, Cloud, School,
  Car, Dumbbell, Ear, SpellCheck,
  Home as HomeIcon, Briefcase, Trees, BookCheck, Timer,
} from "lucide-react";

const SECTIONS = [
  {
    heading: "Letters & Reading",
    emoji: "🔤",
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
    tools: [
      { href: "/alphabet", label: "Alphabet", sub: "All 28 Arabic letters", icon: List, gradient: "from-violet-500 to-purple-600" },
      { href: "/letter-forms", label: "Letter Forms", sub: "4 shapes per letter", icon: Layers, gradient: "from-fuchsia-500 to-violet-600" },
      { href: "/flashcards", label: "Flashcards", sub: "Flip & memorise", icon: CreditCard, gradient: "from-orange-400 to-rose-500" },
      { href: "/sentences", label: "Sentences", sub: "Word by word", icon: AlignLeft, gradient: "from-sky-500 to-blue-600" },
    ],
  },
  {
    heading: "Pronunciation & Vowels",
    emoji: "🎙️",
    color: "text-teal-700",
    bg: "bg-teal-50",
    border: "border-teal-200",
    tools: [
      { href: "/harakat", label: "Harakat", sub: "Vowel marks guide", icon: Mic2, gradient: "from-teal-500 to-cyan-600" },
      { href: "/madd", label: "Long Vowels", sub: "ا و ي extended", icon: Waves, gradient: "from-blue-400 to-indigo-500" },
      { href: "/ligatures", label: "Special Rules", sub: "لا + sun & moon", icon: Link2, gradient: "from-violet-400 to-purple-600" },
    ],
  },
  {
    heading: "Vocabulary",
    emoji: "📚",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    tools: [
      { href: "/words", label: "Words", sub: "6 core categories", icon: BookMarked, gradient: "from-emerald-400 to-teal-600" },
      { href: "/numbers", label: "Numbers", sub: "١ to ١٠ in Arabic", icon: Hash, gradient: "from-teal-500 to-cyan-500" },
      { href: "/colors", label: "Colors", sub: "10 vibrant colors", icon: Palette, gradient: "from-pink-400 to-fuchsia-500" },
      { href: "/shapes", label: "2D Shapes", sub: "9 flat shapes", icon: Shapes, gradient: "from-indigo-400 to-violet-500" },
      { href: "/shapes-3d", label: "3D Shapes", sub: "Cube, sphere & more", icon: Box, gradient: "from-violet-500 to-indigo-600" },
      { href: "/animals", label: "Animals", sub: "27 animals, 5 groups", icon: PawPrint, gradient: "from-green-500 to-emerald-600" },
      { href: "/body", label: "Body Parts", sub: "Head to toe", icon: Heart, gradient: "from-red-400 to-rose-500" },
      { href: "/food", label: "Food & Drinks", sub: "Fruits, meals & more", icon: UtensilsCrossed, gradient: "from-orange-400 to-amber-500" },
      { href: "/family", label: "Family", sub: "Family members", icon: Heart, gradient: "from-pink-500 to-rose-600" },
      { href: "/opposites", label: "Opposites", sub: "12 antonym pairs", icon: ArrowLeftRight, gradient: "from-rose-400 to-pink-500" },
    ],
  },
  {
    heading: "Everyday Life",
    emoji: "🌍",
    color: "text-sky-700",
    bg: "bg-sky-50",
    border: "border-sky-200",
    tools: [
      { href: "/emotions", label: "Emotions", sub: "14 feelings in Arabic", icon: SmilePlus, gradient: "from-amber-400 to-orange-500" },
      { href: "/clothes", label: "Clothes", sub: "18 clothing items", icon: Shirt, gradient: "from-blue-500 to-indigo-500" },
      { href: "/weather", label: "Weather", sub: "12 types + seasons", icon: Cloud, gradient: "from-sky-400 to-cyan-500" },
      { href: "/classroom", label: "Classroom", sub: "20 school words", icon: School, gradient: "from-emerald-500 to-teal-500" },
      { href: "/transport", label: "Transport", sub: "16 vehicles (land/air/sea)", icon: Car, gradient: "from-green-500 to-teal-600" },
      { href: "/sports", label: "Sports", sub: "15 sports & activities", icon: Dumbbell, gradient: "from-blue-600 to-indigo-600" },
      { href: "/house", label: "Home & Rooms", sub: "18 household words", icon: HomeIcon, gradient: "from-amber-500 to-orange-500" },
      { href: "/professions", label: "Professions", sub: "16 jobs & careers", icon: Briefcase, gradient: "from-slate-500 to-slate-700" },
      { href: "/nature", label: "Nature", sub: "16 nature words", icon: Trees, gradient: "from-cyan-500 to-teal-500" },
    ],
  },
  {
    heading: "Language & Culture",
    emoji: "🌙",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    tools: [
      { href: "/phrases", label: "Phrases", sub: "Greetings & daily talk", icon: MessageCircle, gradient: "from-amber-400 to-orange-500" },
      { href: "/days", label: "Days & Time", sub: "Days, months, seasons", icon: CalendarDays, gradient: "from-blue-400 to-indigo-500" },
      { href: "/pronouns", label: "Pronouns", sub: "أنا، أنتَ، هو، هي…", icon: Users, gradient: "from-violet-400 to-purple-500" },
      { href: "/verbs", label: "Verbs", sub: "Past & present tense", icon: PenLine, gradient: "from-orange-500 to-red-500" },
    ],
  },
  {
    heading: "Lessons",
    emoji: "🎓",
    color: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
    tools: [
      { href: "/lessons", label: "All Lessons", sub: "Structured lessons", icon: BookOpen, gradient: "from-blue-500 to-indigo-600" },
    ],
  },
  {
    heading: "Games & Practice",
    emoji: "🎮",
    color: "text-yellow-700",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    tools: [
      { href: "/quiz", label: "Quiz", sub: "10-question challenge", icon: Zap, gradient: "from-yellow-400 to-amber-500" },
      { href: "/speed-quiz", label: "Speed Quiz", sub: "Race against the clock!", icon: Timer, gradient: "from-rose-500 to-orange-500" },
      { href: "/memory", label: "Memory Game", sub: "Match Arabic & English", icon: Gamepad2, gradient: "from-purple-400 to-violet-500" },
      { href: "/listen-game", label: "Listening Game", sub: "Hear it, find it!", icon: Ear, gradient: "from-violet-500 to-purple-600" },
      { href: "/spelling-game", label: "Spelling Bee", sub: "Pick the Arabic spelling", icon: SpellCheck, gradient: "from-amber-500 to-orange-600" },
      { href: "/quick-reference", label: "Quick Reference", sub: "Letters, numbers & more", icon: BookCheck, gradient: "from-teal-500 to-cyan-500" },
      { href: "/stats", label: "My Progress", sub: "Stars & streaks", icon: Trophy, gradient: "from-orange-400 to-rose-500" },
    ],
  },
];

const ALL_TOOLS = SECTIONS.flatMap((s) => s.tools.map((t) => ({ ...t, section: s.heading })));

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export default function Explore() {
  const [query, setQuery] = useState("");

  const isSearching = query.trim().length > 0;

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return ALL_TOOLS.filter(
      (t) => t.label.toLowerCase().includes(q) || t.sub.toLowerCase().includes(q) || t.section.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border px-4 py-3">
        <h1 className="text-xl font-extrabold mb-2">Explore</h1>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics…"
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-border bg-card text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4">
        {isSearching ? (
          /* Search results */
          <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
            {filtered.map((t) => {
              const Icon = t.icon;
              return (
                <motion.div key={t.href} variants={item}>
                  <Link href={t.href}>
                    <div className={`bg-gradient-to-br ${t.gradient} rounded-2xl p-3 flex flex-col items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-all`}>
                      <div className="bg-white/20 rounded-xl p-1.5"><Icon size={18} className="text-white" /></div>
                      <p className="font-extrabold text-white text-xs text-center leading-tight">{t.label}</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
            {filtered.length === 0 && (
              <div className="col-span-4 text-center py-12 text-muted-foreground font-semibold">Nothing matches "{query}"</div>
            )}
          </motion.div>
        ) : (
          /* Section browse */
          <div className="space-y-6">
            {SECTIONS.map((section, si) => (
              <motion.div
                key={section.heading}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: si * 0.06 }}
              >
                <div className={`flex items-center gap-2 mb-3 px-1`}>
                  <span className="text-lg">{section.emoji}</span>
                  <h2 className={`text-sm font-extrabold uppercase tracking-wide ${section.color}`}>{section.heading}</h2>
                  <span className="text-xs text-muted-foreground ml-auto">{section.tools.length} topics</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {section.tools.map((t) => {
                    const Icon = t.icon;
                    return (
                      <Link key={t.href} href={t.href}>
                        <div className={`bg-gradient-to-br ${t.gradient} rounded-2xl p-3 flex flex-col items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-all`}>
                          <div className="bg-white/20 rounded-xl p-1.5"><Icon size={18} className="text-white" /></div>
                          <p className="font-extrabold text-white text-xs text-center leading-tight">{t.label}</p>
                          <p className="text-white/70 text-[9px] text-center leading-tight hidden sm:block">{t.sub}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
