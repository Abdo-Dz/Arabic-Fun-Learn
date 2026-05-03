import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

interface ArabicLetter {
  letter: string;
  name: string;
  nameAr: string;
  transliteration: string;
  exampleWord: string;
  exampleWordAr: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
}

interface QuizGameProps {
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

function buildOptions(letters: ArabicLetter[], correct: ArabicLetter): string[] {
  const others = letters.filter((l) => l.name !== correct.name);
  const distractors = shuffle(others).slice(0, 3).map((l) => l.name);
  return shuffle([correct.name, ...distractors]);
}

export function QuizGame({ letters, onComplete }: QuizGameProps) {
  const [questions] = useState(() => shuffle([...letters]));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [options] = useState(() => questions.map((q) => buildOptions(letters, q)));

  const question = questions[index];
  const currentOptions = options[index] ?? [];

  const handleAnswer = (choice: string) => {
    if (selected !== null) return;
    setSelected(choice);
    const isCorrect = choice === question.name;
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
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${((index) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ type: "spring" as const, stiffness: 300, damping: 24 }}
          className="flex flex-col items-center gap-6 w-full"
        >
          <p className="text-base font-bold text-muted-foreground">What letter is this?</p>

          {/* Letter card */}
          <motion.div
            animate={feedback === "correct" ? { scale: [1, 1.15, 1], backgroundColor: ["#fff", "#d1fae5", "#fff"] } : feedback === "wrong" ? { x: [-8, 8, -8, 8, 0] } : {}}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-primary/10 to-teal-50 rounded-3xl border-2 border-primary/20 w-40 h-40 flex items-center justify-center"
          >
            <span className="font-arabic text-7xl text-primary" dir="rtl">{question.letter}</span>
          </motion.div>

          {/* Feedback */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex items-center gap-2 font-bold text-lg ${feedback === "correct" ? "text-green-600" : "text-red-500"}`}
              >
                {feedback === "correct" ? <CheckCircle size={24} /> : <XCircle size={24} />}
                {feedback === "correct" ? "Correct!" : `It was: ${question.name}`}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
            {currentOptions.map((opt) => {
              const isSelected = selected === opt;
              const isCorrect = opt === question.name;
              let cls = "border-2 border-border bg-card text-foreground";
              if (isSelected && feedback === "correct") cls = "border-green-400 bg-green-50 text-green-700";
              if (isSelected && feedback === "wrong") cls = "border-red-400 bg-red-50 text-red-700";
              if (!isSelected && feedback && isCorrect) cls = "border-green-400 bg-green-50 text-green-700";

              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  disabled={selected !== null}
                  data-testid={`option-${opt}`}
                  className={`${cls} rounded-2xl px-4 py-4 font-bold text-lg transition-all active:scale-95 hover:border-primary/50 disabled:cursor-not-allowed`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
