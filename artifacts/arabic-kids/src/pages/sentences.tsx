import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2, ChevronDown, ChevronUp } from "lucide-react";
import { speakArabic } from "@/lib/speech";

type Sentence = {
  arabic: string;
  english: string;
  romanized: string;
  emoji: string;
  words: { arabic: string; english: string }[];
  tip?: string;
};

const CATEGORIES: { title: string; titleAr: string; color: string; emoji: string; sentences: Sentence[] }[] = [
  {
    title: "Introducing Yourself",
    titleAr: "تعريف النفس",
    color: "from-teal-500 to-cyan-500",
    emoji: "👋",
    sentences: [
      {
        arabic: "اسْمِي ...",
        english: "My name is ...",
        romanized: "Ismī ...",
        emoji: "😊",
        words: [{ arabic: "اسْمِي", english: "My name" }],
        tip: "Fill in your name after اسْمِي — e.g. اسْمِي سَارَة",
      },
      {
        arabic: "عُمْرِي ... سَنَوَات",
        english: "I am ... years old",
        romanized: "ʿUmrī ... sanawāt",
        emoji: "🎂",
        words: [
          { arabic: "عُمْرِي", english: "My age" },
          { arabic: "سَنَوَات", english: "years" },
        ],
        tip: "Put a number in the middle, e.g. عُمْرِي سَبْع سَنَوَات (I am seven years old)",
      },
      {
        arabic: "أَنَا مِن ...",
        english: "I am from ...",
        romanized: "Anā min ...",
        emoji: "🌍",
        words: [
          { arabic: "أَنَا", english: "I" },
          { arabic: "مِن", english: "from" },
        ],
      },
      {
        arabic: "يَسْعَدُنِي مَعْرِفَتُك",
        english: "Nice to meet you",
        romanized: "Yasʿudunī maʿrifatuk",
        emoji: "🤝",
        words: [
          { arabic: "يَسْعَدُنِي", english: "it makes me happy" },
          { arabic: "مَعْرِفَتُك", english: "knowing you" },
        ],
      },
    ],
  },
  {
    title: "Feelings & Emotions",
    titleAr: "المشاعر",
    color: "from-rose-400 to-pink-500",
    emoji: "💖",
    sentences: [
      {
        arabic: "أَنَا سَعِيد",
        english: "I am happy",
        romanized: "Anā saʿīd",
        emoji: "😄",
        words: [
          { arabic: "أَنَا", english: "I" },
          { arabic: "سَعِيد", english: "happy" },
        ],
        tip: "For a girl, say سَعِيدَة instead",
      },
      {
        arabic: "أَنَا جَائِع",
        english: "I am hungry",
        romanized: "Anā jāʾiʿ",
        emoji: "🍽️",
        words: [
          { arabic: "أَنَا", english: "I" },
          { arabic: "جَائِع", english: "hungry" },
        ],
      },
      {
        arabic: "أَنَا مُتْعَب",
        english: "I am tired",
        romanized: "Anā mutʿab",
        emoji: "😴",
        words: [
          { arabic: "أَنَا", english: "I" },
          { arabic: "مُتْعَب", english: "tired" },
        ],
      },
      {
        arabic: "أَنَا أُحِبُّك",
        english: "I love you",
        romanized: "Anā uḥibbuk",
        emoji: "❤️",
        words: [
          { arabic: "أَنَا", english: "I" },
          { arabic: "أُحِبُّ", english: "love" },
          { arabic: "ك", english: "you" },
        ],
      },
    ],
  },
  {
    title: "Asking Questions",
    titleAr: "الأسئلة",
    color: "from-violet-500 to-purple-600",
    emoji: "❓",
    sentences: [
      {
        arabic: "مَا اسْمُك؟",
        english: "What is your name?",
        romanized: "Mā ismuk?",
        emoji: "🙋",
        words: [
          { arabic: "مَا", english: "what" },
          { arabic: "اسْمُك", english: "your name" },
        ],
      },
      {
        arabic: "أَيْنَ ...؟",
        english: "Where is ...?",
        romanized: "Ayna ...?",
        emoji: "📍",
        words: [{ arabic: "أَيْنَ", english: "where" }],
        tip: "e.g. أَيْنَ الكِتَاب؟ (Where is the book?)",
      },
      {
        arabic: "مَاذَا تُرِيد؟",
        english: "What do you want?",
        romanized: "Mādhā turīd?",
        emoji: "🤔",
        words: [
          { arabic: "مَاذَا", english: "what" },
          { arabic: "تُرِيد", english: "do you want" },
        ],
      },
      {
        arabic: "كَمْ عُمْرُك؟",
        english: "How old are you?",
        romanized: "Kam ʿumruk?",
        emoji: "🎈",
        words: [
          { arabic: "كَمْ", english: "how many" },
          { arabic: "عُمْرُك", english: "your age" },
        ],
      },
    ],
  },
  {
    title: "Everyday Phrases",
    titleAr: "عبارات يومية",
    color: "from-amber-400 to-orange-500",
    emoji: "🌟",
    sentences: [
      {
        arabic: "أُرِيد مَاء مِن فَضْلِك",
        english: "I want water, please",
        romanized: "Urīd māʾ min faḍlik",
        emoji: "💧",
        words: [
          { arabic: "أُرِيد", english: "I want" },
          { arabic: "مَاء", english: "water" },
          { arabic: "مِن فَضْلِك", english: "please" },
        ],
      },
      {
        arabic: "هَذَا جَمِيل",
        english: "This is beautiful",
        romanized: "Hādhā jamīl",
        emoji: "🌸",
        words: [
          { arabic: "هَذَا", english: "this" },
          { arabic: "جَمِيل", english: "beautiful" },
        ],
      },
      {
        arabic: "لَا أَعْرِف",
        english: "I don't know",
        romanized: "Lā aʿrif",
        emoji: "🤷",
        words: [
          { arabic: "لَا", english: "no / not" },
          { arabic: "أَعْرِف", english: "I know" },
        ],
      },
      {
        arabic: "مَعَ السَّلَامَة",
        english: "Goodbye",
        romanized: "Maʿa s-salāma",
        emoji: "👋",
        words: [
          { arabic: "مَعَ", english: "with" },
          { arabic: "السَّلَامَة", english: "safety/peace" },
        ],
        tip: "Literally 'go with safety' — a warm farewell",
      },
    ],
  },
];

function SentenceCard({ s, color }: { s: Sentence; color: string }) {
  const [expanded, setExpanded] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = () => {
    setSpeaking(true);
    speakArabic(s.arabic);
    setTimeout(() => setSpeaking(false), 2000);
  };

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* Main row */}
      <div className="flex items-center gap-3 p-4">
        <span className="text-2xl shrink-0">{s.emoji}</span>
        <div className="flex-1 min-w-0">
          <p className="font-arabic text-2xl font-bold text-foreground text-right" dir="rtl">{s.arabic}</p>
          <p className="text-sm font-semibold text-muted-foreground mt-0.5">{s.english}</p>
          <p className="text-xs text-muted-foreground/70 italic">{s.romanized}</p>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={handleSpeak}
            className={`p-2 rounded-xl transition-all ${speaking ? "bg-primary text-white" : "bg-muted hover:bg-primary/10"}`}
          >
            <Volume2 size={15} className={speaking ? "animate-pulse text-white" : "text-primary"} />
          </button>
          <button
            onClick={() => setExpanded((e) => !e)}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-all"
          >
            {expanded ? <ChevronUp size={15} className="text-muted-foreground" /> : <ChevronDown size={15} className="text-muted-foreground" />}
          </button>
        </div>
      </div>

      {/* Expanded breakdown */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`border-t border-border bg-gradient-to-r ${color} bg-opacity-10 p-4 space-y-2`} style={{ background: "rgba(0,0,0,0.02)" }}>
              <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">Word breakdown</p>
              <div className="flex flex-wrap gap-2 justify-end" dir="rtl">
                {s.words.map((w, i) => (
                  <div key={i} className="bg-white border border-border rounded-xl px-3 py-2 text-center min-w-[72px]">
                    <p className="font-arabic text-lg font-bold text-foreground">{w.arabic}</p>
                    <p className="text-xs text-muted-foreground font-semibold" dir="ltr">{w.english}</p>
                  </div>
                ))}
              </div>
              {s.tip && (
                <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
                  <p className="text-xs text-amber-800 font-semibold">💡 {s.tip}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Sentences() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Simple Sentences</h1>
          <p className="text-xs text-muted-foreground">جُمَل بَسِيطَة • Tap ↓ to see word-by-word breakdown</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-8">
        {CATEGORIES.map((cat) => (
          <div key={cat.title}>
            <div className={`bg-gradient-to-r ${cat.color} rounded-2xl px-4 py-3 flex items-center gap-3 mb-3`}>
              <span className="text-xl">{cat.emoji}</span>
              <div>
                <p className="font-extrabold text-white">{cat.title}</p>
                <p className="font-arabic text-sm text-white/80" dir="rtl">{cat.titleAr}</p>
              </div>
            </div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
              className="space-y-2"
            >
              {cat.sentences.map((s, i) => (
                <motion.div
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 22 } } }}
                >
                  <SentenceCard s={s} color={cat.color} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
