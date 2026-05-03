import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const SPORTS = [
  { id: "football", emoji: "⚽", arabic: "كُرَة القَدَم", romanized: "kurat al-qadam", english: "Football/Soccer", category: "team", sentence: "أُحِبُّ لَعِبَ كُرَة القَدَم", sentenceEn: "I love playing football" },
  { id: "basketball", emoji: "🏀", arabic: "كُرَة السَّلَّة", romanized: "kurat as-salla", english: "Basketball", category: "team", sentence: "كُرَةُ السَّلَّةِ مُمْتِعَة", sentenceEn: "Basketball is fun" },
  { id: "volleyball", emoji: "🏐", arabic: "كُرَة الطَّائِرَة", romanized: "kurat aT-Taa'ira", english: "Volleyball", category: "team", sentence: "نَلْعَبُ كُرَة الطَّائِرَة", sentenceEn: "We play volleyball" },
  { id: "tennis", emoji: "🎾", arabic: "تِنِس", romanized: "tinis", english: "Tennis", category: "individual", sentence: "أَلْعَبُ التِّنِس كُلَّ أُسْبُوع", sentenceEn: "I play tennis every week" },
  { id: "swimming", emoji: "🏊", arabic: "سِبَاحَة", romanized: "sibaaha", english: "Swimming", category: "individual", sentence: "السِّبَاحَةُ صِحِيَّة", sentenceEn: "Swimming is healthy" },
  { id: "running", emoji: "🏃", arabic: "جَرْي", romanized: "jary", english: "Running", category: "individual", sentence: "أَجْرِي كُلَّ صَبَاح", sentenceEn: "I run every morning" },
  { id: "cycling", emoji: "🚴", arabic: "رُكُوب الدَّرَّاجَة", romanized: "rukuub ad-darraaja", english: "Cycling", category: "individual", sentence: "أُحِبُّ رُكُوبَ الدَّرَّاجَة", sentenceEn: "I love cycling" },
  { id: "boxing", emoji: "🥊", arabic: "مُلَاكَمَة", romanized: "mulaakama", english: "Boxing", category: "martial", sentence: "المُلَاكَمَةُ رِيَاضَة قَوِيَّة", sentenceEn: "Boxing is a strong sport" },
  { id: "karate", emoji: "🥋", arabic: "كَارَاتِيه", romanized: "kaaraatee", english: "Karate", category: "martial", sentence: "أَتَعَلَّمُ الكَارَاتِيه", sentenceEn: "I am learning karate" },
  { id: "gymnastics", emoji: "🤸", arabic: "جُمْبَاز", romanized: "jumbaaz", english: "Gymnastics", category: "individual", sentence: "الجُمْبَازُ يَحْتَاجُ مَرُونَة", sentenceEn: "Gymnastics requires flexibility" },
  { id: "horseriding", emoji: "🏇", arabic: "رُكُوب الخَيْل", romanized: "rukuub al-khayl", english: "Horse Riding", category: "individual", sentence: "رُكُوبُ الخَيْلِ جَمِيل", sentenceEn: "Horse riding is beautiful" },
  { id: "pingpong", emoji: "🏓", arabic: "تِنِس طَاوِلَة", romanized: "tinis Taawila", english: "Ping Pong", category: "team", sentence: "نَلْعَبُ تِنِس الطَّاوِلَة", sentenceEn: "We play ping pong" },
  { id: "skating", emoji: "⛸️", arabic: "تَزَلُّج", romanized: "tazalluj", english: "Ice Skating", category: "individual", sentence: "التَّزَلُّجُ مُمْتِع فِي الشِّتَاء", sentenceEn: "Ice skating is fun in winter" },
  { id: "diving", emoji: "🤿", arabic: "غَوْص", romanized: "ghawS", english: "Diving", category: "individual", sentence: "الغَوْصُ فِي البَحْر رَائِع", sentenceEn: "Diving in the sea is amazing" },
  { id: "archery", emoji: "🏹", arabic: "رَمْي بِالسِّهَام", romanized: "ramy bis-sihaam", english: "Archery", category: "individual", sentence: "رَمْيُ السِّهَامِ يَحْتَاجُ تَرْكِيزًا", sentenceEn: "Archery needs concentration" },
];

const CATS = [
  { id: "all", label: "All", emoji: "🏅" },
  { id: "team", label: "Team", emoji: "👥" },
  { id: "individual", label: "Solo", emoji: "🏃" },
  { id: "martial", label: "Martial", emoji: "🥋" },
];

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; accent: string }> = {
  team:      { bg: "bg-blue-50",    border: "border-blue-300",    text: "text-blue-800",    accent: "#1d4ed8" },
  individual:{ bg: "bg-emerald-50", border: "border-emerald-300", text: "text-emerald-800", accent: "#059669" },
  martial:   { bg: "bg-red-50",     border: "border-red-300",     text: "text-red-800",     accent: "#dc2626" },
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const cardItem = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

export default function Sports() {
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<typeof SPORTS[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = cat === "all" ? SPORTS : SPORTS.filter((s) => s.category === cat);
  const colors = selected ? (CAT_COLORS[selected.category] ?? CAT_COLORS.team) : CAT_COLORS.team;

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2200);
  };

  const handleSelect = (s: typeof SPORTS[0]) => {
    setSelected(selected?.id === s.id ? null : s);
    handleSpeak(s.arabic, s.id);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div>
          <h1 className="text-xl font-extrabold">Sports — الرِّيَاضَة</h1>
          <p className="text-xs text-muted-foreground">15 sports • Tap to hear & see example</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200 rounded-2xl p-4">
          <p className="font-extrabold text-sm text-blue-900 mb-0.5">مَا هِيَ رِيَاضَتُكَ المُفَضَّلَة؟</p>
          <p className="text-xs text-muted-foreground">Maa hiya riyaaDataka l-mufaDDale? — What is your favourite sport?</p>
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring" as const, stiffness: 340, damping: 26 }}
              className={`${colors.bg} border-2 ${colors.border} rounded-3xl p-5`}
            >
              <div className="flex items-center gap-4">
                <motion.span
                  key={selected.emoji}
                  initial={{ scale: 0.5, rotate: -15 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="text-6xl"
                >{selected.emoji}</motion.span>
                <div className="flex-1">
                  <button onClick={() => handleSpeak(selected.arabic, "sel")} className="flex items-center gap-2 mb-0.5">
                    <span className={`font-arabic text-2xl font-black ${colors.text}`} dir="rtl">{selected.arabic}</span>
                    <Volume2 size={16} style={{ color: speaking === "sel" ? colors.accent : undefined }} className={speaking === "sel" ? "animate-pulse" : "text-muted-foreground/50"} />
                  </button>
                  <p className="text-xs text-muted-foreground italic">{selected.romanized}</p>
                  <p className="text-xl font-extrabold text-foreground">{selected.english}</p>
                </div>
              </div>
              <button onClick={() => handleSpeak(selected.sentence, "sent")} className="mt-3 w-full bg-white/70 rounded-2xl px-4 py-2.5 flex items-center justify-between hover:bg-white transition-all active:scale-[0.98]">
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
            <button
              key={c.id}
              onClick={() => { setCat(c.id); setSelected(null); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-bold text-xs transition-all ${cat === c.id ? "bg-foreground text-background shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        <motion.div key={cat} variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {filtered.map((s) => {
            const col = CAT_COLORS[s.category];
            return (
              <motion.button
                key={s.id}
                variants={cardItem}
                whileTap={{ scale: 0.91 }}
                onClick={() => handleSelect(s)}
                className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === s.id ? `${col.bg} ${col.border} shadow-md` : "border-border bg-card hover:border-primary/30"}`}
              >
                <span className="text-3xl">{s.emoji}</span>
                <span className={`font-arabic text-sm font-black ${selected?.id === s.id ? col.text : "text-foreground"} leading-tight text-center`} dir="rtl">{s.arabic}</span>
                <span className="text-[9px] text-muted-foreground italic leading-tight text-center">{s.romanized}</span>
                <span className="text-xs font-bold text-foreground text-center leading-tight">{s.english}</span>
                <Volume2 size={10} style={{ color: speaking === s.id ? col.accent : undefined }} className={speaking === s.id ? "animate-pulse" : "text-muted-foreground/30"} />
              </motion.button>
            );
          })}
        </motion.div>

        <div className="bg-muted/60 rounded-2xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">💡 Key Phrases</p>
          {[
            { arabic: "أَلْعَبُ كُرَة القَدَم", romanized: "Al'abu kurat al-qadam", english: "I play football" },
            { arabic: "أَنَا لَاعِب", romanized: "Ana laa'ib", english: "I am a player" },
            { arabic: "الرِّيَاضَةُ مُهِمَّة", romanized: "Ar-riyaaDatu muhimma", english: "Sport is important" },
            { arabic: "مَنْ فَازَ؟", romanized: "Man faaz?", english: "Who won?" },
          ].map((p) => (
            <button key={p.arabic} onClick={() => handleSpeak(p.arabic, p.arabic)}
              className="w-full flex items-center gap-3 bg-card border border-border/60 rounded-xl px-3 py-2 text-left hover:bg-background transition-all active:scale-[0.98]">
              <div className="flex-1">
                <p className="font-arabic text-base font-bold text-primary" dir="rtl">{p.arabic}</p>
                <p className="text-xs text-muted-foreground">{p.romanized} — {p.english}</p>
              </div>
              <Volume2 size={13} style={{ color: speaking === p.arabic ? "#1d4ed8" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
