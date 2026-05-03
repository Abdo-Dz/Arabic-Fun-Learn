import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, ArrowLeftRight } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const OPPOSITES = [
  {
    wordA: { arabic: "كَبِير", english: "Big", emoji: "🐘" },
    wordB: { arabic: "صَغِير", english: "Small", emoji: "🐭" },
    color: "from-blue-400 to-blue-500",
  },
  {
    wordA: { arabic: "طَوِيل", english: "Tall", emoji: "🦒" },
    wordB: { arabic: "قَصِير", english: "Short", emoji: "🐇" },
    color: "from-green-400 to-emerald-500",
  },
  {
    wordA: { arabic: "حَارّ", english: "Hot", emoji: "🔥" },
    wordB: { arabic: "بَارِد", english: "Cold", emoji: "❄️" },
    color: "from-rose-400 to-red-500",
  },
  {
    wordA: { arabic: "سَرِيع", english: "Fast", emoji: "🐆" },
    wordB: { arabic: "بَطِيء", english: "Slow", emoji: "🐢" },
    color: "from-purple-400 to-violet-500",
  },
  {
    wordA: { arabic: "سَعِيد", english: "Happy", emoji: "😄" },
    wordB: { arabic: "حَزِين", english: "Sad", emoji: "😢" },
    color: "from-yellow-400 to-amber-500",
  },
  {
    wordA: { arabic: "جَدِيد", english: "New", emoji: "✨" },
    wordB: { arabic: "قَدِيم", english: "Old", emoji: "🏛️" },
    color: "from-teal-400 to-cyan-500",
  },
  {
    wordA: { arabic: "نَظِيف", english: "Clean", emoji: "🧼" },
    wordB: { arabic: "وَسِخ", english: "Dirty", emoji: "💧" },
    color: "from-pink-400 to-fuchsia-500",
  },
  {
    wordA: { arabic: "قَوِيّ", english: "Strong", emoji: "💪" },
    wordB: { arabic: "ضَعِيف", english: "Weak", emoji: "🪶" },
    color: "from-orange-400 to-amber-500",
  },
  {
    wordA: { arabic: "فَرِح", english: "Joyful", emoji: "🎉" },
    wordB: { arabic: "غَاضِب", english: "Angry", emoji: "😠" },
    color: "from-indigo-400 to-blue-500",
  },
  {
    wordA: { arabic: "مَفْتُوح", english: "Open", emoji: "🚪" },
    wordB: { arabic: "مُغْلَق", english: "Closed", emoji: "🔒" },
    color: "from-lime-400 to-green-500",
  },
  {
    wordA: { arabic: "فَوْق", english: "Above", emoji: "⬆️" },
    wordB: { arabic: "تَحْت", english: "Below", emoji: "⬇️" },
    color: "from-cyan-400 to-sky-500",
  },
  {
    wordA: { arabic: "نَهَار", english: "Day", emoji: "☀️" },
    wordB: { arabic: "لَيْل", english: "Night", emoji: "🌙" },
    color: "from-amber-400 to-orange-500",
  },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 22 } },
};

export default function Opposites() {
  const [speaking, setSpeaking] = useState<string | null>(null);

  const handleSpeak = (arabic: string) => {
    setSpeaking(arabic);
    speakArabic(arabic);
    setTimeout(() => setSpeaking(null), 1600);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Opposites</h1>
          <p className="text-xs text-muted-foreground">المتضادات • Tap words to hear them</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5">
        <p className="text-center text-sm text-muted-foreground font-semibold mb-5">Each pair shows two opposite words — tap either word to hear it!</p>

        <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
          {OPPOSITES.map((pair, idx) => (
            <motion.div key={idx} variants={item} className="flex items-stretch gap-2">
              {/* Word A */}
              <button
                onClick={() => handleSpeak(pair.wordA.arabic)}
                className={`flex-1 bg-gradient-to-br ${pair.color} rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-all ${speaking === pair.wordA.arabic ? "ring-4 ring-white/40" : ""}`}
              >
                <span className="text-3xl">{pair.wordA.emoji}</span>
                <p className="font-arabic text-2xl font-black text-white" dir="rtl">{pair.wordA.arabic}</p>
                <p className="text-white/80 text-xs font-bold">{pair.wordA.english}</p>
                {speaking === pair.wordA.arabic && <Volume2 size={14} className="text-white animate-pulse" />}
              </button>

              {/* Middle arrow */}
              <div className="flex items-center justify-center w-10 shrink-0">
                <div className="bg-muted rounded-xl p-2">
                  <ArrowLeftRight size={14} className="text-muted-foreground" />
                </div>
              </div>

              {/* Word B */}
              <button
                onClick={() => handleSpeak(pair.wordB.arabic)}
                className={`flex-1 bg-gradient-to-br ${pair.color} rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-all opacity-80 ${speaking === pair.wordB.arabic ? "ring-4 ring-white/40 opacity-100" : ""}`}
              >
                <span className="text-3xl">{pair.wordB.emoji}</span>
                <p className="font-arabic text-2xl font-black text-white" dir="rtl">{pair.wordB.arabic}</p>
                <p className="text-white/80 text-xs font-bold">{pair.wordB.english}</p>
                {speaking === pair.wordB.arabic && <Volume2 size={14} className="text-white animate-pulse" />}
              </button>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 bg-purple-50 border border-purple-200 rounded-2xl p-4 text-center">
          <p className="text-sm font-bold text-purple-800 mb-1">Game idea</p>
          <p className="text-xs text-purple-700">Say a word and ask your child to shout the opposite in Arabic! e.g., you say "كَبِير" (big) and they say "صَغِير" (small).</p>
        </div>
      </div>
    </div>
  );
}
