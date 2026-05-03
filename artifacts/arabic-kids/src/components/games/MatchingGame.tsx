import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface ArabicLetter {
  letter: string;
  name: string;
  nameAr: string;
  transliteration: string;
  exampleWord: string;
  exampleWordAr: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
}

interface MatchingGameProps {
  letters: ArabicLetter[];
  onComplete: (score: number, total: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function MatchingGame({ letters, onComplete }: MatchingGameProps) {
  const [leftItems] = useState(() => shuffle(letters.slice(0, 4)));
  const [rightItems] = useState(() => shuffle(letters.slice(0, 4)));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<[string, string] | null>(null);
  const [score, setScore] = useState(0);

  const total = leftItems.length;

  const handleLeft = (name: string) => {
    if (matched.has(name)) return;
    setSelectedLeft(name);
    if (selectedRight) checkMatch(name, selectedRight);
  };

  const handleRight = (name: string) => {
    if (matched.has(name)) return;
    setSelectedRight(name);
    if (selectedLeft) checkMatch(selectedLeft, name);
  };

  const checkMatch = (left: string, right: string) => {
    if (left === right) {
      const newMatched = new Set([...matched, left]);
      setMatched(newMatched);
      setScore((s) => s + 1);
      setSelectedLeft(null);
      setSelectedRight(null);
      if (newMatched.size === total) {
        setTimeout(() => onComplete(score + 1, total), 600);
      }
    } else {
      setWrongPair([left, right]);
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
        setWrongPair(null);
      }, 700);
    }
  };

  const getLeftStyle = (name: string) => {
    if (matched.has(name)) return "border-green-400 bg-green-50 text-green-700 opacity-60";
    if (wrongPair && wrongPair[0] === name) return "border-red-400 bg-red-50 text-red-600";
    if (selectedLeft === name) return "border-primary bg-primary/10 text-primary scale-105";
    return "border-border bg-card hover:border-primary/50";
  };

  const getRightStyle = (name: string) => {
    if (matched.has(name)) return "border-green-400 bg-green-50 text-green-700 opacity-60";
    if (wrongPair && wrongPair[1] === name) return "border-red-400 bg-red-50 text-red-600";
    if (selectedRight === name) return "border-primary bg-primary/10 text-primary scale-105";
    return "border-border bg-card hover:border-primary/50";
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <p className="text-base font-bold text-muted-foreground">Match each letter to its name!</p>

      {/* Score */}
      <div className="flex items-center gap-2 font-bold text-primary">
        <CheckCircle size={20} />
        {matched.size} / {total} matched
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {/* Left column: Arabic letters */}
        <div className="flex flex-col gap-3">
          {leftItems.map((l) => (
            <motion.button
              key={l.name}
              onClick={() => handleLeft(l.name)}
              disabled={matched.has(l.name)}
              data-testid={`left-${l.name}`}
              whileTap={{ scale: 0.95 }}
              className={`border-2 rounded-2xl p-4 font-arabic text-4xl text-center transition-all ${getLeftStyle(l.name)}`}
              dir="rtl"
            >
              {l.letter}
            </motion.button>
          ))}
        </div>

        {/* Right column: English names */}
        <div className="flex flex-col gap-3">
          {rightItems.map((l) => (
            <motion.button
              key={l.name}
              onClick={() => handleRight(l.name)}
              disabled={matched.has(l.name)}
              data-testid={`right-${l.name}`}
              whileTap={{ scale: 0.95 }}
              className={`border-2 rounded-2xl p-4 font-bold text-sm text-center transition-all ${getRightStyle(l.name)}`}
            >
              {l.name}
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {matched.size === total && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-2 text-green-600 font-extrabold text-xl"
          >
            <CheckCircle size={40} />
            All matched!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
