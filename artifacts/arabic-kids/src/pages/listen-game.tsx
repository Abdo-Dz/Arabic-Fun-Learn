import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2, RotateCcw, Trophy, Play } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import confetti from "canvas-confetti";

const WORD_POOL = [
  { id: "cat",       arabic: "قِطَّة",      english: "Cat",        emoji: "🐱" },
  { id: "dog",       arabic: "كَلْب",       english: "Dog",        emoji: "🐶" },
  { id: "lion",      arabic: "أَسَد",       english: "Lion",       emoji: "🦁" },
  { id: "fish",      arabic: "سَمَكَة",     english: "Fish",       emoji: "🐟" },
  { id: "elephant",  arabic: "فِيل",        english: "Elephant",   emoji: "🐘" },
  { id: "bird",      arabic: "طَائِر",      english: "Bird",       emoji: "🐦" },
  { id: "red",       arabic: "أَحْمَر",     english: "Red",        emoji: "🔴" },
  { id: "blue",      arabic: "أَزْرَق",     english: "Blue",       emoji: "🔵" },
  { id: "green",     arabic: "أَخْضَر",     english: "Green",      emoji: "💚" },
  { id: "yellow",    arabic: "أَصْفَر",     english: "Yellow",     emoji: "💛" },
  { id: "white",     arabic: "أَبْيَض",     english: "White",      emoji: "⚪" },
  { id: "black",     arabic: "أَسْوَد",     english: "Black",      emoji: "⚫" },
  { id: "one",       arabic: "وَاحِد",      english: "One",        emoji: "1️⃣" },
  { id: "two",       arabic: "اِثْنَان",    english: "Two",        emoji: "2️⃣" },
  { id: "three",     arabic: "ثَلَاثَة",    english: "Three",      emoji: "3️⃣" },
  { id: "four",      arabic: "أَرْبَعَة",   english: "Four",       emoji: "4️⃣" },
  { id: "five",      arabic: "خَمْسَة",     english: "Five",       emoji: "5️⃣" },
  { id: "apple",     arabic: "تُفَّاحَة",   english: "Apple",      emoji: "🍎" },
  { id: "banana",    arabic: "مَوْزَة",     english: "Banana",     emoji: "🍌" },
  { id: "bread",     arabic: "خُبْز",       english: "Bread",      emoji: "🍞" },
  { id: "water",     arabic: "مَاء",        english: "Water",      emoji: "💧" },
  { id: "milk",      arabic: "حَلِيب",      english: "Milk",       emoji: "🥛" },
  { id: "head",      arabic: "رَأْس",       english: "Head",       emoji: "🧠" },
  { id: "hand",      arabic: "يَد",         english: "Hand",       emoji: "✋" },
  { id: "eye",       arabic: "عَيْن",       english: "Eye",        emoji: "👁️" },
  { id: "sun",       arabic: "شَمْس",       english: "Sun",        emoji: "☀️" },
  { id: "moon",      arabic: "قَمَر",       english: "Moon",       emoji: "🌙" },
  { id: "star",      arabic: "نَجْمَة",     english: "Star",       emoji: "⭐" },
  { id: "house",     arabic: "بَيْت",       english: "House",      emoji: "🏠" },
  { id: "book",      arabic: "كِتَاب",      english: "Book",       emoji: "📚" },
];

const TOTAL_ROUNDS = 10;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildRound(used: Set<string>) {
  const available = WORD_POOL.filter((w) => !used.has(w.id));
  const pool = available.length >= 4 ? available : WORD_POOL;
  const shuffled = shuffle(pool);
  const correct = shuffled[0];
  const distractors = shuffled.slice(1, 4);
  const choices = shuffle([correct, ...distractors]);
  return { correct, choices };
}

type Phase = "start" | "playing" | "result" | "done";

export default function ListenGame() {
  const [phase, setPhase] = useState<Phase>("start");
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [usedIds, setUsedIds] = useState<Set<string>>(new Set());
  const [current, setCurrent] = useState<ReturnType<typeof buildRound> | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const starsEarned = score >= 9 ? 3 : score >= 7 ? 3 : score >= 5 ? 2 : score >= 3 ? 1 : 0;

  const playWord = useCallback((arabic: string) => {
    setIsPlaying(true);
    speakArabic(arabic);
    setTimeout(() => setIsPlaying(false), 2000);
  }, []);

  const startGame = useCallback(() => {
    const usedSet = new Set<string>();
    const r = buildRound(usedSet);
    setCurrent(r);
    setRound(1);
    setScore(0);
    setUsedIds(usedSet);
    setPicked(null);
    setResult(null);
    setPhase("playing");
    setTimeout(() => playWord(r.correct.arabic), 400);
  }, [playWord]);

  const handlePick = (id: string) => {
    if (picked || !current) return;
    setPicked(id);
    const correct = id === current.correct.id;
    setResult(correct ? "correct" : "wrong");
    if (correct) {
      setScore((s) => s + 1);
      playWord(current.correct.arabic);
    }
    timeoutRef.current = setTimeout(() => {
      if (round >= TOTAL_ROUNDS) {
        setPhase("done");
        if (starsEarned >= 2) {
          confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
        }
      } else {
        const newUsed = new Set(usedIds);
        newUsed.add(current.correct.id);
        const r = buildRound(newUsed);
        setCurrent(r);
        setRound((ro) => ro + 1);
        setUsedIds(newUsed);
        setPicked(null);
        setResult(null);
        setTimeout(() => playWord(r.correct.arabic), 300);
      }
    }, 1400);
  };

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  if (phase === "start") {
    return (
      <div className="min-h-screen bg-background pb-24">
        <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
          <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
          <div>
            <h1 className="text-xl font-extrabold">Listening Game — اِسْتَمِع</h1>
            <p className="text-xs text-muted-foreground">Hear the Arabic word, tap the right card!</p>
          </div>
        </header>
        <div className="max-w-sm mx-auto px-6 py-12 flex flex-col items-center text-center gap-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" as const, stiffness: 260, damping: 20 }} className="text-8xl">👂</motion.div>
          <div>
            <h2 className="text-2xl font-extrabold text-foreground mb-2">Listening Game</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">You will <strong>hear</strong> an Arabic word spoken aloud. Then tap the matching card from the 4 choices. 10 rounds — can you score 10/10?</p>
          </div>
          <div className="bg-muted/60 rounded-2xl p-4 w-full text-left space-y-2">
            <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide">How to play</p>
            <p className="text-sm text-foreground">1. Press <strong>Play</strong> to hear the word</p>
            <p className="text-sm text-foreground">2. Tap the correct card (Arabic or English)</p>
            <p className="text-sm text-foreground">3. Earn up to ⭐⭐⭐ stars!</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white font-extrabold text-lg rounded-2xl py-4 flex items-center justify-center gap-3 shadow-lg"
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
          <h1 className="text-xl font-extrabold">Game Over!</h1>
        </header>
        <div className="max-w-sm mx-auto px-6 py-10 flex flex-col items-center text-center gap-6">
          <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring" as const, stiffness: 260, damping: 18 }} className="text-8xl">
            {starsEarned === 3 ? "🏆" : starsEarned === 2 ? "🥈" : starsEarned === 1 ? "🥉" : "💪"}
          </motion.div>
          <div>
            <p className="text-4xl font-black text-foreground">{score} / {TOTAL_ROUNDS}</p>
            <p className="text-muted-foreground text-sm mt-1">
              {score === TOTAL_ROUNDS ? "Perfect score! Amazing!" : score >= 8 ? "Excellent listening!" : score >= 6 ? "Great job!" : score >= 4 ? "Keep practising!" : "Try again!"}
            </p>
          </div>
          <div className="flex gap-2 text-4xl">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: i < starsEarned ? 1 : 0.7 }} transition={{ delay: i * 0.15, type: "spring" as const }}
                className={i < starsEarned ? "" : "opacity-25"}>⭐</motion.span>
            ))}
          </div>
          <div className="flex gap-3 w-full">
            <button onClick={startGame} className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-extrabold rounded-2xl py-3 flex items-center justify-center gap-2">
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
          <h1 className="text-xl font-extrabold">Listening Game</h1>
          <p className="text-xs text-muted-foreground">Round {round} of {TOTAL_ROUNDS} • Score: {score}</p>
        </div>
        <Trophy size={18} className="text-yellow-500" />
      </header>

      <div className="max-w-sm mx-auto px-4 py-6 space-y-6">
        {/* Progress */}
        <div className="w-full bg-muted rounded-full h-2.5">
          <motion.div
            className="bg-gradient-to-r from-violet-500 to-purple-600 h-2.5 rounded-full"
            animate={{ width: `${((round - 1) / TOTAL_ROUNDS) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Big speaker button */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm font-bold text-muted-foreground">Tap the speaker to hear the word</p>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => current && playWord(current.correct.arabic)}
            className={`w-32 h-32 rounded-full flex items-center justify-center shadow-xl transition-all ${isPlaying ? "bg-violet-600 scale-105" : "bg-gradient-to-br from-violet-500 to-purple-600"}`}
          >
            <motion.div animate={isPlaying ? { scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] } : {}} transition={{ repeat: isPlaying ? Infinity : 0, duration: 0.6 }}>
              <Volume2 size={52} className="text-white" />
            </motion.div>
          </motion.button>
          {isPlaying && (
            <div className="flex gap-1.5 items-end h-6">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div key={i} className="w-1.5 bg-violet-500 rounded-full"
                  animate={{ height: ["4px", "20px", "4px"] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }} />
              ))}
            </div>
          )}
        </div>

        {/* Choices */}
        <div className="grid grid-cols-2 gap-3">
          {current?.choices.map((word) => {
            const isPicked = picked === word.id;
            const isCorrect = word.id === current.correct.id;
            const bgClass = isPicked
              ? isCorrect ? "bg-green-500 border-green-500 text-white" : "bg-red-500 border-red-500 text-white"
              : result && isCorrect ? "bg-green-100 border-green-400" : "bg-card border-border";

            return (
              <motion.button
                key={word.id}
                whileTap={!picked ? { scale: 0.94 } : {}}
                animate={isPicked && result === "wrong" ? { x: [-6, 6, -4, 4, 0] } : {}}
                transition={{ duration: 0.35 }}
                onClick={() => handlePick(word.id)}
                disabled={!!picked}
                className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-2 cursor-pointer transition-all ${bgClass}`}
              >
                <span className="text-4xl">{word.emoji}</span>
                <span className={`font-arabic text-xl font-black ${isPicked ? "text-white" : "text-foreground"}`} dir="rtl">{word.arabic}</span>
                <span className={`text-xs font-bold ${isPicked ? "text-white/80" : "text-muted-foreground"}`}>{word.english}</span>
                {isPicked && isCorrect && <span className="text-white text-lg">✓</span>}
                {isPicked && !isCorrect && <span className="text-white text-lg">✗</span>}
              </motion.button>
            );
          })}
        </div>

        {result && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center text-lg font-extrabold ${result === "correct" ? "text-green-600" : "text-red-500"}`}
          >
            {result === "correct" ? "🎉 Correct! Well done!" : `❌ That was: ${current?.correct.arabic} (${current?.correct.english})`}
          </motion.p>
        )}
      </div>
    </div>
  );
}
