import { useState, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, RotateCcw, ChevronLeft, ChevronRight, Volume2, Shuffle } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import { WORD_ILLUSTRATIONS } from "@/components/illustrations";

const ALL_LETTERS = [
  { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد" },
  { letter: "ب", name: "Ba", nameAr: "بَاء", transliteration: "b", exampleWord: "House", exampleWordAr: "بَيْت" },
  { letter: "ت", name: "Ta", nameAr: "تَاء", transliteration: "t", exampleWord: "Apple", exampleWordAr: "تُفَّاحَة" },
  { letter: "ث", name: "Tha", nameAr: "ثَاء", transliteration: "th", exampleWord: "Snake", exampleWordAr: "ثُعْبَان" },
  { letter: "ج", name: "Jeem", nameAr: "جِيم", transliteration: "j", exampleWord: "Camel", exampleWordAr: "جَمَل" },
  { letter: "ح", name: "Ha", nameAr: "حَاء", transliteration: "h", exampleWord: "Horse", exampleWordAr: "حِصَان" },
  { letter: "خ", name: "Kha", nameAr: "خَاء", transliteration: "kh", exampleWord: "Map", exampleWordAr: "خَرِيطَة" },
  { letter: "د", name: "Dal", nameAr: "دَال", transliteration: "d", exampleWord: "Bear", exampleWordAr: "دُبّ" },
  { letter: "ذ", name: "Dhal", nameAr: "ذَال", transliteration: "dh", exampleWord: "Tail", exampleWordAr: "ذَيْل" },
  { letter: "ر", name: "Ra", nameAr: "رَاء", transliteration: "r", exampleWord: "Head", exampleWordAr: "رَأْس" },
  { letter: "ز", name: "Zay", nameAr: "زَاي", transliteration: "z", exampleWord: "Flower", exampleWordAr: "زَهْرَة" },
  { letter: "س", name: "Seen", nameAr: "سِين", transliteration: "s", exampleWord: "Fish", exampleWordAr: "سَمَكَة" },
  { letter: "ش", name: "Shin", nameAr: "شِين", transliteration: "sh", exampleWord: "Tree", exampleWordAr: "شَجَرَة" },
  { letter: "ص", name: "Sad", nameAr: "صَاد", transliteration: "s*", exampleWord: "Soap", exampleWordAr: "صَابُون" },
  { letter: "ض", name: "Dad", nameAr: "ضَاد", transliteration: "d*", exampleWord: "Frog", exampleWordAr: "ضِفْدَع" },
  { letter: "ط", name: "Ta (emp.)", nameAr: "طَاء", transliteration: "t*", exampleWord: "Table", exampleWordAr: "طَاوِلَة" },
  { letter: "ظ", name: "Dha", nameAr: "ظَاء", transliteration: "dh*", exampleWord: "Shadow", exampleWordAr: "ظِل" },
  { letter: "ع", name: "Ayn", nameAr: "عَيْن", transliteration: "'a", exampleWord: "Eye", exampleWordAr: "عَيْن" },
  { letter: "غ", name: "Ghayn", nameAr: "غَيْن", transliteration: "gh", exampleWord: "Cloud", exampleWordAr: "غَيْمَة" },
  { letter: "ف", name: "Fa", nameAr: "فَاء", transliteration: "f", exampleWord: "Mouse", exampleWordAr: "فَأْر" },
  { letter: "ق", name: "Qaf", nameAr: "قَاف", transliteration: "q", exampleWord: "Moon", exampleWordAr: "قَمَر" },
  { letter: "ك", name: "Kaf", nameAr: "كَاف", transliteration: "k", exampleWord: "Dog", exampleWordAr: "كَلْب" },
  { letter: "ل", name: "Lam", nameAr: "لَام", transliteration: "l", exampleWord: "Toy", exampleWordAr: "لُعْبَة" },
  { letter: "م", name: "Meem", nameAr: "مِيم", transliteration: "m", exampleWord: "Water", exampleWordAr: "مَاء" },
  { letter: "ن", name: "Noon", nameAr: "نُون", transliteration: "n", exampleWord: "Star", exampleWordAr: "نَجْمَة" },
  { letter: "ه", name: "Ha (end)", nameAr: "هَاء", transliteration: "h", exampleWord: "Gift", exampleWordAr: "هَدِيَّة" },
  { letter: "و", name: "Waw", nameAr: "وَاو", transliteration: "w", exampleWord: "Rose", exampleWordAr: "وَرْدَة" },
  { letter: "ي", name: "Ya", nameAr: "يَاء", transliteration: "y", exampleWord: "Hand", exampleWordAr: "يَد" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards() {
  const [deck, setDeck] = useState(ALL_LETTERS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [direction, setDirection] = useState(1);

  const card = deck[index];
  const Illustration = WORD_ILLUSTRATIONS[card.exampleWord];

  const handleFlip = useCallback(() => {
    setFlipped((f) => !f);
    if (!flipped) speakArabic(card.nameAr);
  }, [flipped, card.nameAr]);

  const handleNext = () => {
    if (index < deck.length - 1) {
      setDirection(1);
      setIndex((i) => i + 1);
      setFlipped(false);
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      setDirection(-1);
      setIndex((i) => i - 1);
      setFlipped(false);
    }
  };

  const handleShuffle = () => {
    setDeck(shuffle(ALL_LETTERS));
    setIndex(0);
    setFlipped(false);
  };

  const handleReset = () => {
    setDeck(ALL_LETTERS);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/" data-testid="link-back-home">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft size={20} />
          </button>
        </Link>
        <div className="flex-1">
          <h1 className="text-xl font-extrabold">Flashcards</h1>
          <p className="text-xs text-muted-foreground">{index + 1} of {deck.length} • All 28 letters</p>
        </div>
        <button onClick={handleShuffle} data-testid="btn-shuffle" className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground" title="Shuffle">
          <Shuffle size={18} />
        </button>
        <button onClick={handleReset} data-testid="btn-reset" className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground" title="Reset">
          <RotateCcw size={18} />
        </button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-6">
        {/* Progress bar */}
        <div className="w-full max-w-sm h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${((index + 1) / deck.length) * 100}%` }} />
        </div>

        {/* Dot progress */}
        <div className="flex gap-1 flex-wrap justify-center max-w-sm">
          {deck.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === index ? "bg-primary scale-125" : i < index ? "bg-primary/40" : "bg-muted-foreground/20"}`} />
          ))}
        </div>

        <p className="text-xs text-muted-foreground font-semibold">
          {flipped ? "Tap card to see the letter" : "Tap card to reveal"}
        </p>

        {/* Flashcard */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${index}-${deck[index].letter}`}
            custom={direction}
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 80 }}
            transition={{ type: "spring" as const, stiffness: 280, damping: 26 }}
            className="w-full max-w-sm"
          >
            <motion.div
              onClick={handleFlip}
              data-testid="btn-flip-card"
              whileTap={{ scale: 0.97 }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleFlip()}
              className="w-full cursor-pointer"
              style={{ perspective: "1000px" }}
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformStyle: "preserve-3d", position: "relative", height: "340px" }}
              >
                {/* Front — Arabic letter */}
                <div
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  className="absolute inset-0 bg-gradient-to-br from-primary/15 to-teal-100 border-2 border-primary/30 rounded-3xl flex flex-col items-center justify-center gap-4 shadow-lg"
                >
                  <span className="font-arabic text-[7rem] text-primary font-bold leading-none" dir="rtl">{card.letter}</span>
                  <p className="text-muted-foreground font-semibold text-sm">Tap to reveal name</p>
                </div>

                {/* Back — name + illustration */}
                <div
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  className="absolute inset-0 bg-gradient-to-br from-accent/10 to-orange-50 border-2 border-accent/30 rounded-3xl flex flex-col items-center justify-center gap-4 shadow-lg px-6"
                >
                  <div className="bg-white/60 rounded-2xl p-3 w-24 h-24 flex items-center justify-center">
                    {Illustration ? <Illustration size={80} /> : <span className="font-arabic text-4xl text-accent" dir="rtl">{card.exampleWordAr[0]}</span>}
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-extrabold text-foreground">{card.name}</p>
                    <p className="font-arabic text-xl text-muted-foreground mt-1" dir="rtl">{card.nameAr}</p>
                    <p className="text-base text-muted-foreground mt-0.5">/{card.transliteration}/</p>
                  </div>
                  <div className="bg-white/60 rounded-2xl px-5 py-2.5 flex items-center gap-3 w-full">
                    <div className="flex-1 text-right" dir="rtl">
                      <p className="font-arabic text-xl font-bold text-accent">{card.exampleWordAr}</p>
                      <p className="text-sm font-semibold text-muted-foreground" dir="ltr">{card.exampleWord}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); speakArabic(card.exampleWordAr); }}
                      data-testid="btn-speak-example"
                      className="shrink-0 bg-primary text-white p-2 rounded-xl hover:bg-primary/90 active:scale-95 transition-all"
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center gap-4 w-full max-w-sm">
          <button onClick={handlePrev} disabled={index === 0} data-testid="btn-prev-card" className="flex-1 flex items-center justify-center gap-2 bg-muted text-foreground font-bold px-5 py-3.5 rounded-2xl disabled:opacity-40 hover:bg-muted/80 active:scale-95 transition-all">
            <ChevronLeft size={20} /> Prev
          </button>
          <button onClick={handleNext} disabled={index === deck.length - 1} data-testid="btn-next-card" className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold px-5 py-3.5 rounded-2xl shadow-md disabled:opacity-40 hover:bg-primary/90 active:scale-95 transition-all">
            Next <ChevronRight size={20} />
          </button>
        </div>

        {index === deck.length - 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-lg font-extrabold text-primary mb-2">You finished all 28 letters!</p>
            <button onClick={handleShuffle} className="bg-accent text-white font-bold px-6 py-3 rounded-2xl shadow-md hover:bg-accent/90 active:scale-95 transition-all">
              Shuffle & go again
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
