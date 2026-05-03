import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Zap, RotateCcw, Trophy, Play } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import confetti from "canvas-confetti";

const POOL = [
  { arabic: "قِطَّة",     english: "Cat",       emoji: "🐱" },
  { arabic: "كَلْب",      english: "Dog",       emoji: "🐶" },
  { arabic: "شَمْس",      english: "Sun",       emoji: "☀️" },
  { arabic: "قَمَر",      english: "Moon",      emoji: "🌙" },
  { arabic: "بَيْت",      english: "House",     emoji: "🏠" },
  { arabic: "مَاء",       english: "Water",     emoji: "💧" },
  { arabic: "كِتَاب",     english: "Book",      emoji: "📚" },
  { arabic: "سَمَكَة",    english: "Fish",      emoji: "🐟" },
  { arabic: "تُفَّاحَة",  english: "Apple",     emoji: "🍎" },
  { arabic: "خُبْز",      english: "Bread",     emoji: "🍞" },
  { arabic: "حَلِيب",     english: "Milk",      emoji: "🥛" },
  { arabic: "زَهْرَة",    english: "Flower",    emoji: "🌸" },
  { arabic: "شَجَرَة",    english: "Tree",      emoji: "🌳" },
  { arabic: "نَجْمَة",    english: "Star",      emoji: "⭐" },
  { arabic: "طَائِر",     english: "Bird",      emoji: "🐦" },
  { arabic: "أَسَد",      english: "Lion",      emoji: "🦁" },
  { arabic: "فِيل",       english: "Elephant",  emoji: "🐘" },
  { arabic: "مَوْزَة",    english: "Banana",    emoji: "🍌" },
  { arabic: "يَد",        english: "Hand",      emoji: "✋" },
  { arabic: "عَيْن",      english: "Eye",       emoji: "👁️" },
  { arabic: "مَدْرَسَة",  english: "School",    emoji: "🏫" },
  { arabic: "سَيَّارَة",  english: "Car",       emoji: "🚗" },
  { arabic: "طَائِرَة",   english: "Airplane",  emoji: "✈️" },
  { arabic: "قَلَم",      english: "Pen",       emoji: "✏️" },
  { arabic: "تُفَّاحَة",  english: "Apple",     emoji: "🍎" },
  { arabic: "وَاحِد",     english: "One",       emoji: "1️⃣" },
  { arabic: "اِثْنَان",   english: "Two",       emoji: "2️⃣" },
  { arabic: "أَحْمَر",    english: "Red",       emoji: "🔴" },
  { arabic: "أَزْرَق",    english: "Blue",      emoji: "🔵" },
  { arabic: "أَخْضَر",    english: "Green",     emoji: "💚" },
];

const TOTAL_ROUNDS = 12;
const TIME_PER_Q = 5; // seconds

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuestion(used: Set<string>) {
  const available = POOL.filter((w) => !used.has(w.arabic));
  const pool = available.length >= 4 ? available : POOL;
  const shuffled = shuffle(pool);
  const correct = shuffled[0];
  const distractors = shuffled.filter((w) => w.english !== correct.english).slice(0, 3);
  const choices = shuffle([correct.english, ...distractors.map((d) => d.english)]);
  return { correct, choices };
}

type Phase = "start" | "playing" | "done";

export default function SpeedQuiz() {
  const [phase, setPhase] = useState<Phase>("start");
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [usedArabic, setUsedArabic] = useState<Set<string>>(new Set());
  const [current, setCurrent] = useState<ReturnType<typeof buildQuestion> | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<"correct" | "wrong" | "timeout" | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [missed, setMissed] = useState<Array<{ arabic: string; english: string; emoji: string }>>([]);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const advanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const roundRef = useRef(0);
  const scoreRef = useRef(0);

  const starsEarned = score >= 11 ? 3 : score >= 8 ? 2 : score >= 5 ? 1 : 0;

  const clearTimers = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (advanceRef.current) clearTimeout(advanceRef.current);
  };

  const advanceRound = useCallback((currentRound: number, currentScore: number, usedSet: Set<string>, missedArr: typeof missed) => {
    if (currentRound >= TOTAL_ROUNDS) {
      setPhase("done");
      if (currentScore >= 8) confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      return;
    }
    const q = buildQuestion(usedSet);
    setCurrent(q);
    setRound(currentRound + 1);
    setPicked(null);
    setResult(null);
    setTimeLeft(TIME_PER_Q);
    speakArabic(q.correct.arabic);

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          // timeout
          setResult("timeout");
          setPicked("__timeout__");
          setMissed((m) => [...m, { arabic: q.correct.arabic, english: q.correct.english, emoji: q.correct.emoji }]);
          advanceRef.current = setTimeout(() => {
            const newUsed = new Set(usedSet);
            newUsed.add(q.correct.arabic);
            setUsedArabic(newUsed);
            advanceRound(currentRound + 1, currentScore, newUsed, [...missedArr, { arabic: q.correct.arabic, english: q.correct.english, emoji: q.correct.emoji }]);
          }, 1200);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, []);

  const startGame = useCallback(() => {
    clearTimers();
    const usedSet = new Set<string>();
    roundRef.current = 0;
    scoreRef.current = 0;
    setScore(0);
    setMissed([]);
    setUsedArabic(usedSet);
    setPhase("playing");
    advanceRound(0, 0, usedSet, []);
  }, [advanceRound]);

  const handlePick = (choice: string) => {
    if (picked || !current) return;
    clearInterval(timerRef.current!);
    setPicked(choice);
    const isCorrect = choice === current.correct.english;
    setResult(isCorrect ? "correct" : "wrong");
    const newScore = isCorrect ? score + 1 : score;
    if (isCorrect) { setScore(newScore); speakArabic(current.correct.arabic); }
    else setMissed((m) => [...m, { arabic: current.correct.arabic, english: current.correct.english, emoji: current.correct.emoji }]);

    advanceRef.current = setTimeout(() => {
      const newUsed = new Set(usedArabic);
      newUsed.add(current.correct.arabic);
      setUsedArabic(newUsed);
      advanceRound(round, newScore, newUsed, missed);
    }, 1100);
  };

  useEffect(() => () => clearTimers(), []);

  const timerPct = (timeLeft / TIME_PER_Q) * 100;
  const timerColor = timerPct > 60 ? "bg-green-500" : timerPct > 30 ? "bg-yellow-500" : "bg-red-500";

  if (phase === "start") return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div>
          <h1 className="text-xl font-extrabold">Speed Quiz — سُرْعَة</h1>
          <p className="text-xs text-muted-foreground">5 seconds per question — think fast!</p>
        </div>
      </header>
      <div className="max-w-sm mx-auto px-6 py-12 flex flex-col items-center text-center gap-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" as const, stiffness: 260, damping: 20 }} className="text-8xl">⚡</motion.div>
        <div>
          <h2 className="text-2xl font-extrabold mb-2">Speed Quiz</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">See an <strong>Arabic word</strong>, pick the right English meaning before the timer runs out! You have <strong>5 seconds</strong> per question.</p>
        </div>
        <div className="bg-muted/60 rounded-2xl p-4 w-full text-left space-y-2">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide">How to play</p>
          <p className="text-sm">1. See an Arabic word + emoji</p>
          <p className="text-sm">2. Pick the English meaning quickly!</p>
          <p className="text-sm">3. Timer runs out = wrong answer ⏱️</p>
          <p className="text-sm">4. 12 rounds — aim for 12/12!</p>
        </div>
        <motion.button whileTap={{ scale: 0.95 }} onClick={startGame}
          className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-extrabold text-lg rounded-2xl py-4 flex items-center justify-center gap-3 shadow-lg">
          <Play size={22} className="fill-white" /> Start Speed Quiz
        </motion.button>
      </div>
    </div>
  );

  if (phase === "done") return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <h1 className="text-xl font-extrabold">Speed Quiz — Done!</h1>
      </header>
      <div className="max-w-sm mx-auto px-6 py-8 flex flex-col items-center text-center gap-5">
        <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring" as const, stiffness: 260, damping: 18 }} className="text-7xl">
          {starsEarned === 3 ? "🏆" : starsEarned === 2 ? "🥈" : starsEarned === 1 ? "🥉" : "💪"}
        </motion.div>
        <p className="text-4xl font-black">{score} / {TOTAL_ROUNDS}</p>
        <div className="flex gap-2 text-4xl">
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: i < starsEarned ? 1 : 0.7 }} transition={{ delay: i * 0.15, type: "spring" as const }}
              className={i < starsEarned ? "" : "opacity-25"}>⭐</motion.span>
          ))}
        </div>

        {missed.length > 0 && (
          <div className="w-full bg-red-50 border border-red-200 rounded-2xl p-4 text-left">
            <p className="text-xs font-extrabold text-red-700 uppercase tracking-wide mb-2">Review missed words</p>
            <div className="space-y-1.5">
              {missed.map((m, i) => (
                <button key={i} onClick={() => speakArabic(m.arabic)}
                  className="w-full flex items-center gap-3 bg-white rounded-xl px-3 py-2 hover:bg-red-50 transition-all text-left">
                  <span className="text-xl">{m.emoji}</span>
                  <span className="font-arabic text-base font-bold text-red-800" dir="rtl">{m.arabic}</span>
                  <span className="text-xs text-muted-foreground ml-auto">{m.english}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 w-full">
          <button onClick={startGame} className="flex-1 bg-gradient-to-r from-rose-500 to-orange-500 text-white font-extrabold rounded-2xl py-3 flex items-center justify-center gap-2">
            <RotateCcw size={18} /> Try Again
          </button>
          <Link href="/"><button className="flex-1 bg-muted text-foreground font-bold rounded-2xl py-3">Home</button></Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div className="flex-1">
          <h1 className="text-xl font-extrabold">Speed Quiz</h1>
          <p className="text-xs text-muted-foreground">Round {round} / {TOTAL_ROUNDS} • Score: {score}</p>
        </div>
        <div className="flex items-center gap-1.5 bg-rose-100 text-rose-700 font-extrabold text-sm px-3 py-1 rounded-full">
          <Zap size={14} className="fill-rose-500" /> {timeLeft}s
        </div>
      </header>

      <div className="max-w-sm mx-auto px-4 py-4 space-y-4">
        {/* Timer bar */}
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <motion.div
            className={`h-3 rounded-full transition-colors ${timerColor}`}
            animate={{ width: `${timerPct}%` }}
            transition={{ duration: 0.95, ease: "linear" }}
          />
        </div>

        {/* Word display */}
        <AnimatePresence mode="wait">
          <motion.div key={current?.correct.arabic}
            initial={{ opacity: 0, scale: 0.88, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: -10 }}
            className="bg-gradient-to-br from-rose-50 to-orange-50 border-2 border-rose-200 rounded-3xl p-7 flex flex-col items-center gap-2">
            <span className="text-6xl">{current?.correct.emoji}</span>
            <p className="font-arabic text-4xl font-black text-foreground mt-1" dir="rtl">{current?.correct.arabic}</p>
            <p className="text-xs text-muted-foreground italic">What does this mean in English?</p>
          </motion.div>
        </AnimatePresence>

        {/* Answer choices */}
        <div className="grid grid-cols-2 gap-3">
          {current?.choices.map((choice) => {
            const isPicked = picked === choice;
            const isCorrect = choice === current.correct.english;
            const isTimeout = result === "timeout";
            const bgClass = isPicked
              ? isCorrect ? "bg-green-500 border-green-600 text-white" : "bg-red-500 border-red-600 text-white"
              : result && isCorrect ? "bg-green-100 border-green-400"
              : isTimeout ? "border-border bg-card opacity-50"
              : "bg-card border-border hover:border-rose-400";

            return (
              <motion.button key={choice}
                whileTap={!picked ? { scale: 0.94 } : {}}
                animate={isPicked && !isCorrect ? { x: [-6, 6, -4, 4, 0] } : {}}
                transition={{ duration: 0.35 }}
                onClick={() => handlePick(choice)}
                disabled={!!picked}
                className={`rounded-2xl border-2 p-4 font-extrabold text-base text-center cursor-pointer transition-all ${bgClass}`}
              >
                {choice}
                {isPicked && isCorrect && <span className="ml-1">✓</span>}
                {isPicked && !isCorrect && <span className="ml-1">✗</span>}
                {!isPicked && result && isCorrect && <span className="text-green-700 text-xs block font-bold">← Correct!</span>}
              </motion.button>
            );
          })}
        </div>

        {result && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            className={`text-center text-base font-extrabold ${result === "correct" ? "text-green-600" : result === "timeout" ? "text-amber-600" : "text-red-500"}`}>
            {result === "correct" ? "🎉 Fast & correct!" : result === "timeout" ? "⏱️ Too slow! It was: " + current?.correct.english : `❌ It was: ${current?.correct.english}`}
          </motion.p>
        )}
      </div>
    </div>
  );
}
