import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, RotateCcw, CheckCircle2, XCircle, Zap } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import confetti from "canvas-confetti";

type Question = {
  prompt: string;
  promptAr?: string;
  promptType: "text" | "arabic-letter" | "arabic-word";
  choices: string[];
  correctIndex: number;
  explanation?: string;
};

const QUESTION_POOL: Question[] = [
  // Letters — name recognition
  { prompt: "أ", promptType: "arabic-letter", choices: ["Alef", "Ba", "Ta", "Noon"], correctIndex: 0, explanation: "أَلِف (Alef) is the first letter of the Arabic alphabet." },
  { prompt: "ب", promptType: "arabic-letter", choices: ["Ra", "Ba", "Noon", "Meem"], correctIndex: 1, explanation: "بَاء (Ba) makes the /b/ sound." },
  { prompt: "ت", promptType: "arabic-letter", choices: ["Ba", "Noon", "Ta", "Ya"], correctIndex: 2, explanation: "تَاء (Ta) makes the /t/ sound — like the two dots on top!" },
  { prompt: "ج", promptType: "arabic-letter", choices: ["Ha", "Kha", "Ba", "Jeem"], correctIndex: 3, explanation: "جِيم (Jeem) makes the /j/ sound — like the /j/ in 'jam'." },
  { prompt: "م", promptType: "arabic-letter", choices: ["Seen", "Noon", "Fa", "Meem"], correctIndex: 3, explanation: "مِيم (Meem) makes the /m/ sound." },
  { prompt: "ن", promptType: "arabic-letter", choices: ["Ta", "Ba", "Noon", "Ya"], correctIndex: 2, explanation: "نُون (Noon) makes the /n/ sound — it has one dot on top." },
  { prompt: "س", promptType: "arabic-letter", choices: ["Sheen", "Seen", "Sad", "Zay"], correctIndex: 1, explanation: "سِين (Seen) makes the /s/ sound — its three bumps look like waves!" },
  { prompt: "ش", promptType: "arabic-letter", choices: ["Seen", "Sad", "Sheen", "Tha"], correctIndex: 2, explanation: "شِين (Sheen) makes the /sh/ sound — same shape as Seen but with three dots." },
  { prompt: "ل", promptType: "arabic-letter", choices: ["Alef", "Lam", "Kaf", "Ra"], correctIndex: 1, explanation: "لَام (Lam) makes the /l/ sound." },
  { prompt: "ه", promptType: "arabic-letter", choices: ["Ha", "Waw", "Ya", "Noon"], correctIndex: 0, explanation: "هَاء (Ha) makes the /h/ sound like a breath of air." },
  { prompt: "و", promptType: "arabic-letter", choices: ["Ra", "Dal", "Waw", "Zay"], correctIndex: 2, explanation: "وَاو (Waw) makes the /w/ or /oo/ sound." },
  { prompt: "ي", promptType: "arabic-letter", choices: ["Noon", "Ba", "Ta", "Ya"], correctIndex: 3, explanation: "يَاء (Ya) is the last letter — it makes the /y/ or /ee/ sound." },
  // Sound → letter
  { prompt: "Which letter makes the /r/ sound?", promptType: "text", choices: ["ذ", "ر", "ز", "د"], correctIndex: 1, explanation: "رَاء (Ra) makes the rolled /r/ sound." },
  { prompt: "Which letter makes the /k/ sound?", promptType: "text", choices: ["ق", "ك", "خ", "غ"], correctIndex: 1, explanation: "كَاف (Kaf) makes the /k/ sound." },
  { prompt: "Which letter makes the /f/ sound?", promptType: "text", choices: ["ق", "ب", "ف", "م"], correctIndex: 2, explanation: "فَاء (Fa) makes the /f/ sound." },
  { prompt: "Which letter makes the /q/ sound?", promptType: "text", choices: ["ك", "غ", "خ", "ق"], correctIndex: 3, explanation: "قَاف (Qaf) makes a deep /q/ sound from the back of the throat." },
  // Vocabulary — Arabic → English
  { prompt: "كَلْب", promptAr: "كَلْب", promptType: "arabic-word", choices: ["Cat", "Bird", "Dog", "Horse"], correctIndex: 2, explanation: "كَلْب means 'Dog'." },
  { prompt: "قِطَّة", promptAr: "قِطَّة", promptType: "arabic-word", choices: ["Cat", "Fish", "Rabbit", "Lion"], correctIndex: 0, explanation: "قِطَّة means 'Cat'." },
  { prompt: "شَمْس", promptAr: "شَمْس", promptType: "arabic-word", choices: ["Moon", "Star", "Cloud", "Sun"], correctIndex: 3, explanation: "شَمْس means 'Sun'." },
  { prompt: "قَمَر", promptAr: "قَمَر", promptType: "arabic-word", choices: ["Star", "Moon", "Cloud", "Sky"], correctIndex: 1, explanation: "قَمَر means 'Moon'." },
  { prompt: "مَاء", promptAr: "مَاء", promptType: "arabic-word", choices: ["Milk", "Juice", "Water", "Tea"], correctIndex: 2, explanation: "مَاء means 'Water'." },
  { prompt: "كِتَاب", promptAr: "كِتَاب", promptType: "arabic-word", choices: ["Pen", "Book", "Bag", "School"], correctIndex: 1, explanation: "كِتَاب means 'Book'." },
  { prompt: "أُمّ", promptAr: "أُمّ", promptType: "arabic-word", choices: ["Father", "Sister", "Mother", "Brother"], correctIndex: 2, explanation: "أُمّ means 'Mother'." },
  { prompt: "أَسَد", promptAr: "أَسَد", promptType: "arabic-word", choices: ["Tiger", "Bear", "Elephant", "Lion"], correctIndex: 3, explanation: "أَسَد means 'Lion'." },
  // English → Arabic
  { prompt: "How do you say 'House' in Arabic?", promptType: "text", choices: ["بَيْت", "شَجَرَة", "سَيَّارَة", "قَلَم"], correctIndex: 0, explanation: "بَيْت means 'House'." },
  { prompt: "How do you say 'Red' in Arabic?", promptType: "text", choices: ["أَزْرَق", "أَخْضَر", "أَحْمَر", "أَصْفَر"], correctIndex: 2, explanation: "أَحْمَر means 'Red'." },
  { prompt: "How do you say 'Blue' in Arabic?", promptType: "text", choices: ["أَخْضَر", "أَزْرَق", "أَحْمَر", "أَبْيَض"], correctIndex: 1, explanation: "أَزْرَق means 'Blue'." },
  { prompt: "How do you say 'Tree' in Arabic?", promptType: "text", choices: ["زَهْرَة", "سَمَكَة", "شَجَرَة", "نَجْمَة"], correctIndex: 2, explanation: "شَجَرَة means 'Tree'." },
  { prompt: "How do you say 'School' in Arabic?", promptType: "text", choices: ["بَيْت", "مَدْرَسَة", "مَسْجِد", "حَدِيقَة"], correctIndex: 1, explanation: "مَدْرَسَة means 'School'." },
  // Numbers
  { prompt: "What number is ٣?", promptType: "arabic-word", choices: ["Two", "Five", "Three", "Seven"], correctIndex: 2, explanation: "٣ is Three (ثَلَاثَة) in Arabic." },
  { prompt: "What number is ٧?", promptType: "arabic-word", choices: ["Four", "Nine", "Six", "Seven"], correctIndex: 3, explanation: "٧ is Seven (سَبْعَة) in Arabic." },
  // Culture
  { prompt: "What does 'السَّلَام عَلَيْكُم' mean?", promptType: "arabic-word", choices: ["Goodbye", "Good morning", "Peace be upon you", "Thank you"], correctIndex: 2, explanation: "السَّلَام عَلَيْكُم is the most common Arabic greeting, meaning 'Peace be upon you'." },
  { prompt: "How do you say 'Thank you' in Arabic?", promptType: "text", choices: ["مَرْحَبًا", "شُكْرًا", "مَعَ السَّلَامَة", "عَفْوًا"], correctIndex: 1, explanation: "شُكْرًا means 'Thank you'." },
];

const QUIZ_LENGTH = 10;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type State = "playing" | "answered" | "done";

export default function Quiz() {
  const [questions] = useState(() => shuffle(QUESTION_POOL).slice(0, QUIZ_LENGTH));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [state, setState] = useState<State>("playing");
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const q = questions[current];

  const handleSpeak = useCallback(() => {
    if (q.promptAr) speakArabic(q.promptAr);
    else if (q.promptType === "arabic-letter") speakArabic(q.prompt);
  }, [q]);

  useEffect(() => {
    if (q.promptType !== "text") {
      const t = setTimeout(handleSpeak, 400);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [current, q.promptType, handleSpeak]);

  const handleChoice = (idx: number) => {
    if (state !== "playing") return;
    setSelected(idx);
    setState("answered");
    const correct = idx === q.correctIndex;
    if (correct) setScore((s) => s + 1);
    setAnswers((a) => [...a, correct]);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setState("done");
      const finalScore = score + (selected === q.correctIndex ? 1 : 0);
      if (finalScore >= 8) {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      } else if (finalScore >= 5) {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.5 } });
      }
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setState("playing");
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setState("playing");
    setScore(0);
    setAnswers([]);
  };

  const stars = score >= 9 ? 3 : score >= 6 ? 2 : score >= 4 ? 1 : 0;

  if (state === "done") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
          <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
          <h1 className="text-xl font-extrabold">Quiz Results</h1>
        </header>
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-16 text-center">
          <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" as const, stiffness: 300, damping: 20 }}>
            <div className="text-7xl mb-4">{score >= 9 ? "🏆" : score >= 6 ? "🎉" : score >= 4 ? "😊" : "💪"}</div>
            <h2 className="text-3xl font-black mb-2">{score >= 9 ? "Amazing!" : score >= 6 ? "Well Done!" : score >= 4 ? "Good Try!" : "Keep Practicing!"}</h2>
            <p className="text-muted-foreground mb-6">You got <span className="font-black text-foreground text-xl">{score}</span> out of <span className="font-black text-foreground text-xl">{QUIZ_LENGTH}</span> correct</p>
            <div className="flex justify-center gap-2 mb-8">
              {[1, 2, 3].map((s) => (
                <motion.div key={s} initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: s * 0.15, type: "spring" as const }}>
                  <Star size={40} className={s <= stars ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"} />
                </motion.div>
              ))}
            </div>
            {/* Answer review */}
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {answers.map((correct, i) => (
                <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${correct ? "bg-green-500" : "bg-rose-400"}`}>
                  {i + 1}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
              <button onClick={handleRestart} className="flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-2xl hover:bg-primary/90 active:scale-95 transition-all">
                <RotateCcw size={18} /> Play Again
              </button>
              <Link href="/">
                <button className="w-full flex items-center justify-center gap-2 bg-muted text-foreground font-bold py-3 rounded-2xl hover:bg-muted/80 active:scale-95 transition-all">
                  Back to Home
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div className="flex-1">
          <h1 className="text-xl font-extrabold">Quiz</h1>
          <p className="text-xs text-muted-foreground">Question {current + 1} of {QUIZ_LENGTH}</p>
        </div>
        <div className="flex items-center gap-1.5 bg-yellow-50 border border-yellow-200 rounded-full px-3 py-1.5">
          <Zap size={14} className="text-yellow-500 fill-yellow-400" />
          <span className="text-sm font-bold text-yellow-700">{score}</span>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1.5 bg-muted">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((current) / QUIZ_LENGTH) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className="flex-1 flex flex-col max-w-xl mx-auto w-full px-4 py-6 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col"
          >
            {/* Question */}
            <div className="bg-gradient-to-br from-primary/10 to-teal-50 border-2 border-primary/20 rounded-3xl p-6 mb-6 flex flex-col items-center text-center gap-3">
              {q.promptType === "arabic-letter" ? (
                <button onClick={handleSpeak} className="flex flex-col items-center gap-2 group">
                  <span className="font-arabic text-8xl font-black text-primary leading-none" dir="rtl">{q.prompt}</span>
                  <span className="text-xs text-primary/60 font-semibold group-hover:text-primary transition-colors">Tap to hear →</span>
                </button>
              ) : q.promptType === "arabic-word" ? (
                <button onClick={handleSpeak} className="flex flex-col items-center gap-2 group">
                  <span className="font-arabic text-5xl font-black text-primary" dir="rtl">{q.prompt}</span>
                  {q.promptAr && <span className="text-xs text-primary/60 font-semibold group-hover:text-primary transition-colors">Tap to hear →</span>}
                </button>
              ) : (
                <p className="text-xl font-extrabold text-foreground leading-snug">{q.prompt}</p>
              )}
            </div>

            {/* Choices */}
            <div className="grid grid-cols-2 gap-3">
              {q.choices.map((choice, idx) => {
                const isSelected = selected === idx;
                const isCorrect = idx === q.correctIndex;
                const showResult = state === "answered";
                let bg = "bg-card border-border hover:border-primary/40 hover:bg-primary/5";
                if (showResult && isCorrect) bg = "bg-green-50 border-green-400";
                else if (showResult && isSelected && !isCorrect) bg = "bg-rose-50 border-rose-400";

                return (
                  <motion.button
                    key={idx}
                    onClick={() => handleChoice(idx)}
                    whileTap={state === "playing" ? { scale: 0.95 } : {}}
                    className={`border-2 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all font-bold text-center ${bg} ${state !== "playing" ? "cursor-default" : ""}`}
                  >
                    {showResult && isCorrect && <CheckCircle2 size={20} className="text-green-500" />}
                    {showResult && isSelected && !isCorrect && <XCircle size={20} className="text-rose-500" />}
                    <span className={`font-arabic text-2xl leading-snug ${/[\u0600-\u06FF]/.test(choice) ? "font-arabic" : "font-sans font-bold"}`} dir={/[\u0600-\u06FF]/.test(choice) ? "rtl" : "ltr"}>
                      {choice}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Explanation + Next */}
            <AnimatePresence>
              {state === "answered" && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-3"
                >
                  {q.explanation && (
                    <div className={`rounded-2xl px-4 py-3 border text-sm font-semibold ${selected === q.correctIndex ? "bg-green-50 border-green-200 text-green-800" : "bg-amber-50 border-amber-200 text-amber-800"}`}>
                      {selected === q.correctIndex ? "✅ " : "💡 "}{q.explanation}
                    </div>
                  )}
                  <button
                    onClick={handleNext}
                    className="w-full bg-primary text-white font-extrabold py-4 rounded-2xl hover:bg-primary/90 active:scale-95 transition-all text-lg"
                  >
                    {current + 1 >= QUIZ_LENGTH ? "See Results 🎉" : "Next Question →"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
