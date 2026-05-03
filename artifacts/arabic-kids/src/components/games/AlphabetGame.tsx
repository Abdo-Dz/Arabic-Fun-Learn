import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, ChevronRight, ChevronLeft } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import { WORD_ILLUSTRATIONS } from "@/components/illustrations";

interface ArabicLetter {
  letter: string;
  name: string;
  nameAr: string;
  transliteration: string;
  exampleWord: string;
  exampleWordAr: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
}

interface AlphabetGameProps {
  letters: ArabicLetter[];
  onComplete: (score: number, total: number) => void;
}

export function AlphabetGame({ letters, onComplete }: AlphabetGameProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const letter = letters[index];
  const Illustration = WORD_ILLUSTRATIONS[letter.exampleWord];

  const handleSpeak = () => {
    speakArabic(letter.nameAr);
  };

  const handleNext = () => {
    if (index < letters.length - 1) {
      setDirection(1);
      setIndex(index + 1);
    } else {
      onComplete(letters.length, letters.length);
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      setDirection(-1);
      setIndex(index - 1);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Progress dots */}
      <div className="flex gap-2">
        {letters.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${i === index ? "bg-primary scale-125" : i < index ? "bg-primary/40" : "bg-muted-foreground/20"}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 60 }}
          transition={{ type: "spring" as const, stiffness: 280, damping: 26 }}
          className="w-full flex flex-col items-center gap-4"
        >
          {/* Main letter display */}
          <div className="bg-gradient-to-br from-primary/10 to-teal-100 rounded-3xl border-2 border-primary/20 w-full max-w-xs p-6 flex flex-col items-center gap-3">
            <p className="font-arabic text-8xl font-bold text-primary" dir="rtl" style={{ lineHeight: 1.2 }}>
              {letter.letter}
            </p>
            <div className="text-center">
              <p className="text-xl font-extrabold text-foreground">{letter.name}</p>
              <p className="text-sm text-muted-foreground font-semibold">/{letter.transliteration}/</p>
            </div>
          </div>

          {/* Speak button */}
          <button
            onClick={handleSpeak}
            data-testid="btn-speak"
            className="flex items-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-2xl shadow-md hover:bg-primary/90 active:scale-95 transition-all"
          >
            <Volume2 size={20} />
            Hear it
          </button>

          {/* Example word with illustration */}
          <div className="bg-card border border-border rounded-3xl p-5 w-full max-w-xs">
            <p className="text-xs text-muted-foreground font-semibold mb-3 text-center">Example word</p>
            <div className="flex items-center gap-4">
              {/* SVG Illustration */}
              <div className="shrink-0 bg-muted/40 rounded-2xl p-2 flex items-center justify-center w-20 h-20">
                {Illustration ? (
                  <Illustration size={68} />
                ) : (
                  <span className="font-arabic text-4xl text-accent" dir="rtl">{letter.exampleWordAr[0]}</span>
                )}
              </div>
              <div className="flex-1 text-right" dir="rtl">
                <p className="font-arabic text-3xl font-bold text-accent">{letter.exampleWordAr}</p>
                <p className="text-sm font-semibold text-foreground mt-1" dir="ltr">{letter.exampleWord}</p>
              </div>
            </div>
          </div>

          {/* Letter forms */}
          <div className="bg-card border border-border rounded-2xl p-4 w-full max-w-xs">
            <p className="text-xs text-muted-foreground font-semibold mb-3 text-center">Letter forms</p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: "Isolated", value: letter.forms.isolated },
                { label: "Initial", value: letter.forms.initial },
                { label: "Medial", value: letter.forms.medial },
                { label: "Final", value: letter.forms.final },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col items-center gap-1 bg-muted/30 rounded-xl py-2">
                  <span className="font-arabic text-2xl text-foreground" dir="rtl">{value}</span>
                  <span className="text-xs text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center gap-4 w-full max-w-xs">
        <button
          onClick={handlePrev}
          disabled={index === 0}
          data-testid="btn-prev"
          className="flex-1 flex items-center justify-center gap-2 bg-muted text-foreground font-bold px-4 py-3 rounded-2xl disabled:opacity-40 hover:bg-muted/80 active:scale-95 transition-all"
        >
          <ChevronLeft size={20} />
          Back
        </button>
        <button
          onClick={handleNext}
          data-testid="btn-next"
          className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold px-4 py-3 rounded-2xl shadow-md hover:bg-primary/90 active:scale-95 transition-all"
        >
          {index === letters.length - 1 ? "Finish!" : "Next"}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
