import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Volume2, ArrowRight } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const ALL_LETTERS = [
  { letter: "ا", name: "Alef" },
  { letter: "ب", name: "Ba" },
  { letter: "ت", name: "Ta" },
  { letter: "ث", name: "Tha" },
  { letter: "ج", name: "Jim" },
  { letter: "ح", name: "Ha" },
  { letter: "خ", name: "Kha" },
  { letter: "د", name: "Dal" },
  { letter: "ذ", name: "Dhal" },
  { letter: "ر", name: "Ra" },
  { letter: "ز", name: "Zay" },
  { letter: "س", name: "Seen" },
  { letter: "ش", name: "Sheen" },
  { letter: "ص", name: "Sad" },
  { letter: "ض", name: "Dad" },
  { letter: "ط", name: "Ta'" },
  { letter: "ظ", name: "Dha'" },
  { letter: "ع", name: "Ain" },
  { letter: "غ", name: "Ghain" },
  { letter: "ف", name: "Fa" },
  { letter: "ق", name: "Qaf" },
  { letter: "ك", name: "Kaf" },
  { letter: "ل", name: "Lam" },
  { letter: "م", name: "Meem" },
  { letter: "ن", name: "Nun" },
  { letter: "ه", name: "Ha'" },
  { letter: "و", name: "Waw" },
  { letter: "ي", name: "Ya" },
];

// Each madd type defines which short haraka it extends and which letter follows
const MADD_TYPES = [
  {
    id: "alif",
    name: "Alif Madd",
    nameAr: "الِف الْمَدّ",
    maddLetter: "ا",
    longVowel: "aa (long)",
    shortHaraka: "\u064E", // fatha
    shortHarakaName: "Fatha (short a)",
    longSound: "long aa",
    color: "from-blue-400 to-indigo-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    description: "When a فَتْحَة (short 'a') is followed by ا (Alif), it stretches into a long 'aa' sound — like saying 'a' for twice as long.",
    words: [
      { arabic: "بَاب", romanized: "baab", meaning: "Door", hasLong: true },
      { arabic: "كِتَاب", romanized: "kitaab", meaning: "Book", hasLong: true },
      { arabic: "سَمَاء", romanized: "samaa'", meaning: "Sky", hasLong: true },
      { arabic: "مَاء", romanized: "maa'", meaning: "Water", hasLong: true },
      { arabic: "قَمَر", romanized: "qamar", meaning: "Moon (no madd)", hasLong: false },
      { arabic: "نَجْمَة", romanized: "najma", meaning: "Star (no madd)", hasLong: false },
    ],
  },
  {
    id: "waw",
    name: "Waw Madd",
    nameAr: "وَاو الْمَدّ",
    maddLetter: "و",
    longVowel: "oo (long)",
    shortHaraka: "\u064F", // damma
    shortHarakaName: "Damma (short u)",
    longSound: "long oo",
    color: "from-amber-400 to-orange-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    description: "When a ضَمَّة (short 'u') is followed by و (Waw), it stretches into a long 'oo' sound — like 'oo' in 'moon'.",
    words: [
      { arabic: "نُور", romanized: "noor", meaning: "Light", hasLong: true },
      { arabic: "يُوم", romanized: "yoom", meaning: "Day", hasLong: true },
      { arabic: "طُور", romanized: "toor", meaning: "Mount Sinai", hasLong: true },
      { arabic: "كُوب", romanized: "koob", meaning: "Cup", hasLong: true },
      { arabic: "كَلْب", romanized: "kalb", meaning: "Dog (no madd)", hasLong: false },
      { arabic: "قَمَر", romanized: "qamar", meaning: "Moon (no madd)", hasLong: false },
    ],
  },
  {
    id: "ya",
    name: "Ya Madd",
    nameAr: "يَاء الْمَدّ",
    maddLetter: "ي",
    longVowel: "ee (long)",
    shortHaraka: "\u0650", // kasra
    shortHarakaName: "Kasra (short i)",
    longSound: "long ee",
    color: "from-rose-400 to-pink-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    text: "text-rose-800",
    description: "When a كَسْرَة (short 'i') is followed by ي (Ya), it stretches into a long 'ee' sound — like 'ee' in 'tree'.",
    words: [
      { arabic: "كَرِيم", romanized: "kareem", meaning: "Generous", hasLong: true },
      { arabic: "طَوِيل", romanized: "taweel", meaning: "Tall/Long", hasLong: true },
      { arabic: "جَمِيل", romanized: "jameel", meaning: "Beautiful", hasLong: true },
      { arabic: "رِيح", romanized: "reeh", meaning: "Wind", hasLong: true },
      { arabic: "بَاب", romanized: "baab", meaning: "Door (no ya madd)", hasLong: false },
      { arabic: "كَلْب", romanized: "kalb", meaning: "Dog (no ya madd)", hasLong: false },
    ],
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 22 } },
};

export default function Madd() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState(MADD_TYPES[0].id);
  const [demoLetter, setDemoLetter] = useState(ALL_LETTERS[1]); // start on Ba

  const madd = MADD_TYPES.find((m) => m.id === activeTab)!;

  // Dynamic short/long forms for the selected letter
  const shortForm = demoLetter.letter + madd.shortHaraka;
  const longForm = demoLetter.letter + madd.shortHaraka + madd.maddLetter;

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const handleSelectLetter = (l: typeof ALL_LETTERS[0]) => {
    setDemoLetter(l);
    // Immediately speak the short form with the new letter
    handleSpeak(l.letter + madd.shortHaraka, "short");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Long Vowels — Ḥurūf al-Madd</h1>
          <p className="text-xs text-muted-foreground">حُرُوف الْمَدّ • Tap any letter to hear it long and short</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Intro */}
        <div className="bg-gradient-to-br from-primary/10 to-teal-50 border border-primary/20 rounded-2xl p-4">
          <p className="font-bold text-sm mb-1">What are Ḥurūf al-Madd?</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Ḥurūf al-Madd (حُرُوف الْمَدّ) are three letters — <strong className="font-arabic" dir="rtl">ا و ي</strong> — that stretch a short vowel into a long one. Pick any letter below and choose a long vowel type to hear the short vs. long comparison!
          </p>
        </div>

        {/* Madd type tabs */}
        <div className="flex gap-2">
          {MADD_TYPES.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveTab(m.id)}
              className={`flex-1 rounded-2xl py-2.5 px-3 text-xs font-bold transition-all ${activeTab === m.id ? `bg-gradient-to-r ${m.color} text-white shadow-sm` : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              <span className="font-arabic text-base" dir="rtl">{m.maddLetter}</span> {m.name}
            </button>
          ))}
        </div>

        {/* === LETTER PICKER — all 28 === */}
        <div className={`${madd.bg} border-2 ${madd.border} rounded-2xl p-3`}>
          <p className={`text-xs font-extrabold uppercase tracking-wide ${madd.text} mb-2`}>
            Pick a letter — <span className="font-arabic" dir="rtl">{demoLetter.letter}</span> {demoLetter.name}
          </p>
          <div className="overflow-x-auto pb-1">
            <div className="flex gap-1.5 w-max" dir="rtl">
              {ALL_LETTERS.map((l) => (
                <button
                  key={l.letter}
                  onClick={() => handleSelectLetter(l)}
                  title={l.name}
                  className={`font-arabic text-xl font-bold w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all active:scale-95 ${
                    demoLetter.letter === l.letter
                      ? `bg-gradient-to-br ${madd.color} text-white shadow-md scale-110`
                      : "bg-white/80 hover:bg-white text-foreground"
                  }`}
                >
                  {l.letter}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          {/* Short vs Long comparison */}
          <div className={`${madd.bg} border-2 ${madd.border} rounded-3xl p-5`}>
            <p className={`text-xs font-extrabold uppercase tracking-wide ${madd.text} mb-4`}>
              Short vs Long — <span className="font-arabic" dir="rtl">{demoLetter.letter}</span> ({demoLetter.name})
            </p>
            <div className="flex items-center justify-center gap-4">
              {/* Short */}
              <button
                onClick={() => handleSpeak(shortForm, "short")}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="bg-white/60 rounded-2xl w-28 h-24 flex items-center justify-center border-2 border-white hover:border-current transition-colors">
                  <span className={`font-arabic text-6xl font-black ${madd.text}`} dir="rtl">{shortForm}</span>
                </div>
                <span className={`text-xs font-bold ${madd.text}`}>{madd.shortHarakaName}</span>
                <Volume2 size={14} className={speaking === "short" ? `${madd.text} animate-pulse` : "text-muted-foreground/50"} />
              </button>

              <div className="flex flex-col items-center gap-1 px-2">
                <ArrowRight size={20} className={madd.text} />
                <span className={`font-arabic text-xl font-black ${madd.text}`} dir="rtl">{madd.maddLetter}</span>
                <span className={`text-[10px] font-bold ${madd.text} text-center`}>adds length</span>
              </div>

              {/* Long */}
              <button
                onClick={() => handleSpeak(longForm, "long")}
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`bg-gradient-to-br ${madd.color} rounded-2xl w-28 h-24 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow`}>
                  <span className="font-arabic text-5xl font-black text-white" dir="rtl">{longForm}</span>
                </div>
                <span className={`text-xs font-bold ${madd.text}`}>{madd.longSound}</span>
                <Volume2 size={14} className={speaking === "long" ? `${madd.text} animate-pulse` : "text-muted-foreground/50"} />
              </button>
            </div>

            <div className="mt-4 bg-white/60 rounded-2xl p-3">
              <p className={`text-xs ${madd.text} leading-relaxed`}>{madd.description}</p>
            </div>
          </div>

          {/* Words with this madd */}
          <div>
            <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">Words with {madd.name}</p>
            <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 gap-2">
              {madd.words.map((w) => (
                <motion.button
                  key={w.arabic}
                  variants={item}
                  onClick={() => handleSpeak(w.arabic, w.arabic)}
                  whileTap={{ scale: 0.95 }}
                  className={`bg-card border-2 rounded-2xl p-3 flex flex-col items-start gap-1 cursor-pointer transition-all text-left ${
                    speaking === w.arabic ? `${madd.border} ${madd.bg}` : "border-border hover:border-primary/30"
                  } ${!w.hasLong ? "opacity-55" : ""}`}
                >
                  <p className={`font-arabic text-2xl font-bold w-full text-right ${w.hasLong ? madd.text : "text-muted-foreground"}`} dir="rtl">
                    {w.arabic}
                  </p>
                  <p className="text-xs text-muted-foreground italic">{w.romanized}</p>
                  <p className="text-sm font-semibold text-foreground">{w.meaning}</p>
                  <Volume2 size={12} className={speaking === w.arabic ? `${madd.text} animate-pulse` : "text-muted-foreground/40"} />
                </motion.button>
              ))}
            </motion.div>
            <p className="text-xs text-muted-foreground mt-2 text-center">Faded words have no {madd.name} — can you hear the difference?</p>
          </div>

          {/* Summary table */}
          <div className="bg-muted/50 rounded-2xl p-4">
            <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-3">All Three Long Vowels</p>
            <div className="space-y-2">
              {MADD_TYPES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActiveTab(m.id)}
                  className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all text-left ${activeTab === m.id ? `${m.bg} border ${m.border}` : "hover:bg-muted"}`}
                >
                  <span className={`font-arabic text-2xl font-bold w-10 text-center ${m.text}`} dir="rtl">{m.maddLetter}</span>
                  <div className="flex-1">
                    <span className="text-sm font-bold text-foreground">{m.name}</span>
                    <span className="text-xs text-muted-foreground block">→ {m.longVowel}</span>
                  </div>
                  <span className="font-arabic text-base font-bold text-muted-foreground" dir="rtl">
                    {demoLetter.letter}{m.shortHaraka}{m.maddLetter}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
