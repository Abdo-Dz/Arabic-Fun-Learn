import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Smile } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const EMOTIONS = [
  { id: "sa3eed", emoji: "😊", arabic: "سَعِيد", romanized: "sa'eed", english: "Happy", color: "#f59e0b", bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-700", category: "positive", sentence: "أَنَا سَعِيد", sentenceEn: "I am happy" },
  { id: "mabsoot", emoji: "😄", arabic: "مَبْسُوط", romanized: "mabsoot", english: "Cheerful", color: "#f97316", bg: "bg-orange-50", border: "border-orange-300", text: "text-orange-700", category: "positive", sentence: "أَنَا مَبْسُوط", sentenceEn: "I am cheerful" },
  { id: "mutaHamis", emoji: "🤩", arabic: "مُتَحَمِّس", romanized: "mutaHammis", english: "Excited", color: "#8b5cf6", bg: "bg-violet-50", border: "border-violet-300", text: "text-violet-700", category: "positive", sentence: "أَنَا مُتَحَمِّس", sentenceEn: "I am excited" },
  { id: "fakhoor", emoji: "😤", arabic: "فَخُور", romanized: "fakhoor", english: "Proud", color: "#0891b2", bg: "bg-cyan-50", border: "border-cyan-300", text: "text-cyan-700", category: "positive", sentence: "أَنَا فَخُور", sentenceEn: "I am proud" },
  { id: "murtaaH", emoji: "😌", arabic: "مُرْتَاح", romanized: "murtaaH", english: "Relaxed", color: "#059669", bg: "bg-emerald-50", border: "border-emerald-300", text: "text-emerald-700", category: "positive", sentence: "أَنَا مُرْتَاح", sentenceEn: "I am relaxed" },
  { id: "mutafaji2", emoji: "😮", arabic: "مُتَفَاجِئ", romanized: "mutafaaji'", english: "Surprised", color: "#06b6d4", bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-800", category: "positive", sentence: "أَنَا مُتَفَاجِئ", sentenceEn: "I am surprised" },
  { id: "Hazeen", emoji: "😢", arabic: "حَزِين", romanized: "Hazeen", english: "Sad", color: "#3b82f6", bg: "bg-blue-50", border: "border-blue-300", text: "text-blue-700", category: "negative", sentence: "أَنَا حَزِين", sentenceEn: "I am sad" },
  { id: "ghaDbaan", emoji: "😠", arabic: "غَضْبَان", romanized: "ghaDbaan", english: "Angry", color: "#ef4444", bg: "bg-red-50", border: "border-red-300", text: "text-red-700", category: "negative", sentence: "أَنَا غَضْبَان", sentenceEn: "I am angry" },
  { id: "khaa2if", emoji: "😨", arabic: "خَائِف", romanized: "khaa'if", english: "Scared", color: "#6366f1", bg: "bg-indigo-50", border: "border-indigo-300", text: "text-indigo-700", category: "negative", sentence: "أَنَا خَائِف", sentenceEn: "I am scared" },
  { id: "malool", emoji: "😒", arabic: "مَلُول", romanized: "malool", english: "Bored", color: "#6b7280", bg: "bg-gray-50", border: "border-gray-300", text: "text-gray-600", category: "negative", sentence: "أَنَا مَلُول", sentenceEn: "I am bored" },
  { id: "mareeD", emoji: "🤒", arabic: "مَرِيض", romanized: "mareeD", english: "Sick", color: "#84cc16", bg: "bg-lime-50", border: "border-lime-300", text: "text-lime-700", category: "negative", sentence: "أَنَا مَرِيض", sentenceEn: "I am sick" },
  { id: "ta3baan", emoji: "😩", arabic: "تَعْبَان", romanized: "ta'baan", english: "Tired", color: "#a16207", bg: "bg-yellow-50", border: "border-yellow-300", text: "text-yellow-700", category: "other", sentence: "أَنَا تَعْبَان", sentenceEn: "I am tired" },
  { id: "jaa2i3", emoji: "🤤", arabic: "جَائِع", romanized: "jaa'i'", english: "Hungry", color: "#ea580c", bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-800", category: "other", sentence: "أَنَا جَائِع", sentenceEn: "I am hungry" },
  { id: "khajool", emoji: "😳", arabic: "خَجُول", romanized: "khajool", english: "Shy", color: "#db2777", bg: "bg-pink-50", border: "border-pink-300", text: "text-pink-700", category: "other", sentence: "أَنَا خَجُول", sentenceEn: "I am shy" },
];

const CATS = [
  { id: "all", label: "All", emoji: "😊" },
  { id: "positive", label: "Positive", emoji: "😊" },
  { id: "negative", label: "Negative", emoji: "😢" },
  { id: "other", label: "Other", emoji: "😩" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item: Variants = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 320, damping: 24 } } };

export default function Emotions() {
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<typeof EMOTIONS[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = cat === "all" ? EMOTIONS : EMOTIONS.filter((e) => e.category === cat);

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const handleSelect = (e: typeof EMOTIONS[0]) => {
    setSelected(selected?.id === e.id ? null : e);
    handleSpeak(e.arabic, e.id);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Emotions — المَشَاعِر</h1>
          <p className="text-xs text-muted-foreground">14 feelings • Tap to hear & see example</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* How do you feel prompt */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
          <Smile className="text-amber-500 flex-shrink-0" size={28} />
          <div>
            <p className="font-extrabold text-foreground text-sm">كَيْفَ تَشْعُر؟</p>
            <p className="text-xs text-muted-foreground">Kayfa tash'ur? — How do you feel? Tap any emotion!</p>
          </div>
        </div>

        {/* Selected emotion spotlight */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: "spring" as const, stiffness: 340, damping: 26 }}
              className={`${selected.bg} border-2 ${selected.border} rounded-3xl p-5`}
            >
              <div className="flex items-center gap-5">
                <motion.span
                  key={selected.emoji}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" as const, stiffness: 400, damping: 18 }}
                  className="text-7xl"
                >{selected.emoji}</motion.span>
                <div className="flex-1">
                  <button onClick={() => handleSpeak(selected.arabic, selected.id)} className="flex items-center gap-2 group">
                    <span className={`font-arabic text-4xl font-black ${selected.text}`} dir="rtl">{selected.arabic}</span>
                    <Volume2 size={16} className={speaking === selected.id ? `${selected.text} animate-pulse` : "text-muted-foreground/50"} />
                  </button>
                  <p className="text-muted-foreground text-sm italic mt-0.5">{selected.romanized}</p>
                  <p className="text-xl font-extrabold text-foreground">{selected.english}</p>
                </div>
              </div>
              <button
                onClick={() => handleSpeak(selected.sentence, "sent")}
                className="mt-4 w-full bg-white/70 rounded-2xl p-3 flex items-center justify-between hover:bg-white transition-all active:scale-[0.98]"
              >
                <div>
                  <p className={`font-arabic text-xl font-bold ${selected.text}`} dir="rtl">{selected.sentence}</p>
                  <p className="text-xs text-muted-foreground italic">{selected.sentenceEn}</p>
                </div>
                <Volume2 size={14} className={speaking === "sent" ? `${selected.text} animate-pulse` : "text-muted-foreground/40"} />
              </button>
              <button onClick={() => setSelected(null)} className="mt-2 text-xs text-muted-foreground w-full text-center hover:text-foreground transition-colors">
                Close ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATS.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs transition-all ${cat === c.id ? "bg-foreground text-background shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        {/* Emotion grid */}
        <motion.div
          key={cat}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 sm:grid-cols-4 gap-3"
        >
          {filtered.map((e) => (
            <motion.button
              key={e.id}
              variants={item}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSelect(e)}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === e.id ? `${e.bg} ${e.border} shadow-md` : "border-border bg-card hover:border-primary/30"}`}
            >
              <motion.span
                className="text-4xl"
                animate={selected?.id === e.id ? { rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >{e.emoji}</motion.span>
              <span className={`font-arabic text-base font-black ${selected?.id === e.id ? e.text : "text-foreground"}`} dir="rtl">{e.arabic}</span>
              <span className="text-[10px] text-muted-foreground italic leading-tight">{e.romanized}</span>
              <span className="text-xs font-bold text-foreground">{e.english}</span>
              <Volume2 size={10} className={speaking === e.id ? `${e.text} animate-pulse` : "text-muted-foreground/30"} />
            </motion.button>
          ))}
        </motion.div>

        {/* Fun tip */}
        <div className="bg-muted/60 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-1">💡 Grammar Note</p>
          <p className="text-sm text-foreground leading-relaxed">
            To say how you feel, use <span className="font-bold">أَنَا</span> (ana = I) + the emotion.<br/>
            <span className="font-arabic text-base" dir="rtl"> أَنَا سَعِيد </span> = "I am happy"<br/>
            For females, add <span className="font-bold">ة</span>: <span className="font-arabic" dir="rtl">سَعِيدَة</span> (sa'eeda)
          </p>
        </div>
      </div>
    </div>
  );
}
