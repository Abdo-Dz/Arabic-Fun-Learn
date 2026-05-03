import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const VEHICLES = [
  { id: "sayyaara", emoji: "🚗", arabic: "سَيَّارَة", romanized: "sayyaara", english: "Car", category: "land", sentence: "أَرْكَبُ السَّيَّارَة", sentenceEn: "I ride in the car" },
  { id: "Haafila", emoji: "🚌", arabic: "حَافِلَة", romanized: "Haafile", english: "Bus", category: "land", sentence: "الحَافِلَةُ كَبِيرَة", sentenceEn: "The bus is big" },
  { id: "qiTaar", emoji: "🚆", arabic: "قِطَار", romanized: "qiTaar", english: "Train", category: "land", sentence: "القِطَارُ سَرِيع", sentenceEn: "The train is fast" },
  { id: "shaahina", emoji: "🚛", arabic: "شَاحِنَة", romanized: "shaahina", english: "Truck", category: "land", sentence: "الشَّاحِنَةُ ثَقِيلَة", sentenceEn: "The truck is heavy" },
  { id: "darraaja", emoji: "🚲", arabic: "دَرَّاجَة", romanized: "darraaja", english: "Bicycle", category: "land", sentence: "أَرْكَبُ الدَّرَّاجَة كُلَّ يَوْم", sentenceEn: "I ride the bicycle every day" },
  { id: "naariiya", emoji: "🏍️", arabic: "دَرَّاجَة نَارِيَّة", romanized: "darraaja naariiyya", english: "Motorcycle", category: "land", sentence: "الدَّرَّاجَةُ النَّارِيَّةُ سَرِيعَة", sentenceEn: "The motorcycle is fast" },
  { id: "taaksi", emoji: "🚕", arabic: "تَاكْسِي", romanized: "taaksee", english: "Taxi", category: "land", sentence: "أَرْكَبُ التَّاكْسِي إِلَى المَدْرَسَة", sentenceEn: "I take a taxi to school" },
  { id: "is3aaf", emoji: "🚑", arabic: "سَيَّارَة إِسْعَاف", romanized: "sayyaaret is'aaf", english: "Ambulance", category: "land", sentence: "سَيَّارَةُ الإِسْعَافِ سَرِيعَة جِدًّا", sentenceEn: "The ambulance is very fast" },
  { id: "shaRTa", emoji: "🚓", arabic: "سَيَّارَة شُرْطَة", romanized: "sayyaaret shurTa", english: "Police Car", category: "land", sentence: "سَيَّارَةُ الشُّرْطَةِ تَصْرُخ", sentenceEn: "The police car is sounding its siren" },
  { id: "skooter", emoji: "🛴", arabic: "سْكُوتَر", romanized: "skooter", english: "Scooter", category: "land", sentence: "الإِسْكُوتَرُ مُمْتِع", sentenceEn: "The scooter is fun" },
  { id: "Taa2ira", emoji: "✈️", arabic: "طَائِرَة", romanized: "Taa'ira", english: "Airplane", category: "air", sentence: "الطَّائِرَةُ فِي السَّمَاء", sentenceEn: "The airplane is in the sky" },
  { id: "marwaha", emoji: "🚁", arabic: "مَرْوَحِيَّة", romanized: "marwaHiyya", english: "Helicopter", category: "air", sentence: "المَرْوَحِيَّةُ تَطِير عَالِيًا", sentenceEn: "The helicopter flies high" },
  { id: "Saarookh", emoji: "🚀", arabic: "صَارُوخ", romanized: "Saarookh", english: "Rocket", category: "air", sentence: "الصَّارُوخُ يَصِل إِلَى الفَضَاء", sentenceEn: "The rocket reaches space" },
  { id: "safeena", emoji: "🚢", arabic: "سَفِينَة", romanized: "safeena", english: "Ship", category: "sea", sentence: "السَّفِينَةُ فِي البَحْر", sentenceEn: "The ship is at sea" },
  { id: "qaarib", emoji: "⛵", arabic: "قَارِب", romanized: "qaarib", english: "Boat", category: "sea", sentence: "القَارِبُ صَغِير", sentenceEn: "The boat is small" },
  { id: "metro", emoji: "🚇", arabic: "مِتْرُو", romanized: "mitroo", english: "Metro/Subway", category: "land", sentence: "المِتْرُو سَرِيع وَمُرِيح", sentenceEn: "The metro is fast and comfortable" },
];

const CATS = [
  { id: "all", label: "All", emoji: "🚦" },
  { id: "land", label: "Land", emoji: "🛣️" },
  { id: "air", label: "Air", emoji: "🌤️" },
  { id: "sea", label: "Sea", emoji: "🌊" },
];

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; accent: string }> = {
  land: { bg: "bg-emerald-50", border: "border-emerald-300", text: "text-emerald-800", accent: "#059669" },
  air:  { bg: "bg-sky-50",     border: "border-sky-300",     text: "text-sky-800",     accent: "#0284c7" },
  sea:  { bg: "bg-blue-50",    border: "border-blue-300",    text: "text-blue-800",    accent: "#1d4ed8" },
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

export default function Transport() {
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<typeof VEHICLES[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = cat === "all" ? VEHICLES : VEHICLES.filter((v) => v.category === cat);
  const colors = selected ? (CAT_COLORS[selected.category] ?? CAT_COLORS.land) : CAT_COLORS.land;

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2200);
  };

  const handleSelect = (v: typeof VEHICLES[0]) => {
    setSelected(selected?.id === v.id ? null : v);
    handleSpeak(v.arabic, v.id);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div>
          <h1 className="text-xl font-extrabold">Transport — المُوَاصَلَات</h1>
          <p className="text-xs text-muted-foreground">16 vehicles • Tap to hear & see example</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Intro */}
        <div className="bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-200 rounded-2xl p-4">
          <p className="font-extrabold text-sm text-emerald-900 mb-0.5">كَيْفَ تَذْهَب؟</p>
          <p className="text-xs text-muted-foreground">Kayfa tathhabu? — How do you get there? Tap any vehicle!</p>
        </div>

        {/* Selected spotlight */}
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
                  initial={{ scale: 0.5, x: -20 }}
                  animate={{ scale: 1, x: 0 }}
                  className="text-6xl"
                >{selected.emoji}</motion.span>
                <div className="flex-1">
                  <button onClick={() => handleSpeak(selected.arabic, "sel")} className="flex items-center gap-2 mb-0.5">
                    <span className={`font-arabic text-3xl font-black ${colors.text}`} dir="rtl">{selected.arabic}</span>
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

        {/* Category filter */}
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

        {/* Grid */}
        <motion.div key={cat} variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {filtered.map((v) => {
            const col = CAT_COLORS[v.category];
            return (
              <motion.button
                key={v.id}
                variants={item}
                whileTap={{ scale: 0.91 }}
                onClick={() => handleSelect(v)}
                className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === v.id ? `${col.bg} ${col.border} shadow-md` : "border-border bg-card hover:border-primary/30"}`}
              >
                <motion.span
                  className="text-3xl"
                  animate={selected?.id === v.id ? { x: [0, 4, -2, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >{v.emoji}</motion.span>
                <span className={`font-arabic text-sm font-black ${selected?.id === v.id ? col.text : "text-foreground"} leading-tight text-center`} dir="rtl">{v.arabic}</span>
                <span className="text-[9px] text-muted-foreground italic">{v.romanized}</span>
                <span className="text-xs font-bold text-foreground text-center leading-tight">{v.english}</span>
                <Volume2 size={10} style={{ color: speaking === v.id ? col.accent : undefined }} className={speaking === v.id ? "animate-pulse" : "text-muted-foreground/30"} />
              </motion.button>
            );
          })}
        </motion.div>

        {/* Fun phrases */}
        <div className="bg-muted/60 rounded-2xl p-4 space-y-2">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-1">🚦 Travel Phrases</p>
          {[
            { arabic: "أَيْنَ مَحَطَّة الحَافِلَة؟", romanized: "Ayna maHaTTat al-Haafile?", english: "Where is the bus station?" },
            { arabic: "كَمْ ثَمَن التَّذْكِرَة؟", romanized: "Kam thaman at-tadhkira?", english: "How much is the ticket?" },
            { arabic: "أُرِيدُ أَنْ أَذْهَبَ إِلَى...", romanized: "Ureidu an adhaba ila...", english: "I want to go to..." },
          ].map((p) => (
            <button key={p.arabic} onClick={() => handleSpeak(p.arabic, p.arabic)}
              className="w-full flex items-center gap-3 bg-card border border-border/60 rounded-xl px-3 py-2 text-left hover:bg-background transition-all active:scale-[0.98]">
              <div className="flex-1">
                <p className="font-arabic text-base font-bold text-primary" dir="rtl">{p.arabic}</p>
                <p className="text-xs text-muted-foreground">{p.romanized} — {p.english}</p>
              </div>
              <Volume2 size={13} style={{ color: speaking === p.arabic ? "#059669" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
