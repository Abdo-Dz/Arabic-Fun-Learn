import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, CheckCircle, XCircle } from "lucide-react";
import { speakArabic } from "@/lib/speech";

interface ArabicLetter {
  letter: string;
  name: string;
  nameAr: string;
  transliteration: string;
  exampleWord: string;
  exampleWordAr: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
}

interface ListeningGameProps {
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

function buildOptions(letters: ArabicLetter[], correct: ArabicLetter): ArabicLetter[] {
  const others = letters.filter((l) => l.name !== correct.name);
  const distractors = shuffle(others).slice(0, 3);
  return shuffle([correct, ...distractors]);
}

export function ListeningGame({ letters, onComplete }: ListeningGameProps) {
  const [questions] = useState(() => shuffle([...letters]));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [options] = useState(() => questions.map((q) => buildOptions(letters, q)));

  const question = questions[index];
  const currentOptions = options[index] ?? [];

  useEffect(() => {
    const timer = setTimeout(() => speakArabic(question.nameAr), 400);
    return () => clearTimeout(timer);
  }, [index, question.nameAr]);

  const handleAnswer = (name: string) => {
    if (selected !== null) return;
    setSelected(name);
    const isCorrect = name === question.name;
    setFeedback(isCorrect ? "correct" : "wrong");
    if (isCorrect) setScore((s) => s + 1);

    setTimeout(() => {
      if (index < questions.length - 1) {
        setIndex((i) => i + 1);
        setSelected(null);
        setFeedback(null);
      } else {
        onComplete(isCorrect ? score + 1 : score, questions.length);
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Progress */}
      <div className="w-full flex items-center justify-between text-sm text-muted-foreground font-semibold">
        <span>{index + 1} / {questions.length}</span>
        <span className="text-primary font-bold">{score} correct</span>
      </div>
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ type: "spring" as const, stiffness: 280, damping: 24 }}
          className="flex flex-col items-center gap-6 w-full"
        >
          <p className="text-base font-bold text-muted-foreground">Listen and find the letter!</p>

          {/* Play sound button */}
          <motion.button
            onClick={() => speakArabic(question.nameAr)}
            whileTap={{ scale: 0.9 }}
            data-testid="btn-listen"
            className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-teal-500 text-white flex flex-col items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-opacity"
          >
            <Volume2 size={36} />
            <span className="text-xs font-bold">Tap to hear</span>
          </motion.button>

          {/* Feedback */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className={`flex items-center gap-2 font-bold text-lg ${feedback === "correct" ? "text-green-600" : "text-red-500"}`}
              >
                {feedback === "correct" ? <CheckCircle size={24} /> : <XCircle size={24} />}
                {feedback === "correct" ? "Great job!" : `It was: ${question.letter}`}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Letter options */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
            {currentOptions.map((opt) => {
              const isSelected = selected === opt.name;
              const isCorrect = opt.name === question.name;
              let cls = "border-2 border-border bg-card";
              if (isSelected && feedback === "correct") cls = "border-green-400 bg-green-50";
              if (isSelected && feedback === "wrong") cls = "border-red-400 bg-red-50";
              if (!isSelected && feedback && isCorrect) cls = "border-green-400 bg-green-50";

              return (
                <button
                  key={opt.name}
                  onClick={() => handleAnswer(opt.name)}
                  disabled={selected !== null}
                  data-testid={`option-letter-${opt.name}`}
                  className={`${cls} rounded-2xl p-6 font-arabic text-5xl text-center text-primary transition-all active:scale-95 disabled:cursor-not-allowed`}
                  dir="rtl"
                >
                  {opt.letter}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
