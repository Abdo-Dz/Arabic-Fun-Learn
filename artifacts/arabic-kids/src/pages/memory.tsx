import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, RotateCcw, Trophy, Clock, Zap } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import confetti from "canvas-confetti";

type Difficulty = "easy" | "medium" | "hard";

const ALL_PAIRS = [
  { id: "lion",      arabic: "أَسَد",     english: "Lion",      emoji: "🦁", color: "#d97706" },
  { id: "cat",       arabic: "قِطَّة",    english: "Cat",       emoji: "🐱", color: "#7c3aed" },
  { id: "sun",       arabic: "شَمْس",     english: "Sun",       emoji: "☀️", color: "#f59e0b" },
  { id: "water",     arabic: "مَاء",      english: "Water",     emoji: "💧", color: "#0ea5e9" },
  { id: "house",     arabic: "بَيْت",     english: "House",     emoji: "🏠", color: "#16a34a" },
  { id: "book",      arabic: "كِتَاب",    english: "Book",      emoji: "📚", color: "#6366f1" },
  { id: "moon",      arabic: "قَمَر",     english: "Moon",      emoji: "🌙", color: "#6366f1" },
  { id: "fish",      arabic: "سَمَكَة",   english: "Fish",      emoji: "🐟", color: "#0891b2" },
  { id: "apple",     arabic: "تُفَّاحَة", english: "Apple",     emoji: "🍎", color: "#ef4444" },
  { id: "flower",    arabic: "زَهْرَة",   english: "Flower",    emoji: "🌸", color: "#ec4899" },
  { id: "star",      arabic: "نَجْمَة",   english: "Star",      emoji: "⭐", color: "#f59e0b" },
  { id: "tree",      arabic: "شَجَرَة",   english: "Tree",      emoji: "🌳", color: "#16a34a" },
];

const DIFFICULTY = {
  easy:   { pairs: 6,  label: "Easy",   emoji: "🌟", color: "from-green-400 to-emerald-500" },
  medium: { pairs: 8,  label: "Medium", emoji: "⚡", color: "from-amber-400 to-orange-500" },
  hard:   { pairs: 12, label: "Hard",   emoji: "🔥", color: "from-red-400 to-rose-500" },
};

type Card = {
  cardId: string;
  pairId: string;
  type: "arabic" | "english";
  arabic: string;
  english: string;
  emoji: string;
  color: string;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildCards(difficulty: Difficulty): Card[] {
  const n = DIFFICULTY[difficulty].pairs;
  const selected = shuffle(ALL_PAIRS).slice(0, n);
  const cards: Card[] = [];
  selected.forEach((p) => {
    cards.push({ cardId: `${p.id}-ar`, pairId: p.id, type: "arabic", arabic: p.arabic, english: p.english, emoji: p.emoji, color: p.color });
    cards.push({ cardId: `${p.id}-en`, pairId: p.id, type: "english", arabic: p.arabic, english: p.english, emoji: p.emoji, color: p.color });
  });
  return shuffle(cards);
}

function useTimer(running: boolean) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return seconds;
}

export default function Memory() {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const seconds = useTimer(!!difficulty && !gameWon);
  const lockRef = useRef(false);

  const startGame = useCallback((d: Difficulty) => {
    setDifficulty(d);
    setCards(buildCards(d));
    setFlipped([]);
    setMatched(new Set());
    setMoves(0);
    setGameWon(false);
    lockRef.current = false;
  }, []);

  const handleFlip = useCallback((card: Card) => {
    if (lockRef.current) return;
    if (matched.has(card.pairId)) return;
    if (flipped.includes(card.cardId)) return;
    if (flipped.length >= 2) return;

    const newFlipped = [...flipped, card.cardId];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      lockRef.current = true;
      setMoves((m) => m + 1);

      const [a, b] = newFlipped.map((id) => cards.find((c) => c.cardId === id)!);
      if (a.pairId === b.pairId) {
        // Match!
        speakArabic(a.arabic);
        const newMatched = new Set([...matched, a.pairId]);
        setMatched(newMatched);
        setFlipped([]);
        lockRef.current = false;

        if (difficulty && newMatched.size === DIFFICULTY[difficulty].pairs) {
          setGameWon(true);
          confetti({ particleCount: 120, spread: 80, origin: { y: 0.55 } });
          setTimeout(() => confetti({ particleCount: 80, spread: 60, origin: { y: 0.4 } }), 400);
        }
      } else {
        // No match — flip back after 900ms
        setTimeout(() => {
          setFlipped([]);
          lockRef.current = false;
        }, 900);
      }
    }
  }, [flipped, matched, cards, difficulty]);

  const isFlipped = (cardId: string) => flipped.includes(cardId) || matched.has(cards.find((c) => c.cardId === cardId)?.pairId ?? "");

  const cols = difficulty === "hard" ? "grid-cols-4" : "grid-cols-4";

  const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  // Difficulty picker
  if (!difficulty) {
    return (
      <div className="min-h-screen bg-background pb-24">
        <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
          <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
          <div>
            <h1 className="text-xl font-extrabold">Memory Game</h1>
            <p className="text-xs text-muted-foreground">لُعْبَة الذَّاكِرَة • Match Arabic to English</p>
          </div>
        </header>
        <div className="max-w-md mx-auto px-4 py-8 space-y-6">
          <div className="text-center">
            <div className="text-6xl mb-4">🧠</div>
            <h2 className="text-2xl font-extrabold mb-2">How to Play</h2>
            <p className="text-muted-foreground text-sm">Flip two cards at a time. Match the Arabic word with its English meaning. Find all pairs to win!</p>
          </div>
          <div className="space-y-3">
            {(Object.entries(DIFFICULTY) as [Difficulty, typeof DIFFICULTY["easy"]][]).map(([key, d]) => (
              <motion.button
                key={key}
                whileTap={{ scale: 0.96 }}
                onClick={() => startGame(key)}
                className={`w-full bg-gradient-to-r ${d.color} rounded-2xl p-5 flex items-center gap-4 text-white shadow-md`}
              >
                <span className="text-3xl">{d.emoji}</span>
                <div className="text-left">
                  <p className="font-extrabold text-lg">{d.label}</p>
                  <p className="text-white/80 text-sm">{d.pairs} pairs ({d.pairs * 2} cards)</p>
                </div>
                <span className="ml-auto text-xl">→</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={() => setDifficulty(null)} className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
          <div className="flex-1">
            <h1 className="text-lg font-extrabold">Memory Game — {DIFFICULTY[difficulty].label}</h1>
          </div>
          <button onClick={() => startGame(difficulty)} className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"><RotateCcw size={18} /></button>
        </div>
        {/* Stats bar */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-xl px-3 py-1.5">
            <Zap size={13} className="text-blue-600" />
            <span className="text-xs font-bold text-blue-700">{moves} moves</span>
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
            <Clock size={13} className="text-amber-600" />
            <span className="text-xs font-bold text-amber-700">{fmtTime(seconds)}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-xl px-3 py-1.5">
            <Trophy size={13} className="text-green-600" />
            <span className="text-xs font-bold text-green-700">{matched.size}/{DIFFICULTY[difficulty].pairs}</span>
          </div>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-3 py-4">
        {/* Win screen */}
        <AnimatePresence>
          {gameWon && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-3xl p-6 text-center"
            >
              <div className="text-5xl mb-3">🎉</div>
              <h2 className="text-2xl font-extrabold text-green-700 mb-1">You Won!</h2>
              <p className="font-arabic text-xl text-green-600 mb-3" dir="rtl">مُمْتَاز!</p>
              <div className="flex justify-center gap-6 mb-4">
                <div><p className="text-2xl font-black text-green-700">{moves}</p><p className="text-xs text-muted-foreground">Moves</p></div>
                <div><p className="text-2xl font-black text-green-700">{fmtTime(seconds)}</p><p className="text-xs text-muted-foreground">Time</p></div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => startGame(difficulty)} className="flex-1 bg-green-500 text-white font-bold py-3 rounded-2xl active:scale-95 transition-all">Play Again</button>
                <button onClick={() => setDifficulty(null)} className="flex-1 bg-muted text-foreground font-bold py-3 rounded-2xl active:scale-95 transition-all">Change Level</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Card grid */}
        <div className={`grid ${cols} gap-2`}>
          {cards.map((card) => {
            const face = isFlipped(card.cardId);
            const isMatched = matched.has(card.pairId);
            return (
              <motion.button
                key={card.cardId}
                whileTap={face ? {} : { scale: 0.92 }}
                onClick={() => !face && handleFlip(card)}
                className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-1.5 cursor-pointer transition-all select-none ${
                  isMatched
                    ? "border-green-400 shadow-sm"
                    : face
                    ? "border-primary/50 shadow-sm"
                    : "border-border bg-card hover:border-primary/30"
                }`}
                style={face ? { background: `${card.color}18`, borderColor: isMatched ? "#4ade80" : card.color } : {}}
              >
                <AnimatePresence mode="wait">
                  {face ? (
                    <motion.div
                      key="front"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.15 }}
                      className="flex flex-col items-center gap-0.5 w-full"
                    >
                      {card.type === "english" ? (
                        <>
                          <span className="text-2xl leading-none">{card.emoji}</span>
                          <span className="text-[10px] font-bold text-foreground text-center leading-tight">{card.english}</span>
                          {isMatched && <span className="text-[9px] text-green-600 font-bold">✓ Match!</span>}
                        </>
                      ) : (
                        <>
                          <span className="font-arabic font-black text-center leading-tight" style={{ color: card.color, fontSize: difficulty === "hard" ? "1rem" : "1.1rem" }} dir="rtl">{card.arabic}</span>
                          {isMatched && <span className="text-[9px] text-green-600 font-bold">✓ Match!</span>}
                        </>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="flex items-center justify-center w-full h-full"
                    >
                      <span className="text-2xl opacity-30">⭐</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
