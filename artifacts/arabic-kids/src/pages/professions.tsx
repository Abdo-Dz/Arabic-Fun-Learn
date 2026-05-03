import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const JOBS = [
  { id: "Tabeeb", emoji: "👨‍⚕️", arabic: "طَبِيب", romanized: "Tabeeb", english: "Doctor", category: "health", sentence: "الطَّبِيبُ يُسَاعِدُ المَرِيض", sentenceEn: "The doctor helps the patient" },
  { id: "mumarriDa", emoji: "👩‍⚕️", arabic: "مُمَرِّضَة", romanized: "mumarriDa", english: "Nurse", category: "health", sentence: "المُمَرِّضَةُ طَيِّبَة", sentenceEn: "The nurse is kind" },
  { id: "mu3allim", emoji: "👨‍🏫", arabic: "مُعَلِّم", romanized: "mu'allim", english: "Teacher", category: "education", sentence: "المُعَلِّمُ يَشْرَحُ الدَّرْس", sentenceEn: "The teacher explains the lesson" },
  { id: "muhandis", emoji: "👷", arabic: "مُهَنْدِس", romanized: "muhandis", english: "Engineer", category: "technical", sentence: "المُهَنْدِسُ يَبْنِي المَبَانِي", sentenceEn: "The engineer builds buildings" },
  { id: "Tayyaar", emoji: "👨‍✈️", arabic: "طَيَّار", romanized: "Tayyaar", english: "Pilot", category: "technical", sentence: "الطَّيَّارُ يَقُودُ الطَّائِرَة", sentenceEn: "The pilot flies the airplane" },
  { id: "Tabbaakh", emoji: "👨‍🍳", arabic: "طَبَّاخ", romanized: "Tabbaakh", english: "Chef", category: "service", sentence: "الطَّبَّاخُ يَطْبُخُ طَعَامًا لَذِيذًا", sentenceEn: "The chef cooks delicious food" },
  { id: "fannaan", emoji: "👨‍🎨", arabic: "فَنَّان", romanized: "fannaan", english: "Artist", category: "creative", sentence: "الفَنَّانُ يَرْسُمُ لَوْحَة", sentenceEn: "The artist paints a picture" },
  { id: "fallaah", emoji: "👨‍🌾", arabic: "فَلَّاح", romanized: "fallaah", english: "Farmer", category: "service", sentence: "الفَلَّاحُ يَزْرَعُ الأَرْض", sentenceEn: "The farmer cultivates the land" },
  { id: "shurTi", emoji: "👮", arabic: "شُرْطِي", romanized: "shurTee", english: "Police Officer", category: "service", sentence: "الشُّرْطِيُّ يَحْمِي النَّاس", sentenceEn: "The police officer protects people" },
  { id: "iTfaa2i", emoji: "👨‍🚒", arabic: "إِطْفَائِي", romanized: "iTfaa'ee", english: "Firefighter", category: "service", sentence: "الإِطْفَائِيُّ شُجَاع", sentenceEn: "The firefighter is brave" },
  { id: "saa2iq", emoji: "🚗", arabic: "سَائِق", romanized: "saa'iq", english: "Driver", category: "service", sentence: "السَّائِقُ يَقُودُ السَّيَّارَة", sentenceEn: "The driver drives the car" },
  { id: "muHaami", emoji: "⚖️", arabic: "مُحَامِي", romanized: "muHaamee", english: "Lawyer", category: "education", sentence: "المُحَامِي يُدَافِعُ عَنِ النَّاس", sentenceEn: "The lawyer defends people" },
  { id: "3aalim", emoji: "🔬", arabic: "عَالِم", romanized: "'aalim", english: "Scientist", category: "technical", sentence: "العَالِمُ يَبْحَثُ عَنِ الحَقِيقَة", sentenceEn: "The scientist searches for truth" },
  { id: "mubarmij", emoji: "💻", arabic: "مُبَرْمِج", romanized: "mubarmij", english: "Programmer", category: "technical", sentence: "المُبَرْمِجُ يَكْتُبُ الكُود", sentenceEn: "The programmer writes code" },
  { id: "muSawwir", emoji: "📸", arabic: "مُصَوِّر", romanized: "muSawwir", english: "Photographer", category: "creative", sentence: "المُصَوِّرُ يَلْتَقِطُ الصُّوَر", sentenceEn: "The photographer takes pictures" },
  { id: "mu3mari", emoji: "🏛️", arabic: "مُعَمَارِي", romanized: "mu'amaaree", english: "Architect", category: "technical", sentence: "المُعَمَارِيُّ يُصَمِّمُ المَبَانِي", sentenceEn: "The architect designs buildings" },
];

const CATS = [
  { id: "all", label: "All", emoji: "👔" },
  { id: "health", label: "Health", emoji: "🏥" },
  { id: "education", label: "Education", emoji: "📚" },
  { id: "technical", label: "Technical", emoji: "🔧" },
  { id: "service", label: "Service", emoji: "🤝" },
  { id: "creative", label: "Creative", emoji: "🎨" },
];

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; accent: string }> = {
  health:    { bg: "bg-red-50",     border: "border-red-300",     text: "text-red-800",     accent: "#dc2626" },
  education: { bg: "bg-blue-50",    border: "border-blue-300",    text: "text-blue-800",    accent: "#1d4ed8" },
  technical: { bg: "bg-slate-50",   border: "border-slate-300",   text: "text-slate-800",   accent: "#475569" },
  service:   { bg: "bg-green-50",   border: "border-green-300",   text: "text-green-800",   accent: "#16a34a" },
  creative:  { bg: "bg-purple-50",  border: "border-purple-300",  text: "text-purple-800",  accent: "#9333ea" },
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const cardItem = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

export default function Professions() {
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<typeof JOBS[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = cat === "all" ? JOBS : JOBS.filter((j) => j.category === cat);
  const colors = selected ? (CAT_COLORS[selected.category] ?? CAT_COLORS.service) : CAT_COLORS.service;

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2200);
  };

  const handleSelect = (j: typeof JOBS[0]) => {
    setSelected(selected?.id === j.id ? null : j);
    handleSpeak(j.arabic, j.id);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div>
          <h1 className="text-xl font-extrabold">Professions — المِهَن</h1>
          <p className="text-xs text-muted-foreground">16 jobs • Tap to hear & see example</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-4">
          <p className="font-extrabold text-sm text-blue-900 mb-0.5">مَاذَا تُرِيدُ أَنْ تَكُون؟</p>
          <p className="text-xs text-muted-foreground">Maadha tureedu an takoon? — What do you want to be when you grow up?</p>
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div key={selected.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring" as const, stiffness: 340, damping: 26 }}
              className={`${colors.bg} border-2 ${colors.border} rounded-3xl p-5`}>
              <div className="flex items-center gap-4">
                <motion.span key={selected.emoji} initial={{ scale: 0.5, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} className="text-6xl">{selected.emoji}</motion.span>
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

        {/* Category tabs — 2 rows for 5 cats */}
        <div className="grid grid-cols-3 gap-2">
          {CATS.map((c) => (
            <button key={c.id} onClick={() => { setCat(c.id); setSelected(null); }}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-xl font-bold text-xs transition-all ${cat === c.id ? "bg-foreground text-background shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        <motion.div key={cat} variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {filtered.map((j) => {
            const col = CAT_COLORS[j.category];
            return (
              <motion.button key={j.id} variants={cardItem} whileTap={{ scale: 0.91 }} onClick={() => handleSelect(j)}
                className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === j.id ? `${col.bg} ${col.border} shadow-md` : "border-border bg-card hover:border-primary/30"}`}>
                <span className="text-3xl">{j.emoji}</span>
                <span className={`font-arabic text-sm font-black ${selected?.id === j.id ? col.text : "text-foreground"} leading-tight text-center`} dir="rtl">{j.arabic}</span>
                <span className="text-[9px] text-muted-foreground italic">{j.romanized}</span>
                <span className="text-xs font-bold text-foreground text-center leading-tight">{j.english}</span>
                <Volume2 size={10} style={{ color: speaking === j.id ? col.accent : undefined }} className={speaking === j.id ? "animate-pulse" : "text-muted-foreground/30"} />
              </motion.button>
            );
          })}
        </motion.div>

        <div className="bg-muted/60 rounded-2xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">💬 Career Phrases</p>
          {[
            { arabic: "أُرِيدُ أَنْ أَصِيرَ طَبِيبًا", romanized: "Ureedu an aSeer Tabeeban", english: "I want to become a doctor" },
            { arabic: "مِهْنَتِي مُدَرِّس", romanized: "Mihnatee mudarris", english: "My profession is teacher" },
            { arabic: "هُوَ يَعْمَلُ مُهَنْدِسًا", romanized: "Huwa ya'malu muhandisan", english: "He works as an engineer" },
          ].map((p) => (
            <button key={p.arabic} onClick={() => handleSpeak(p.arabic, p.arabic)}
              className="w-full flex items-center gap-3 bg-card border border-border/60 rounded-xl px-3 py-2 text-left hover:bg-background transition-all active:scale-[0.98]">
              <div className="flex-1">
                <p className="font-arabic text-base font-bold text-primary" dir="rtl">{p.arabic}</p>
                <p className="text-xs text-muted-foreground">{p.romanized} — {p.english}</p>
              </div>
              <Volume2 size={13} style={{ color: speaking === p.arabic ? "#7c3aed" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
