import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const LAAM_ALEF = [
  { combined: "لا", letterA: "ل", letterB: "ا", nameA: "Lam", nameB: "Alef", note: "Plain Alef", example: "لَا (no / not)", romanized: "laa" },
  { combined: "لأ", letterA: "ل", letterB: "أ", nameA: "Lam", nameB: "Alef + Hamza above", note: "Hamza above", example: "لأنَّ (because)", romanized: "li-anna" },
  { combined: "لإ", letterA: "ل", letterB: "إ", nameA: "Lam", nameB: "Alef + Hamza below", note: "Hamza below", example: "لإِسْلَام (for Islam)", romanized: "lil-islaam" },
  { combined: "لآ", letterA: "ل", letterB: "آ", nameA: "Lam", nameB: "Alef + Madda", note: "Madda above", example: "لآن (for now)", romanized: "li-aan" },
];

const SUN_MOON = {
  description: 'When the Arabic definite article "ال" (the) comes before a word, the pronunciation of the ل changes depending on the first letter of the word.',
  sun: {
    name: "Sun Letters",
    nameAr: "الحُرُوف الشَّمْسِيَّة",
    rule: 'The ل is NOT pronounced — the next letter is doubled instead.',
    emoji: "☀️",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    letters: ["ت", "ث", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ل", "ن"],
    example: { arabic: "الشَّمْس", romanized: "ash-shams (not al-shams)", meaning: "The Sun" },
    example2: { arabic: "النُّور", romanized: "an-noor (not al-noor)", meaning: "The Light" },
  },
  moon: {
    name: "Moon Letters",
    nameAr: "الحُرُوف الْقَمَرِيَّة",
    rule: "The ل IS pronounced clearly.",
    emoji: "🌙",
    color: "from-blue-400 to-indigo-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    letters: ["ا", "ب", "ج", "ح", "خ", "ع", "غ", "ف", "ق", "ك", "م", "ه", "و", "ي"],
    example: { arabic: "الْقَمَر", romanized: "al-qamar", meaning: "The Moon" },
    example2: { arabic: "الْكِتَاب", romanized: "al-kitaab", meaning: "The Book" },
  },
};

const PRACTICE_WORDS = [
  { arabic: "الشَّمْس", romanized: "ash-shams", meaning: "The Sun", type: "sun" },
  { arabic: "الْقَمَر", romanized: "al-qamar", meaning: "The Moon", type: "moon" },
  { arabic: "النُّور", romanized: "an-noor", meaning: "The Light", type: "sun" },
  { arabic: "الْكِتَاب", romanized: "al-kitaab", meaning: "The Book", type: "moon" },
  { arabic: "الرِّيح", romanized: "ar-reeh", meaning: "The Wind", type: "sun" },
  { arabic: "الْبَيْت", romanized: "al-bayt", meaning: "The House", type: "moon" },
  { arabic: "الدَّرْس", romanized: "ad-dars", meaning: "The Lesson", type: "sun" },
  { arabic: "الْوَلَد", romanized: "al-walad", meaning: "The Boy", type: "moon" },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function Ligatures() {
  const [tab, setTab] = useState<"lam-alef" | "sun-moon" | "practice">("lam-alef");
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [practiceWords] = useState(() => shuffle(PRACTICE_WORDS));
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [practiceAnswer, setPracticeAnswer] = useState<"sun" | "moon" | null>(null);
  const [practiceScore, setPracticeScore] = useState({ correct: 0, total: 0 });

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 1800);
  };

  const currentWord = practiceWords[practiceIndex % practiceWords.length];
  const isPracticeCorrect = practiceAnswer === currentWord?.type;

  const handlePracticeNext = () => {
    setPracticeIndex((i) => i + 1);
    setPracticeAnswer(null);
  };

  const handlePracticeAnswer = (type: "sun" | "moon") => {
    if (practiceAnswer !== null) return;
    setPracticeAnswer(type);
    setPracticeScore((s) => ({
      correct: s.correct + (type === currentWord.type ? 1 : 0),
      total: s.total + 1,
    }));
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Special Letters & Rules</h1>
          <p className="text-xs text-muted-foreground">حُرُوف خَاصَّة • Ligatures and sun/moon letters</p>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 px-4 py-3 border-b border-border">
        {[
          { id: "lam-alef", label: "لا Lam-Alef" },
          { id: "sun-moon", label: "☀️🌙 Sun & Moon" },
          { id: "practice", label: "✏️ Practice" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={`flex-1 py-2 rounded-2xl text-xs font-bold transition-all ${tab === t.id ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5">
        {tab === "lam-alef" && (
          <div className="space-y-4">
            <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4">
              <p className="font-bold text-sm text-violet-900 mb-1">The Lam-Alef Ligature</p>
              <p className="text-xs text-violet-800 leading-relaxed">When لـ (Lam) is followed by any form of ا (Alef), they must join into a single combined shape. This is the only mandatory ligature in Standard Arabic. There are 4 variations depending on which Alef is used.</p>
            </div>

            <div className="space-y-3">
              {LAAM_ALEF.map((la, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, type: "spring" as const, stiffness: 280, damping: 22 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden"
                >
                  <div className="flex items-center gap-4 p-4">
                    {/* Individual letters */}
                    <div className="flex items-center gap-1 font-arabic text-3xl text-muted-foreground" dir="rtl">
                      <span>{la.letterA}</span>
                      <span className="text-sm text-muted-foreground/50">+</span>
                      <span>{la.letterB}</span>
                    </div>

                    <div className="text-muted-foreground/40 text-lg">→</div>

                    {/* Combined form */}
                    <button
                      onClick={() => handleSpeak(la.combined, la.combined)}
                      className="flex flex-col items-center"
                    >
                      <span className="font-arabic text-5xl font-black text-violet-700" dir="rtl">{la.combined}</span>
                      <span className="text-[10px] text-muted-foreground mt-0.5">{speaking === la.combined ? "🔊" : "tap"}</span>
                    </button>

                    <div className="flex-1">
                      <p className="text-sm font-bold text-foreground">{la.note}</p>
                      <p className="text-xs text-muted-foreground">{la.nameA} + {la.nameB}</p>
                      <p className="font-arabic text-sm text-muted-foreground mt-1" dir="rtl">{la.example}</p>
                      <p className="text-xs italic text-muted-foreground">{la.romanized}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="text-sm font-bold text-amber-800 mb-1">Why does this matter?</p>
              <p className="text-xs text-amber-700">If you write لا as two separate letters without joining them, it's considered incorrect in formal Arabic writing. The combined shape لا is one of the first special rules to learn!</p>
            </div>
          </div>
        )}

        {tab === "sun-moon" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-amber-50 to-blue-50 border border-border rounded-2xl p-4">
              <p className="font-bold text-sm mb-1">Sun & Moon Letters</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{SUN_MOON.description}</p>
            </div>

            {[SUN_MOON.sun, SUN_MOON.moon].map((group) => (
              <div key={group.name} className={`${group.bg} border-2 ${group.border} rounded-3xl p-5 space-y-4`}>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{group.emoji}</span>
                  <div>
                    <p className={`text-xl font-extrabold ${group.text}`}>{group.name}</p>
                    <p className={`font-arabic text-sm ${group.text}`} dir="rtl">{group.nameAr}</p>
                  </div>
                </div>

                <div className={`bg-white/70 rounded-2xl px-4 py-3 text-sm font-semibold ${group.text}`}>
                  📖 Rule: {group.rule}
                </div>

                {/* Letters */}
                <div className="flex flex-wrap gap-2" dir="rtl">
                  {group.letters.map((l) => (
                    <div key={l} className={`bg-gradient-to-br ${group.color} text-white font-arabic text-xl font-bold w-10 h-10 flex items-center justify-center rounded-xl`}>
                      {l}
                    </div>
                  ))}
                </div>

                {/* Examples */}
                <div className="space-y-2">
                  {[group.example, group.example2].map((ex) => (
                    <button
                      key={ex.arabic}
                      onClick={() => handleSpeak(ex.arabic, ex.arabic)}
                      className="w-full flex items-center gap-3 bg-white/70 rounded-2xl px-4 py-3 text-left hover:bg-white transition-all"
                    >
                      <span className={`font-arabic text-2xl font-bold flex-shrink-0 ${group.text}`} dir="rtl">{ex.arabic}</span>
                      <div className="flex-1">
                        <p className="text-xs italic text-muted-foreground">{ex.romanized}</p>
                        <p className="text-sm font-semibold text-foreground">{ex.meaning}</p>
                      </div>
                      <Volume2 size={14} className={speaking === ex.arabic ? `${group.text} animate-pulse` : "text-muted-foreground/40"} />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "practice" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-muted-foreground">Score: {practiceScore.correct}/{practiceScore.total}</p>
              <button
                onClick={() => { setPracticeIndex(0); setPracticeAnswer(null); setPracticeScore({ correct: 0, total: 0 }); }}
                className="flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary/80 transition-colors"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-teal-50 border-2 border-primary/20 rounded-3xl p-6 text-center space-y-3">
              <p className="text-sm font-bold text-muted-foreground">Is this a Sun letter or Moon letter word?</p>
              <button
                onClick={() => handleSpeak(currentWord.arabic, "practice")}
                className="flex flex-col items-center gap-2 w-full group"
              >
                <span className="font-arabic text-6xl font-black text-primary" dir="rtl">{currentWord.arabic}</span>
                <span className="text-sm text-muted-foreground italic">{currentWord.romanized}</span>
                <span className="text-sm font-semibold text-foreground">{currentWord.meaning}</span>
                <span className="text-xs text-primary/60 group-hover:text-primary transition-colors">{speaking === "practice" ? "🔊 Speaking…" : "Tap to hear →"}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handlePracticeAnswer("sun")}
                disabled={practiceAnswer !== null}
                className={`rounded-2xl p-5 flex flex-col items-center gap-2 cursor-pointer transition-all border-2 ${
                  practiceAnswer !== null
                    ? currentWord.type === "sun"
                      ? "bg-green-50 border-green-400"
                      : practiceAnswer === "sun"
                      ? "bg-rose-50 border-rose-400"
                      : "border-border opacity-50"
                    : "bg-amber-50 border-amber-200 hover:border-amber-400 active:scale-95"
                }`}
              >
                {practiceAnswer !== null && (
                  currentWord.type === "sun"
                    ? <CheckCircle2 size={22} className="text-green-500" />
                    : practiceAnswer === "sun"
                    ? <XCircle size={22} className="text-rose-500" />
                    : null
                )}
                <span className="text-3xl">☀️</span>
                <span className="font-bold text-amber-800">Sun Letter</span>
                <span className="text-xs text-amber-600">الـ → hidden ل</span>
              </button>

              <button
                onClick={() => handlePracticeAnswer("moon")}
                disabled={practiceAnswer !== null}
                className={`rounded-2xl p-5 flex flex-col items-center gap-2 cursor-pointer transition-all border-2 ${
                  practiceAnswer !== null
                    ? currentWord.type === "moon"
                      ? "bg-green-50 border-green-400"
                      : practiceAnswer === "moon"
                      ? "bg-rose-50 border-rose-400"
                      : "border-border opacity-50"
                    : "bg-blue-50 border-blue-200 hover:border-blue-400 active:scale-95"
                }`}
              >
                {practiceAnswer !== null && (
                  currentWord.type === "moon"
                    ? <CheckCircle2 size={22} className="text-green-500" />
                    : practiceAnswer === "moon"
                    ? <XCircle size={22} className="text-rose-500" />
                    : null
                )}
                <span className="text-3xl">🌙</span>
                <span className="font-bold text-blue-800">Moon Letter</span>
                <span className="text-xs text-blue-600">الـ → clear ل</span>
              </button>
            </div>

            <AnimatePresence>
              {practiceAnswer !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-2xl p-4 text-center ${isPracticeCorrect ? "bg-green-50 border border-green-200 text-green-800" : "bg-amber-50 border border-amber-200 text-amber-800"}`}
                >
                  <p className="font-bold text-sm mb-1">{isPracticeCorrect ? "✅ Correct!" : "❌ Not quite!"}</p>
                  <p className="text-xs">{currentWord.arabic} → pronounced <strong>{currentWord.romanized}</strong> — a {currentWord.type} letter word.</p>
                  <button
                    onClick={handlePracticeNext}
                    className="mt-3 bg-primary text-white text-sm font-bold px-6 py-2 rounded-xl hover:bg-primary/90 active:scale-95 transition-all"
                  >
                    Next word →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
