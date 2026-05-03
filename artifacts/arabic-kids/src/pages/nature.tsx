import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const ITEMS = [
  { id: "jabal", emoji: "⛰️", arabic: "جَبَل", romanized: "jabal", english: "Mountain", category: "land", sentence: "الجَبَلُ عَالٍ جِدًّا", sentenceEn: "The mountain is very tall" },
  { id: "nahr", emoji: "🏞️", arabic: "نَهْر", romanized: "nahr", english: "River", category: "water", sentence: "النَّهْرُ يَجْرِي بِسُرْعَة", sentenceEn: "The river flows quickly" },
  { id: "baHr", emoji: "🌊", arabic: "بَحْر", romanized: "baHr", english: "Sea", category: "water", sentence: "البَحْرُ وَاسِع وَجَمِيل", sentenceEn: "The sea is wide and beautiful" },
  { id: "SaHraa2", emoji: "🏜️", arabic: "صَحْرَاء", romanized: "SaHraa'", english: "Desert", category: "land", sentence: "الصَّحْرَاءُ حَارَّة جِدًّا", sentenceEn: "The desert is very hot" },
  { id: "ghaaba", emoji: "🌲", arabic: "غَابَة", romanized: "ghaaba", english: "Forest", category: "land", sentence: "الغَابَةُ مَلِيئَة بِالأَشْجَار", sentenceEn: "The forest is full of trees" },
  { id: "waadi", emoji: "🏔️", arabic: "وَادٍ", romanized: "waadin", english: "Valley", category: "land", sentence: "الوَادِي بَيْنَ الجِبَال", sentenceEn: "The valley is between mountains" },
  { id: "buHayra", emoji: "🏖️", arabic: "بُحَيْرَة", romanized: "buHayra", english: "Lake", category: "water", sentence: "البُحَيْرَةُ هَادِئَة", sentenceEn: "The lake is calm" },
  { id: "jazeera", emoji: "🏝️", arabic: "جَزِيرَة", romanized: "jazeera", english: "Island", category: "land", sentence: "الجَزِيرَةُ مُحَاطَة بِالبَحْر", sentenceEn: "The island is surrounded by sea" },
  { id: "kahf", emoji: "🕳️", arabic: "كَهْف", romanized: "kahf", english: "Cave", category: "land", sentence: "الكَهْفُ مُظْلِم", sentenceEn: "The cave is dark" },
  { id: "burkaan", emoji: "🌋", arabic: "بُرْكَان", romanized: "burkaan", english: "Volcano", category: "land", sentence: "البُرْكَانُ يَثُور أَحْيَانًا", sentenceEn: "The volcano sometimes erupts" },
  { id: "shallaal", emoji: "💦", arabic: "شَلَّال", romanized: "shallaal", english: "Waterfall", category: "water", sentence: "الشَّلَّالُ جَمِيل جِدًّا", sentenceEn: "The waterfall is very beautiful" },
  { id: "qaws-quzaH", emoji: "🌈", arabic: "قَوْس قُزَح", romanized: "qaws quzaH", english: "Rainbow", category: "sky", sentence: "قَوْسُ قُزَحَ يَظْهَرُ بَعْدَ المَطَر", sentenceEn: "A rainbow appears after rain" },
  { id: "Dabaab", emoji: "🌫️", arabic: "ضَبَاب", romanized: "Dabaab", english: "Fog", category: "sky", sentence: "الضَّبَابُ يُغَطِّي الجَبَل", sentenceEn: "Fog covers the mountain" },
  { id: "3aaSifa", emoji: "🌪️", arabic: "عَاصِفَة", romanized: "'aaSifa", english: "Storm", category: "sky", sentence: "العَاصِفَةُ قَوِيَّة اللَّيْلَة", sentenceEn: "The storm is strong tonight" },
  { id: "barq", emoji: "⚡", arabic: "بَرْق", romanized: "barq", english: "Lightning", category: "sky", sentence: "البَرْقُ يُضِيء السَّمَاء", sentenceEn: "Lightning lights up the sky" },
  { id: "ra3d", emoji: "🌩️", arabic: "رَعْد", romanized: "ra'd", english: "Thunder", category: "sky", sentence: "صَوْتُ الرَّعْدِ مُزْعِج", sentenceEn: "The sound of thunder is startling" },
];

const CATS = [
  { id: "all", label: "All", emoji: "🌍" },
  { id: "land", label: "Land", emoji: "⛰️" },
  { id: "water", label: "Water", emoji: "💧" },
  { id: "sky", label: "Sky", emoji: "🌤️" },
];

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; accent: string }> = {
  land:  { bg: "bg-amber-50",  border: "border-amber-300",  text: "text-amber-800",  accent: "#d97706" },
  water: { bg: "bg-cyan-50",   border: "border-cyan-300",   text: "text-cyan-800",   accent: "#0891b2" },
  sky:   { bg: "bg-indigo-50", border: "border-indigo-300", text: "text-indigo-800", accent: "#4338ca" },
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const cardItem = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

export default function Nature() {
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<typeof ITEMS[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = cat === "all" ? ITEMS : ITEMS.filter((v) => v.category === cat);
  const colors = selected ? (CAT_COLORS[selected.category] ?? CAT_COLORS.land) : CAT_COLORS.land;

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2200);
  };

  const handleSelect = (v: typeof ITEMS[0]) => {
    setSelected(selected?.id === v.id ? null : v);
    handleSpeak(v.arabic, v.id);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div>
          <h1 className="text-xl font-extrabold">Nature — الطَّبِيعَة</h1>
          <p className="text-xs text-muted-foreground">16 nature words • Land, water & sky</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <div className="bg-gradient-to-r from-amber-50 to-cyan-50 border border-amber-200 rounded-2xl p-4">
          <p className="font-extrabold text-sm text-amber-900 mb-0.5">الطَّبِيعَةُ جَمِيلَة!</p>
          <p className="text-xs text-muted-foreground">AT-Tabee'atu jameela! — Nature is beautiful! Tap to hear.</p>
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div key={selected.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring" as const, stiffness: 340, damping: 26 }}
              className={`${colors.bg} border-2 ${colors.border} rounded-3xl p-5`}>
              <div className="flex items-center gap-4">
                <motion.span key={selected.emoji} initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-6xl">{selected.emoji}</motion.span>
                <div className="flex-1">
                  <button onClick={() => handleSpeak(selected.arabic, "sel")} className="flex items-center gap-2 mb-0.5">
                    <span className={`font-arabic text-3xl font-black ${colors.text}`} dir="rtl">{selected.arabic}</span>
                    <Volume2 size={16} style={{ color: speaking === "sel" ? colors.accent : undefined }} className={speaking === "sel" ? "animate-pulse" : "text-muted-foreground/50"} />
                  </button>
                  <p className="text-xs text-muted-foreground italic">{selected.romanized}</p>
                  <p className="text-xl font-extrabold text-foreground">{selected.english}</p>
                </div>
              </div>
              <button onClick={() => handleSpeak(selected.sentence, "sent")}
                className="mt-3 w-full bg-white/70 rounded-2xl px-4 py-2.5 flex items-center justify-between hover:bg-white transition-all active:scale-[0.98]">
                <div>
                  <p className={`font-arabic text-lg font-bold ${colors.text}`} dir="rtl">{selected.sentence}</p>
                  <p className="text-xs text-muted-foreground italic">{selected.sentenceEn}</p>
                </div>
                <Volume2 size={13} style={{ color: speaking === "sent" ? colors.accent : undefined }} className={speaking === "sent" ? "animate-pulse" : "text-muted-foreground/40"} />
              </button>
              <button onClick={() => setSelected(null)} className="mt-2 text-xs text-muted-foreground w-full text-center hover:text-foreground">Close ✕</button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-2">
          {CATS.map((c) => (
            <button key={c.id} onClick={() => { setCat(c.id); setSelected(null); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-bold text-xs transition-all ${cat === c.id ? "bg-foreground text-background shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        <motion.div key={cat} variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {filtered.map((v) => {
            const col = CAT_COLORS[v.category];
            return (
              <motion.button key={v.id} variants={cardItem} whileTap={{ scale: 0.91 }} onClick={() => handleSelect(v)}
                className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === v.id ? `${col.bg} ${col.border} shadow-md` : "border-border bg-card hover:border-primary/30"}`}>
                <span className="text-3xl">{v.emoji}</span>
                <span className={`font-arabic text-sm font-black ${selected?.id === v.id ? col.text : "text-foreground"} leading-tight text-center`} dir="rtl">{v.arabic}</span>
                <span className="text-[9px] text-muted-foreground italic">{v.romanized}</span>
                <span className="text-xs font-bold text-foreground text-center leading-tight">{v.english}</span>
                <Volume2 size={10} style={{ color: speaking === v.id ? col.accent : undefined }} className={speaking === v.id ? "animate-pulse" : "text-muted-foreground/30"} />
              </motion.button>
            );
          })}
        </motion.div>

        <div className="bg-muted/60 rounded-2xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">🌍 Nature Phrases</p>
          {[
            { arabic: "الطَّبِيعَةُ رَائِعَة", romanized: "AT-Tabee'atu raa'i'a", english: "Nature is wonderful" },
            { arabic: "أُحِبُّ البَحْر", romanized: "UHibbu l-baHr", english: "I love the sea" },
            { arabic: "الجِبَالُ جَمِيلَة فِي الرَّبِيع", romanized: "Al-jibaalu jameela fi r-rabee'", english: "Mountains are beautiful in spring" },
          ].map((p) => (
            <button key={p.arabic} onClick={() => handleSpeak(p.arabic, p.arabic)}
              className="w-full flex items-center gap-3 bg-card border border-border/60 rounded-xl px-3 py-2 text-left hover:bg-background transition-all active:scale-[0.98]">
              <div className="flex-1">
                <p className="font-arabic text-base font-bold text-primary" dir="rtl">{p.arabic}</p>
                <p className="text-xs text-muted-foreground">{p.romanized} — {p.english}</p>
              </div>
              <Volume2 size={13} style={{ color: speaking === p.arabic ? "#0891b2" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
