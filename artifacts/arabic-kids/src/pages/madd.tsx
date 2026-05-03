import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Volume2, ArrowRight } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const MADD_TYPES = [
  {
    id: "alif",
    name: "Alif Madd",
    nameAr: "الِف الْمَدّ",
    letter: "ا",
    longVowel: "aa (long)",
    shortBase: "فَتْحَة + ا",
    shortSound: "short a",
    longSound: "long aa",
    color: "from-blue-400 to-indigo-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    description: "When a فَتْحَة (short 'a') is followed by ا (Alif), it stretches into a long 'aa' sound — like saying 'a' for twice as long.",
    shortExample: { arabic: "بَ", speak: "بَ", label: "ba (short)" },
    longExample: { arabic: "بَا", speak: "بَا", label: "baa (long)" },
    words: [
      { arabic: "بَاب", romanized: "baab", meaning: "Door", highlight: "ا" },
      { arabic: "كِتَاب", romanized: "kitaab", meaning: "Book", highlight: "ا" },
      { arabic: "سَمَاء", romanized: "samaa'", meaning: "Sky", highlight: "ا" },
      { arabic: "مَاء", romanized: "maa'", meaning: "Water", highlight: "ا" },
      { arabic: "قَمَر", romanized: "qamar", meaning: "Moon (no madd)", highlight: "" },
      { arabic: "نَجْمَة", romanized: "najma", meaning: "Star (no madd)", highlight: "" },
    ],
  },
  {
    id: "waw",
    name: "Waw Madd",
    nameAr: "وَاو الْمَدّ",
    letter: "و",
    longVowel: "oo (long)",
    shortBase: "ضَمَّة + و",
    shortSound: "short u",
    longSound: "long oo",
    color: "from-amber-400 to-orange-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    description: "When a ضَمَّة (short 'u') is followed by و (Waw), it stretches into a long 'oo' sound — like 'oo' in 'moon'.",
    shortExample: { arabic: "بُ", speak: "بُ", label: "bu (short)" },
    longExample: { arabic: "بُو", speak: "بُو", label: "boo (long)" },
    words: [
      { arabic: "نُور", romanized: "noor", meaning: "Light", highlight: "و" },
      { arabic: "يُوم", romanized: "yoom", meaning: "Day", highlight: "و" },
      { arabic: "طُور", romanized: "toor", meaning: "Mount Sinai", highlight: "و" },
      { arabic: "سُور", romanized: "soor", meaning: "Wall", highlight: "و" },
      { arabic: "كُوب", romanized: "koob", meaning: "Cup", highlight: "و" },
      { arabic: "دُود", romanized: "dood", meaning: "Worm", highlight: "و" },
    ],
  },
  {
    id: "ya",
    name: "Ya Madd",
    nameAr: "يَاء الْمَدّ",
    letter: "ي",
    longVowel: "ee (long)",
    shortBase: "كَسْرَة + ي",
    shortSound: "short i",
    longSound: "long ee",
    color: "from-rose-400 to-pink-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    text: "text-rose-800",
    description: "When a كَسْرَة (short 'i') is followed by ي (Ya), it stretches into a long 'ee' sound — like 'ee' in 'tree'.",
    shortExample: { arabic: "بِ", speak: "بِ", label: "bi (short)" },
    longExample: { arabic: "بِي", speak: "بِي", label: "bee (long)" },
    words: [
      { arabic: "كَرِيم", romanized: "kareem", meaning: "Generous", highlight: "ي" },
      { arabic: "طَوِيل", romanized: "taweel", meaning: "Tall/Long", highlight: "ي" },
      { arabic: "جَمِيل", romanized: "jameel", meaning: "Beautiful", highlight: "ي" },
      { arabic: "بَرِيد", romanized: "bareed", meaning: "Mail", highlight: "ي" },
      { arabic: "رِيح", romanized: "reeh", meaning: "Wind", highlight: "ي" },
      { arabic: "زِيت", romanized: "zeet", meaning: "Oil/Olive", highlight: "ي" },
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

  const madd = MADD_TYPES.find((m) => m.id === activeTab)!;

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Long Vowels — Ḥurūf al-Madd</h1>
          <p className="text-xs text-muted-foreground">حُرُوف الْمَدّ • Stretching short vowels into long ones</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Intro */}
        <div className="bg-gradient-to-br from-primary/10 to-teal-50 border border-primary/20 rounded-2xl p-4">
          <p className="font-bold text-sm mb-1">What are Ḥurūf al-Madd?</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Ḥurūf al-Madd (حُرُوف الْمَدّ) are three letters — <strong className="font-arabic" dir="rtl">ا و ي</strong> — that stretch a short vowel into a long one. Short vowels last one beat; long vowels last two. This matters a lot for correct pronunciation and meaning!
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {MADD_TYPES.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveTab(m.id)}
              className={`flex-1 rounded-2xl py-2.5 px-3 text-xs font-bold transition-all ${activeTab === m.id ? `bg-gradient-to-r ${m.color} text-white shadow-sm` : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              <span className="font-arabic text-base" dir="rtl">{m.letter}</span> {m.name}
            </button>
          ))}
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
            <p className={`text-xs font-extrabold uppercase tracking-wide ${madd.text} mb-4`}>Short vs Long Sound</p>
            <div className="flex items-center justify-center gap-4">
              {/* Short */}
              <button
                onClick={() => handleSpeak(madd.shortExample.speak, "short")}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="bg-white/60 rounded-2xl w-24 h-20 flex items-center justify-center">
                  <span className={`font-arabic text-5xl font-black ${madd.text}`} dir="rtl">{madd.shortExample.arabic}</span>
                </div>
                <span className={`text-xs font-bold ${madd.text}`}>{madd.shortExample.label}</span>
                <Volume2 size={14} className={speaking === "short" ? `${madd.text} animate-pulse` : "text-muted-foreground/50"} />
              </button>

              <div className="flex flex-col items-center gap-1">
                <ArrowRight size={20} className={madd.text} />
                <span className={`font-arabic text-lg font-black ${madd.text}`} dir="rtl">{madd.letter}</span>
                <span className={`text-[10px] font-bold ${madd.text}`}>stretches</span>
              </div>

              {/* Long */}
              <button
                onClick={() => handleSpeak(madd.longExample.speak, "long")}
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`bg-gradient-to-br ${madd.color} rounded-2xl w-24 h-20 flex items-center justify-center shadow-md`}>
                  <span className="font-arabic text-5xl font-black text-white" dir="rtl">{madd.longExample.arabic}</span>
                </div>
                <span className={`text-xs font-bold ${madd.text}`}>{madd.longExample.label}</span>
                <Volume2 size={14} className={speaking === "long" ? `${madd.text} animate-pulse` : "text-muted-foreground/50"} />
              </button>
            </div>

            <div className="mt-4 bg-white/60 rounded-2xl p-3">
              <p className={`text-xs ${madd.text}`}>{madd.description}</p>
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
                  className={`bg-card border-2 rounded-2xl p-3 flex flex-col items-start gap-1 cursor-pointer transition-all text-left ${speaking === w.arabic ? `${madd.border} ${madd.bg}` : "border-border hover:border-primary/30"} ${!w.highlight ? "opacity-60" : ""}`}
                >
                  <p className={`font-arabic text-2xl font-bold w-full text-right ${w.highlight ? madd.text : "text-muted-foreground"}`} dir="rtl">
                    {w.arabic}
                  </p>
                  <p className="text-xs text-muted-foreground italic">{w.romanized}</p>
                  <p className="text-sm font-semibold text-foreground">{w.meaning}</p>
                  {w.highlight && <Volume2 size={12} className={speaking === w.arabic ? `${madd.text} animate-pulse` : "text-muted-foreground/40"} />}
                </motion.button>
              ))}
            </motion.div>
            <p className="text-xs text-muted-foreground mt-2 text-center">The last two words have no long vowel — can you hear the difference?</p>
          </div>

          {/* Summary table */}
          <div className="bg-muted/50 rounded-2xl p-4">
            <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-3">All Three Long Vowels</p>
            <div className="space-y-2">
              {MADD_TYPES.map((m) => (
                <div key={m.id} className="flex items-center gap-3">
                  <span className={`font-arabic text-2xl font-bold w-10 text-center text-foreground`} dir="rtl">{m.letter}</span>
                  <div className="flex-1">
                    <span className="text-sm font-bold text-foreground">{m.name}</span>
                    <span className="text-xs text-muted-foreground ml-2">→ long "{m.longVowel}"</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
