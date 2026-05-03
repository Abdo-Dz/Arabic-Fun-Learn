import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const ITEMS = [
  { id: "matbakh", emoji: "🍳", arabic: "مَطْبَخ", romanized: "maTbakh", english: "Kitchen", category: "rooms", sentence: "أُمِّي تَطْبُخُ فِي المَطْبَخ", sentenceEn: "My mother cooks in the kitchen" },
  { id: "ghurfat-nawm", emoji: "🛏️", arabic: "غُرْفَة نَوْم", romanized: "ghurfet nawm", english: "Bedroom", category: "rooms", sentence: "أَنَامُ فِي غُرْفَةِ النَّوْم", sentenceEn: "I sleep in the bedroom" },
  { id: "Hammam", emoji: "🚿", arabic: "حَمَّام", romanized: "Hammaam", english: "Bathroom", category: "rooms", sentence: "أَغْسِلُ يَدَيَّ فِي الحَمَّام", sentenceEn: "I wash my hands in the bathroom" },
  { id: "ghurfat-maisha", emoji: "🛋️", arabic: "غُرْفَة مَعِيشَة", romanized: "ghurfet ma'esha", english: "Living Room", category: "rooms", sentence: "نَجْلِسُ فِي غُرْفَةِ المَعِيشَة", sentenceEn: "We sit in the living room" },
  { id: "Hadeeqa", emoji: "🌿", arabic: "حَدِيقَة", romanized: "Hadeeqa", english: "Garden", category: "rooms", sentence: "أَلْعَبُ فِي الحَدِيقَة", sentenceEn: "I play in the garden" },
  { id: "darj", emoji: "🪜", arabic: "دَرَج", romanized: "daraj", english: "Stairs", category: "rooms", sentence: "أَصْعَدُ الدَّرَج كُلَّ يَوْم", sentenceEn: "I climb the stairs every day" },
  { id: "bab", emoji: "🚪", arabic: "بَاب", romanized: "baab", english: "Door", category: "furniture", sentence: "أَفْتَحُ البَاب", sentenceEn: "I open the door" },
  { id: "nafidha", emoji: "🪟", arabic: "نَافِذَة", romanized: "naafidha", english: "Window", category: "furniture", sentence: "النَّافِذَةُ مَفْتُوحَة", sentenceEn: "The window is open" },
  { id: "kursi", emoji: "🪑", arabic: "كُرْسِي", romanized: "kursee", english: "Chair", category: "furniture", sentence: "أَجْلِسُ عَلَى الكُرْسِي", sentenceEn: "I sit on the chair" },
  { id: "Taawila", emoji: "🪵", arabic: "طَاوِلَة", romanized: "Taawile", english: "Table", category: "furniture", sentence: "الطَّاوِلَةُ فِي المَطْبَخ", sentenceEn: "The table is in the kitchen" },
  { id: "sareer", emoji: "🛏️", arabic: "سَرِير", romanized: "sareer", english: "Bed", category: "furniture", sentence: "السَّرِيرُ وَثِير", sentenceEn: "The bed is comfortable" },
  { id: "areeka", emoji: "🛋️", arabic: "أَرِيكَة", romanized: "areeka", english: "Sofa", category: "furniture", sentence: "أَجْلِسُ عَلَى الأَرِيكَة", sentenceEn: "I sit on the sofa" },
  { id: "miraat", emoji: "🪞", arabic: "مِرْآة", romanized: "mir'aa", english: "Mirror", category: "furniture", sentence: "أَنْظُرُ فِي المِرْآة", sentenceEn: "I look in the mirror" },
  { id: "tilfizyoon", emoji: "📺", arabic: "تِلْفِزْيُون", romanized: "tilfiziyoon", english: "TV", category: "appliances", sentence: "أُشَاهِدُ التِّلْفِزْيُون", sentenceEn: "I watch TV" },
  { id: "thallaja", emoji: "🧊", arabic: "ثَلَّاجَة", romanized: "thallaaaja", english: "Fridge", category: "appliances", sentence: "الثَّلَّاجَةُ بَارِدَة", sentenceEn: "The fridge is cold" },
  { id: "miSbaH", emoji: "💡", arabic: "مِصْبَاح", romanized: "miSbaaH", english: "Lamp", category: "appliances", sentence: "المِصْبَاحُ يُضِيء الغُرْفَة", sentenceEn: "The lamp lights the room" },
  { id: "saa3a", emoji: "🕐", arabic: "سَاعَة", romanized: "saa'a", english: "Clock", category: "appliances", sentence: "السَّاعَةُ عَلَى الجِدَار", sentenceEn: "The clock is on the wall" },
  { id: "ghassaala", emoji: "🫧", arabic: "غَسَّالَة", romanized: "ghassaala", english: "Washing Machine", category: "appliances", sentence: "أُمِّي تَسْتَخْدِمُ الغَسَّالَة", sentenceEn: "My mother uses the washing machine" },
];

const CATS = [
  { id: "all", label: "All", emoji: "🏠" },
  { id: "rooms", label: "Rooms", emoji: "🚪" },
  { id: "furniture", label: "Furniture", emoji: "🛋️" },
  { id: "appliances", label: "Appliances", emoji: "💡" },
];

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; accent: string }> = {
  rooms:      { bg: "bg-amber-50",   border: "border-amber-300",   text: "text-amber-800",   accent: "#d97706" },
  furniture:  { bg: "bg-teal-50",    border: "border-teal-300",    text: "text-teal-800",    accent: "#0d9488" },
  appliances: { bg: "bg-violet-50",  border: "border-violet-300",  text: "text-violet-800",  accent: "#7c3aed" },
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

export default function House() {
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<typeof ITEMS[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = cat === "all" ? ITEMS : ITEMS.filter((v) => v.category === cat);
  const colors = selected ? (CAT_COLORS[selected.category] ?? CAT_COLORS.rooms) : CAT_COLORS.rooms;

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
          <h1 className="text-xl font-extrabold">Home — البَيْت</h1>
          <p className="text-xs text-muted-foreground">18 words • Rooms, furniture & appliances</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <div className="bg-gradient-to-r from-amber-50 to-teal-50 border border-amber-200 rounded-2xl p-4">
          <p className="font-extrabold text-sm text-amber-900 mb-0.5">مَا هُوَ فِي البَيْت؟</p>
          <p className="text-xs text-muted-foreground">Maa huwa fil-bayt? — What is in the house? Tap any item!</p>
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
              <motion.button key={v.id} variants={item} whileTap={{ scale: 0.91 }} onClick={() => handleSelect(v)}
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
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">🏠 Useful Phrases</p>
          {[
            { arabic: "هَذَا بَيْتِي", romanized: "Haadha baytee", english: "This is my house" },
            { arabic: "غُرْفَتِي جَمِيلَة", romanized: "Ghurfatee jameela", english: "My room is beautiful" },
            { arabic: "أَيْنَ الحَمَّام؟", romanized: "Ayna l-Hammaam?", english: "Where is the bathroom?" },
            { arabic: "أُرِيدُ أَنْ أَنَام", romanized: "Ureedu an anaam", english: "I want to sleep" },
          ].map((p) => (
            <button key={p.arabic} onClick={() => handleSpeak(p.arabic, p.arabic)}
              className="w-full flex items-center gap-3 bg-card border border-border/60 rounded-xl px-3 py-2 text-left hover:bg-background transition-all active:scale-[0.98]">
              <div className="flex-1">
                <p className="font-arabic text-base font-bold text-primary" dir="rtl">{p.arabic}</p>
                <p className="text-xs text-muted-foreground">{p.romanized} — {p.english}</p>
              </div>
              <Volume2 size={13} style={{ color: speaking === p.arabic ? "#d97706" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
