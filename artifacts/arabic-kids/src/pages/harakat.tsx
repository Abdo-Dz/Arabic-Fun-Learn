import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const HARAKAT = [
  {
    id: "fatha",
    name: "Fatha",
    nameAr: "فَتْحَة",
    symbol: "\u064E",
    sound: 'Short "a"',
    soundEx: "like 'a' in 'cat'",
    color: "from-blue-400 to-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    description: 'A small diagonal stroke above the letter. Makes a short "a" sound.',
    words: [
      { arabic: "كَتَبَ", romanized: "kataba", meaning: "He wrote" },
      { arabic: "وَلَد", romanized: "walad", meaning: "Boy" },
      { arabic: "جَبَل", romanized: "jabal", meaning: "Mountain" },
    ],
  },
  {
    id: "kasra",
    name: "Kasra",
    nameAr: "كَسْرَة",
    symbol: "\u0650",
    sound: 'Short "i"',
    soundEx: "like 'i' in 'sit'",
    color: "from-rose-400 to-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    text: "text-rose-800",
    description: 'A small diagonal stroke below the letter. Makes a short "i" sound.',
    words: [
      { arabic: "كِتَاب", romanized: "kitaab", meaning: "Book" },
      { arabic: "بِئْر", romanized: "bi'r", meaning: "Well" },
      { arabic: "مِلْح", romanized: "milh", meaning: "Salt" },
    ],
  },
  {
    id: "damma",
    name: "Damma",
    nameAr: "ضَمَّة",
    symbol: "\u064F",
    sound: 'Short "u"',
    soundEx: "like 'oo' in 'book'",
    color: "from-amber-400 to-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    description: 'A small curl above the letter (like a tiny و). Makes a short "u" sound.',
    words: [
      { arabic: "كُتُب", romanized: "kutub", meaning: "Books" },
      { arabic: "بُيُوت", romanized: "buyoot", meaning: "Houses" },
      { arabic: "قُلُوب", romanized: "quloob", meaning: "Hearts" },
    ],
  },
  {
    id: "sukun",
    name: "Sukun",
    nameAr: "سُكُون",
    symbol: "\u0652",
    sound: "No vowel (silent)",
    soundEx: "the letter sound stops here",
    color: "from-gray-400 to-gray-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    text: "text-gray-700",
    description: "A small circle above the letter. Means the letter has no vowel — it's a 'closed' consonant.",
    words: [
      { arabic: "بَيْت", romanized: "bayt", meaning: "House" },
      { arabic: "كَلْب", romanized: "kalb", meaning: "Dog" },
      { arabic: "قَلْب", romanized: "qalb", meaning: "Heart" },
    ],
  },
  {
    id: "shadda",
    name: "Shadda",
    nameAr: "شَدَّة",
    symbol: "\u0651",
    sound: "Letter is doubled",
    soundEx: "hold the consonant twice as long",
    color: "from-violet-500 to-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
    text: "text-violet-800",
    description: "Looks like a small 'w' above the letter. It doubles the consonant — you say it twice!",
    words: [
      { arabic: "مُدَرِّس", romanized: "mudarris", meaning: "Teacher" },
      { arabic: "شَمَّ", romanized: "shamma", meaning: "He smelled" },
      { arabic: "جَدَّة", romanized: "jaddah", meaning: "Grandmother" },
    ],
  },
  {
    id: "tanwin-fath",
    name: "Tanwin Fath",
    nameAr: "تَنْوِين بِالفَتْح",
    symbol: "\u064B",
    sound: '"an" ending',
    soundEx: "adds '-an' to the end",
    color: "from-teal-400 to-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-200",
    text: "text-teal-800",
    description: 'Two fathas on the last letter of a word add an "an" sound at the end.',
    words: [
      { arabic: "كِتَابًا", romanized: "kitaaban", meaning: "A book (as object)" },
      { arabic: "بَيْتًا", romanized: "baytan", meaning: "A house (as object)" },
      { arabic: "وَلَدًا", romanized: "waladan", meaning: "A boy (as object)" },
    ],
  },
  {
    id: "tanwin-kasr",
    name: "Tanwin Kasr",
    nameAr: "تَنْوِين بِالكَسْر",
    symbol: "\u064D",
    sound: '"in" ending',
    soundEx: "adds '-in' to the end",
    color: "from-pink-400 to-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-200",
    text: "text-pink-800",
    description: 'Two kasras on the last letter add an "in" sound at the end.',
    words: [
      { arabic: "كِتَابٍ", romanized: "kitaabin", meaning: "Of a book" },
      { arabic: "بَيْتٍ", romanized: "baytin", meaning: "Of a house" },
      { arabic: "وَلَدٍ", romanized: "waladin", meaning: "Of a boy" },
    ],
  },
  {
    id: "tanwin-damm",
    name: "Tanwin Damm",
    nameAr: "تَنْوِين بِالضَّمّ",
    symbol: "\u064C",
    sound: '"un" ending',
    soundEx: "adds '-un' to the end",
    color: "from-orange-400 to-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-800",
    description: 'Two dammas on the last letter add an "un" sound at the end.',
    words: [
      { arabic: "كِتَابٌ", romanized: "kitaabun", meaning: "A book (as subject)" },
      { arabic: "بَيْتٌ", romanized: "baytun", meaning: "A house (as subject)" },
      { arabic: "وَلَدٌ", romanized: "waladun", meaning: "A boy (as subject)" },
    ],
  },
];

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

export default function Harakat() {
  const [selected, setSelected] = useState<typeof HARAKAT[0]>(HARAKAT[0]);
  const [demoLetter, setDemoLetter] = useState(ALL_LETTERS[1]); // start on Ba
  const [speaking, setSpeaking] = useState<string | null>(null);

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 1500);
  };

  const demoText = demoLetter.letter + selected.symbol;

  const handleSelectHaraka = (h: typeof HARAKAT[0]) => {
    setSelected(h);
    // Speak the first example word for this haraka — isolated letter+diacritic
    // can mis-fire in TTS (e.g. ا + tanwin says "alif" instead of "-an")
    handleSpeak(h.words[0].arabic, "demo");
  };

  const handleSelectLetter = (l: typeof ALL_LETTERS[0]) => {
    setDemoLetter(l);
    // For the letter picker, use ب as a reliable TTS base when the selected
    // letter is ا (Alef) since Alef+haraka is often mispronounced by TTS
    const base = l.letter === "ا" ? "ب" : l.letter;
    handleSpeak(base + selected.symbol, "demo");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Harakat — Vowel Marks</h1>
          <p className="text-xs text-muted-foreground">الحَرَكَات • Tap any letter or mark to hear it</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Intro */}
        <div className="bg-gradient-to-br from-primary/10 to-teal-50 border border-primary/20 rounded-2xl p-4">
          <p className="font-bold text-sm text-foreground mb-1">What are Harakat?</p>
          <p className="text-xs text-muted-foreground leading-relaxed">Harakat (الحَرَكَات) are small symbols written above or below Arabic letters to show how to pronounce the vowels. Pick any letter below, then tap a vowel mark to hear exactly how that combination sounds!</p>
        </div>

        {/* === LETTER PICKER — all 28 === */}
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">
            Pick a letter — <span className={selected.text}>currently: {demoLetter.name} ({demoLetter.letter})</span>
          </p>
          <div className="overflow-x-auto pb-1" dir="rtl">
            <div className="flex gap-2 w-max">
              {ALL_LETTERS.map((l) => (
                <button
                  key={l.letter}
                  onClick={() => handleSelectLetter(l)}
                  title={l.name}
                  className={`font-arabic text-xl font-bold w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                    demoLetter.letter === l.letter
                      ? `bg-gradient-to-br ${selected.color} text-white shadow-md scale-110`
                      : "bg-muted hover:bg-muted/70 text-foreground"
                  }`}
                >
                  {l.letter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* === HARAKA SELECTOR — 8 marks, tap = select + speak === */}
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">Pick a vowel mark</p>
          <div className="grid grid-cols-4 gap-2">
            {HARAKAT.map((h) => (
              <button
                key={h.id}
                onClick={() => handleSelectHaraka(h)}
                className={`rounded-2xl p-3 flex flex-col items-center gap-1 border-2 transition-all cursor-pointer active:scale-95 ${
                  selected.id === h.id
                    ? `bg-gradient-to-br ${h.color} text-white border-transparent shadow-md`
                    : `${h.bg} ${h.border} hover:shadow-sm`
                }`}
              >
                <span className="font-arabic text-2xl font-black" dir="rtl">
                  {demoLetter.letter}{h.symbol}
                </span>
                <span className={`text-[10px] font-bold leading-tight text-center ${selected.id === h.id ? "text-white/90" : "text-muted-foreground"}`}>
                  {h.name}
                </span>
                <Volume2
                  size={11}
                  className={selected.id === h.id && speaking === "demo" ? "text-white animate-pulse" : selected.id === h.id ? "text-white/60" : "text-muted-foreground/40"}
                />
              </button>
            ))}
          </div>
        </div>

        {/* === DETAIL PANEL === */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`${selected.bg} border-2 ${selected.border} rounded-3xl p-5 space-y-4`}
          >
            <div className="flex items-start gap-4">
              {/* Big interactive demo */}
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={() => handleSpeak(demoText, "demo")}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className={`w-28 h-28 rounded-2xl flex items-center justify-center bg-gradient-to-br ${selected.color} shadow-lg`}>
                    <span className="font-arabic text-7xl font-black text-white drop-shadow" dir="rtl">
                      {demoLetter.letter}{selected.symbol}
                    </span>
                  </div>
                  <span className={`text-xs font-bold ${selected.text} opacity-70 group-hover:opacity-100 transition-opacity`}>
                    {speaking === "demo" ? "🔊 Speaking…" : "Tap to hear →"}
                  </span>
                </button>
                <p className={`text-xs font-semibold ${selected.text} text-center`}>
                  {demoLetter.name} + {selected.name}
                </p>
              </div>

              <div className="flex-1 space-y-1.5 pt-1">
                <p className={`text-2xl font-black ${selected.text}`}>{selected.name}</p>
                <p className={`font-arabic text-base ${selected.text}`} dir="rtl">{selected.nameAr}</p>
                <div className={`inline-block px-2 py-1 rounded-lg bg-white/60 text-xs font-bold ${selected.text}`}>{selected.sound}</div>
                <p className={`text-xs ${selected.text} opacity-80`}>{selected.soundEx}</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{selected.description}</p>
              </div>
            </div>

            {/* Example words */}
            <div>
              <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">Example words</p>
              <div className="space-y-2">
                {selected.words.map((w) => (
                  <button
                    key={w.arabic}
                    onClick={() => handleSpeak(w.arabic, w.arabic)}
                    className="w-full flex items-center gap-3 bg-white/70 border border-white rounded-2xl px-4 py-3 hover:bg-white transition-all cursor-pointer text-left active:scale-[0.98]"
                  >
                    <div className="flex-1 text-right">
                      <span className={`font-arabic text-2xl font-bold ${selected.text}`} dir="rtl">{w.arabic}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground italic">{w.romanized}</p>
                      <p className="text-sm font-semibold text-foreground">{w.meaning}</p>
                    </div>
                    <Volume2 size={14} className={speaking === w.arabic ? `${selected.text} animate-pulse` : "text-muted-foreground/40"} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quick reference */}
        <div className="bg-muted/60 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-3">Quick Reference</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5" dir="rtl">
            {HARAKAT.map((h) => (
              <button
                key={h.id}
                onClick={() => handleSelectHaraka(h)}
                className="flex items-center gap-2 text-left hover:opacity-80 transition-opacity"
              >
                <span className={`font-arabic text-xl font-bold w-10 text-center ${h.text}`} dir="rtl">{demoLetter.letter}{h.symbol}</span>
                <div>
                  <span className="text-sm font-bold text-foreground">{h.name}</span>
                  <span className="text-xs text-muted-foreground block">{h.sound}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
