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
    symbol: "َ",
    sound: 'Short "a"',
    soundEx: "like 'a' in 'cat'",
    color: "from-blue-400 to-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    emoji: "🔵",
    onLetter: "بَ",
    speak: "بَ",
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
    symbol: "ِ",
    sound: 'Short "i"',
    soundEx: "like 'i' in 'sit'",
    color: "from-rose-400 to-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    text: "text-rose-800",
    emoji: "🔴",
    onLetter: "بِ",
    speak: "بِ",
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
    symbol: "ُ",
    sound: 'Short "u"',
    soundEx: "like 'oo' in 'book'",
    color: "from-amber-400 to-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    emoji: "🟡",
    onLetter: "بُ",
    speak: "بُ",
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
    symbol: "ْ",
    sound: "No vowel (silent)",
    soundEx: "the letter sound stops here",
    color: "from-gray-400 to-gray-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    text: "text-gray-700",
    emoji: "⚪",
    onLetter: "بْ",
    speak: "بْ",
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
    symbol: "ّ",
    sound: "Letter is doubled",
    soundEx: "hold the consonant twice as long",
    color: "from-violet-500 to-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
    text: "text-violet-800",
    emoji: "🟣",
    onLetter: "بّ",
    speak: "بّ",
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
    symbol: "ً",
    sound: '"an" ending',
    soundEx: "adds '-an' to the end",
    color: "from-teal-400 to-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-200",
    text: "text-teal-800",
    emoji: "🟢",
    onLetter: "بً",
    speak: "بً",
    description: 'Two fathas on the last letter of a word add an "an" sound at the end (indefinite accusative).',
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
    symbol: "ٍ",
    sound: '"in" ending',
    soundEx: "adds '-in' to the end",
    color: "from-pink-400 to-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-200",
    text: "text-pink-800",
    emoji: "🌸",
    onLetter: "بٍ",
    speak: "بٍ",
    description: 'Two kasras on the last letter add an "in" sound at the end (indefinite genitive).',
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
    symbol: "ٌ",
    sound: '"un" ending',
    soundEx: "adds '-un' to the end",
    color: "from-orange-400 to-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-800",
    emoji: "🟠",
    onLetter: "بٌ",
    speak: "بٌ",
    description: 'Two dammas on the last letter add an "un" sound at the end (indefinite nominative).',
    words: [
      { arabic: "كِتَابٌ", romanized: "kitaabun", meaning: "A book (as subject)" },
      { arabic: "بَيْتٌ", romanized: "baytun", meaning: "A house (as subject)" },
      { arabic: "وَلَدٌ", romanized: "waladun", meaning: "A boy (as subject)" },
    ],
  },
];

const DEMO_LETTERS = [
  { letter: "ب", name: "Ba" },
  { letter: "م", name: "Meem" },
  { letter: "س", name: "Seen" },
  { letter: "ك", name: "Kaf" },
];

export default function Harakat() {
  const [selected, setSelected] = useState<typeof HARAKAT[0]>(HARAKAT[0]);
  const [demoLetter, setDemoLetter] = useState(DEMO_LETTERS[0]);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 1400);
  };

  const demoText = demoLetter.letter + selected.symbol;

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Harakat — Vowel Marks</h1>
          <p className="text-xs text-muted-foreground">الحَرَكَات • Tap each mark to explore it</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Intro */}
        <div className="bg-gradient-to-br from-primary/10 to-teal-50 border border-primary/20 rounded-2xl p-4">
          <p className="font-bold text-sm text-foreground mb-1">What are Harakat?</p>
          <p className="text-xs text-muted-foreground leading-relaxed">Harakat (الحَرَكَات) are small symbols written above or below Arabic letters to show how to pronounce the vowels. Most Arabic books for beginners — and the Quran — use them to help with reading. Tap any mark below to learn about it!</p>
        </div>

        {/* Mark selector */}
        <div className="grid grid-cols-4 gap-2">
          {HARAKAT.map((h) => (
            <button
              key={h.id}
              onClick={() => setSelected(h)}
              className={`rounded-2xl p-3 flex flex-col items-center gap-1 border-2 transition-all cursor-pointer ${selected.id === h.id ? `bg-gradient-to-br ${h.color} text-white border-transparent shadow-md` : `${h.bg} ${h.border} hover:shadow-sm`}`}
            >
              <span className="font-arabic text-2xl font-black" dir="rtl">ب{h.symbol}</span>
              <span className={`text-[10px] font-bold ${selected.id === h.id ? "text-white/80" : "text-muted-foreground"}`}>{h.name}</span>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`${selected.bg} border-2 ${selected.border} rounded-3xl p-5 space-y-4`}
          >
            <div className="flex items-center gap-4">
              {/* Big demo */}
              <div className="flex-1 flex flex-col items-center gap-2">
                <button
                  onClick={() => handleSpeak(demoText, "demo")}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className="h-24 flex items-center justify-center">
                    <span className={`font-arabic text-8xl font-black ${selected.text}`} dir="rtl">{demoLetter.letter}{selected.symbol}</span>
                  </div>
                  <span className={`text-xs font-semibold ${selected.text} opacity-60 group-hover:opacity-100 transition-opacity`}>
                    {speaking === "demo" ? "🔊 Speaking…" : "Tap to hear →"}
                  </span>
                </button>
                {/* Letter picker */}
                <div className="flex gap-1.5">
                  {DEMO_LETTERS.map((l) => (
                    <button
                      key={l.letter}
                      onClick={() => setDemoLetter(l)}
                      className={`font-arabic text-lg font-bold px-2.5 py-1 rounded-xl transition-all ${demoLetter.letter === l.letter ? `bg-gradient-to-br ${selected.color} text-white` : "bg-white/60 text-foreground hover:bg-white"}`}
                    >
                      {l.letter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-1.5">
                <p className={`text-2xl font-black ${selected.text}`}>{selected.name}</p>
                <p className={`font-arabic text-lg ${selected.text}`} dir="rtl">{selected.nameAr}</p>
                <div className={`inline-block px-2 py-1 rounded-lg bg-white/60 text-xs font-bold ${selected.text}`}>{selected.sound}</div>
                <p className={`text-xs ${selected.text} opacity-80`}>{selected.soundEx}</p>
                <p className="text-xs text-muted-foreground mt-2">{selected.description}</p>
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
                    className="w-full flex items-center gap-3 bg-white/70 border border-white rounded-2xl px-4 py-3 hover:bg-white transition-all cursor-pointer text-left"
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
          <div className="space-y-1.5">
            {HARAKAT.map((h) => (
              <div key={h.id} className="flex items-center gap-3">
                <span className="font-arabic text-xl font-bold text-foreground w-10 text-center" dir="rtl">ب{h.symbol}</span>
                <span className="text-sm font-bold text-foreground w-28 shrink-0">{h.name}</span>
                <span className="text-xs text-muted-foreground">{h.sound}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
