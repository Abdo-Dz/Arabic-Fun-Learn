import { useState, useCallback, useRef, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, RotateCcw, Trophy, Play, Heart } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import confetti from "canvas-confetti";

const WORD_POOL = [
  { id: "cat",      arabic: "قِطَّة",      romanized: "qiTTa",     english: "Cat",      emoji: "🐱" },
  { id: "dog",      arabic: "كَلْب",       romanized: "kalb",      english: "Dog",      emoji: "🐶" },
  { id: "sun",      arabic: "شَمْس",       romanized: "shams",     english: "Sun",      emoji: "☀️" },
  { id: "moon",     arabic: "قَمَر",       romanized: "qamar",     english: "Moon",     emoji: "🌙" },
  { id: "house",    arabic: "بَيْت",       romanized: "bayt",      english: "House",    emoji: "🏠" },
  { id: "water",    arabic: "مَاء",        romanized: "maa'",      english: "Water",    emoji: "💧" },
  { id: "book",     arabic: "كِتَاب",      romanized: "kitaab",    english: "Book",     emoji: "📚" },
  { id: "fish",     arabic: "سَمَكَة",     romanized: "samaka",    english: "Fish",     emoji: "🐟" },
  { id: "apple",    arabic: "تُفَّاحَة",   romanized: "tuffaaHa",  english: "Apple",    emoji: "🍎" },
  { id: "bread",    arabic: "خُبْز",       romanized: "khubz",     english: "Bread",    emoji: "🍞" },
  { id: "milk",     arabic: "حَلِيب",      romanized: "Haleeb",    english: "Milk",     emoji: "🥛" },
  { id: "flower",   arabic: "زَهْرَة",     romanized: "zahra",     english: "Flower",   emoji: "🌸" },
  { id: "tree",     arabic: "شَجَرَة",     romanized: "shajara",   english: "Tree",     emoji: "🌳" },
  { id: "star",     arabic: "نَجْمَة",     romanized: "najma",     english: "Star",     emoji: "⭐" },
  { id: "bird",     arabic: "طَائِر",      romanized: "Taa'ir",    english: "Bird",     emoji: "🐦" },
  { id: "lion",     arabic: "أَسَد",       romanized: "'asad",     english: "Lion",     emoji: "🦁" },
  { id: "elephant", arabic: "فِيل",        romanized: "feel",      english: "Elephant", emoji: "🐘" },
  { id: "banana",   arabic: "مَوْزَة",     romanized: "mawza",     english: "Banana",   emoji: "🍌" },
  { id: "head",     arabic: "رَأْس",       romanized: "ra's",      english: "Head",     emoji: "🧠" },
  { id: "hand",     arabic: "يَد",         romanized: "yad",       english: "Hand",     emoji: "✋" },
  { id: "school",   arabic: "مَدْرَسَة",   romanized: "madrasa",   english: "School",   emoji: "🏫" },
  { id: "friend",   arabic: "صَدِيق",      romanized: "Sadeeq",    english: "Friend",   emoji: "🤝" },
  { id: "mother",   arabic: "أُمّ",        romanized: "'umm",      english: "Mother",   emoji: "👩" },
  { id: "father",   arabic: "أَب",         romanized: "'ab",       english: "Father",   emoji: "👨" },
  { id: "car",      arabic: "سَيَّارَة",   romanized: "sayyaara",  english: "Car",      emoji: "🚗" },
];

const TOTAL_ROUNDS = 10;
const MAX_LIVES = 3;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildRound(usedIds: Set<string>) {
  const available = WORD_POOL.filter((w) => !usedIds.has(w.id));
  const pool = available.length >= 4 ? available : WORD_POOL;
  const shuffled = shuffle(pool);
  const correct = shuffled[0];
  const distractors = shuffled.filter((w) => w.id !== correct.id).slice(0, 3);
  const choices = shuffle([correct, ...distractors]);
  return { correct, choices };
}

type Phase = "start" | "playing" | "done";

export default function SpellingGame() {
  const [phase, setPhase] = useState<Phase>("start");
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [usedIds, setUsedIds] = useState<Set<string>>(new Set());
  const [current, setCurrent] = useState<ReturnType<typeof buildRound> | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const starsEarned = score >= 9 ? 3 : score >= 7 ? 2 : score >= 4 ? 1 : 0;

  const startGame = useCallback(() => {
    const usedSet = new Set<string>();
    const r = buildRound(usedSet);
    setCurrent(r);
    setRound(1);
    setScore(0);
    setLives(MAX_LIVES);
    setUsedIds(usedSet);
    setPicked(null);
    setResult(null);
    setPhase("playing");
    setTimeout(() => speakArabic(r.correct.arabic), 400);
  }, []);

  const handlePick = (id: string) => {
    if (picked || !current) return;
    setPicked(id);
    const isCorrect = id === current.correct.id;
    setResult(isCorrect ? "correct" : "wrong");

    if (isCorrect) {
      setScore((s) => s + 1);
      speakArabic(current.correct.arabic);
    } else {
      setLives((l) => l - 1);
    }

    const newLives = isCorrect ? lives : lives - 1;

    timeoutRef.current = setTimeout(() => {
      if (round >= TOTAL_ROUNDS || newLives <= 0) {
        setPhase("done");
        const willCelebrate = (isCorrect ? score + 1 : score) >= 5;
        if (willCelebrate) confetti({ particleCount: 100, spread: 70, origin: { y: 0.5 } });
      } else {
        const newUsed = new Set(usedIds);
        newUsed.add(current.correct.id);
        const r = buildRound(newUsed);
        setCurrent(r);
        setRound((ro) => ro + 1);
        setUsedIds(newUsed);
        setPicked(null);
        setResult(null);
        setTimeout(() => speakArabic(r.correct.arabic), 300);
      }
    }, 1500);
  };

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  if (phase === "start") {
    return (
      <div className="min-h-screen bg-background pb-24">
        <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
          <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
          <div>
            <h1 className="text-xl font-extrabold">Spelling Bee — تَهَجَّأ</h1>
            <p className="text-xs text-muted-foreground">See the word, pick the correct Arabic!</p>
          </div>
        </header>
        <div className="max-w-sm mx-auto px-6 py-12 flex flex-col items-center text-center gap-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" as const, stiffness: 260, damping: 20 }} className="text-8xl">🐝</motion.div>
          <div>
            <h2 className="text-2xl font-extrabold text-foreground mb-2">Spelling Bee</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">You'll see an <strong>English word</strong> and 4 Arabic options. Pick the correct Arabic spelling! You have <strong>3 lives ❤️</strong> and 10 rounds.</p>
          </div>
          <div className="bg-muted/60 rounded-2xl p-4 w-full text-left space-y-2">
            <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide">How to play</p>
            <p className="text-sm text-foreground">1. See the English word + emoji</p>
            <p className="text-sm text-foreground">2. Tap the correct <strong>Arabic spelling</strong></p>
            <p className="text-sm text-foreground">3. Wrong answers cost a life ❤️</p>
            <p className="text-sm text-foreground">4. Earn up to ⭐⭐⭐ stars!</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-extrabold text-lg rounded-2xl py-4 flex items-center justify-center gap-3 shadow-lg"
          >
            <Play size={22} className="fill-white" /> Start Game
          </motion.button>
        </div>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className="min-h-screen bg-background pb-24">
        <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
          <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
          <h1 className="text-xl font-extrabold">Spelling Bee — Done!</h1>
        </header>
        <div className="max-w-sm mx-auto px-6 py-10 flex flex-col items-center text-center gap-6">
          <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring" as const, stiffness: 260, damping: 18 }} className="text-8xl">
            {starsEarned === 3 ? "🏆" : starsEarned === 2 ? "🥈" : starsEarned >= 1 ? "🥉" : "💪"}
          </motion.div>
          <div>
            <p className="text-4xl font-black text-foreground">{score} / {TOTAL_ROUNDS}</p>
            <p className="text-muted-foreground text-sm mt-1">
              {score === TOTAL_ROUNDS ? "Perfect! You're a spelling champion!" : score >= 8 ? "Excellent! Amazing spelling!" : score >= 6 ? "Great work! Keep it up!" : score >= 4 ? "Nice try! Keep practising!" : "Don't give up!"}
            </p>
          </div>
          <div className="flex gap-2 text-4xl">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: i < starsEarned ? 1 : 0.7 }} transition={{ delay: i * 0.15, type: "spring" as const }}
                className={i < starsEarned ? "" : "opacity-25"}>⭐</motion.span>
            ))}
          </div>
          <div className="flex gap-3 w-full">
            <button onClick={startGame} className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-extrabold rounded-2xl py-3 flex items-center justify-center gap-2">
              <RotateCcw size={18} /> Play Again
            </button>
            <Link href="/"><button className="flex-1 bg-muted text-foreground font-bold rounded-2xl py-3">Home</button></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div className="flex-1">
          <h1 className="text-xl font-extrabold">Spelling Bee</h1>
          <p className="text-xs text-muted-foreground">Round {round} / {TOTAL_ROUNDS} • Score: {score}</p>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: MAX_LIVES }).map((_, i) => (
            <motion.span key={i} animate={{ scale: i < lives ? 1 : 0.6 }} className={i < lives ? "text-red-500 text-lg" : "text-muted-foreground/30 text-lg"}>❤️</motion.span>
          ))}
        </div>
      </header>

      <div className="max-w-sm mx-auto px-4 py-5 space-y-5">
        {/* Progress bar */}
        <div className="w-full bg-muted rounded-full h-2.5">
          <motion.div className="bg-gradient-to-r from-amber-500 to-orange-500 h-2.5 rounded-full"
            animate={{ width: `${((round - 1) / TOTAL_ROUNDS) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>

        {/* Word prompt */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current?.correct.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-6 flex flex-col items-center gap-3"
          >
            <p className="text-xs font-extrabold text-amber-600 uppercase tracking-widest">What is this in Arabic?</p>
            <span className="text-7xl">{current?.correct.emoji}</span>
            <p className="text-3xl font-extrabold text-foreground">{current?.correct.english}</p>
            <p className="text-xs text-muted-foreground italic">{current?.correct.romanized}</p>
          </motion.div>
        </AnimatePresence>

        {/* Choices */}
        <div className="grid grid-cols-2 gap-3">
          {current?.choices.map((word) => {
            const isPicked = picked === word.id;
            const isCorrect = word.id === current.correct.id;
            const bgClass = isPicked
              ? isCorrect ? "bg-green-500 border-green-600 text-white" : "bg-red-500 border-red-600 text-white"
              : result && isCorrect ? "bg-green-100 border-green-400" : "bg-card border-border hover:border-amber-400";

            return (
              <motion.button
                key={word.id}
                whileTap={!picked ? { scale: 0.94 } : {}}
                animate={isPicked && result === "wrong" ? { x: [-8, 8, -5, 5, 0] } : {}}
                transition={{ duration: 0.35 }}
                onClick={() => handlePick(word.id)}
                disabled={!!picked}
                className={`rounded-2xl border-2 p-5 flex flex-col items-center gap-2 cursor-pointer transition-all ${bgClass}`}
              >
                <span className={`font-arabic text-2xl font-black ${isPicked ? "text-white" : "text-foreground"}`} dir="rtl">{word.arabic}</span>
                <span className={`text-xs italic ${isPicked ? "text-white/80" : "text-muted-foreground"}`}>{word.romanized}</span>
                {isPicked && isCorrect && <span className="text-xl text-white">✓</span>}
                {isPicked && !isCorrect && <span className="text-xl text-white">✗</span>}
                {result && isCorrect && !isPicked && <span className="text-green-600 text-xs font-bold">← Correct!</span>}
              </motion.button>
            );
          })}
        </div>

        {result && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center text-base font-extrabold ${result === "correct" ? "text-green-600" : "text-red-500"}`}
          >
            {result === "correct" ? "🎉 مَرْحَبًا! Correct!" : `❌ It was: ${current?.correct.arabic} (${current?.correct.romanized})`}
          </motion.p>
        )}
      </div>
    </div>
  );
}
