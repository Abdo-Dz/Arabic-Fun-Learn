import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const WEATHER = [
  { id: "mshmis", emoji: "☀️", arabic: "مُشْمِس", romanized: "mushmis", english: "Sunny", color: "#f59e0b", bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-700", sentence: "اليَوْمُ الجَوُّ مُشْمِس", sentenceEn: "Today is sunny", season: ["summer", "spring"] },
  { id: "gha2im", emoji: "☁️", arabic: "غَائِم", romanized: "ghaa'im", english: "Cloudy", color: "#6b7280", bg: "bg-gray-50", border: "border-gray-300", text: "text-gray-600", sentence: "الجَوُّ غَائِم اليَوْم", sentenceEn: "The weather is cloudy today", season: ["autumn", "winter"] },
  { id: "mumTir", emoji: "🌧️", arabic: "مُمْطِر", romanized: "mumTir", english: "Rainy", color: "#3b82f6", bg: "bg-blue-50", border: "border-blue-300", text: "text-blue-700", sentence: "الجَوُّ مُمْطِر", sentenceEn: "The weather is rainy", season: ["winter", "autumn"] },
  { id: "3aasif", emoji: "🌬️", arabic: "عَاصِف", romanized: "'aasif", english: "Windy", color: "#06b6d4", bg: "bg-cyan-50", border: "border-cyan-300", text: "text-cyan-700", sentence: "الرِّيحُ شَدِيدَة", sentenceEn: "The wind is strong", season: ["spring", "autumn"] },
  { id: "muthlij", emoji: "❄️", arabic: "مُثْلِج", romanized: "muthlij", english: "Snowy", color: "#7dd3fc", bg: "bg-sky-50", border: "border-sky-300", text: "text-sky-700", sentence: "الجَوُّ مُثْلِج وَبَارِد", sentenceEn: "The weather is snowy and cold", season: ["winter"] },
  { id: "Haar", emoji: "🌡️", arabic: "حَارّ", romanized: "Haar", english: "Hot", color: "#ef4444", bg: "bg-red-50", border: "border-red-300", text: "text-red-700", sentence: "الجَوُّ حَارّ جِدًّا", sentenceEn: "The weather is very hot", season: ["summer"] },
  { id: "baarid", emoji: "🥶", arabic: "بَارِد", romanized: "baarid", english: "Cold", color: "#2563eb", bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800", sentence: "الجَوُّ بَارِد اليَوْم", sentenceEn: "The weather is cold today", season: ["winter"] },
  { id: "daafi2", emoji: "🌤️", arabic: "دَافِئ", romanized: "daafi'", english: "Warm", color: "#f97316", bg: "bg-orange-50", border: "border-orange-300", text: "text-orange-700", sentence: "الجَوُّ دَافِئ وَلَطِيف", sentenceEn: "The weather is warm and pleasant", season: ["spring", "autumn"] },
  { id: "ra3d", emoji: "⛈️", arabic: "رَعْد وَبَرْق", romanized: "ra'd wa-barq", english: "Thunderstorm", color: "#7c3aed", bg: "bg-violet-50", border: "border-violet-300", text: "text-violet-700", sentence: "هُنَاكَ رَعْدٌ وَبَرْق", sentenceEn: "There is thunder and lightning", season: ["summer", "winter"] },
  { id: "Dabaabi", emoji: "🌫️", arabic: "ضَبَابِيّ", romanized: "Dabaabiyy", english: "Foggy", color: "#9ca3af", bg: "bg-gray-50", border: "border-gray-200", text: "text-gray-600", sentence: "الجَوُّ ضَبَابِيّ الصُّبْح", sentenceEn: "The weather is foggy in the morning", season: ["winter", "autumn"] },
  { id: "Saafi", emoji: "🌙", arabic: "صَافٍ", romanized: "Saafin", english: "Clear", color: "#0891b2", bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-800", sentence: "السَّمَاءُ صَافِيَة اللَّيْلَة", sentenceEn: "The sky is clear tonight", season: ["summer", "spring"] },
  { id: "maaGim", emoji: "🌦️", arabic: "مَا بَيْنَ السَّحَاب", romanized: "maa bayna s-saHaab", english: "Partly Cloudy", color: "#64748b", bg: "bg-slate-50", border: "border-slate-300", text: "text-slate-700", sentence: "الجَوُّ جُزْئِيًّا غَائِم", sentenceEn: "The weather is partly cloudy", season: ["spring", "autumn"] },
];

const SEASONS = [
  { id: "spring", emoji: "🌸", arabic: "الرَّبِيع", romanized: "ar-rabee'", english: "Spring", color: "#10b981" },
  { id: "summer", emoji: "☀️", arabic: "الصَّيْف", romanized: "aS-Sayf", english: "Summer", color: "#f59e0b" },
  { id: "autumn", emoji: "🍂", arabic: "الخَرِيف", romanized: "al-khareef", english: "Autumn", color: "#f97316" },
  { id: "winter", emoji: "❄️", arabic: "الشِّتَاء", romanized: "ash-shitaa'", english: "Winter", color: "#3b82f6" },
];

const PHRASES = [
  { arabic: "كَيْفَ الجَوّ؟", romanized: "Kayfa l-jaww?", english: "How is the weather?" },
  { arabic: "الجَوُّ جَمِيل", romanized: "Al-jawwu jameel", english: "The weather is beautiful" },
  { arabic: "هَلْ يَمْطُر؟", romanized: "Hal yamTur?", english: "Is it raining?" },
  { arabic: "أُحِبُّ الثَّلْج", romanized: "Uhibbu th-thalj", english: "I love snow" },
  { arabic: "الجَوُّ مُعْتَدِل", romanized: "Al-jawwu mu'tadil", english: "The weather is moderate" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item: Variants = { hidden: { opacity: 0, scale: 0.88 }, show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 320, damping: 24 } } };

export default function Weather() {
  const [selected, setSelected] = useState<typeof WEATHER[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2500);
  };

  const handleSelect = (w: typeof WEATHER[0]) => {
    setSelected(selected?.id === w.id ? null : w);
    handleSpeak(w.arabic, w.id);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Weather — الطَّقْس</h1>
          <p className="text-xs text-muted-foreground">12 weather types • Tap to hear & see example</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-5">
        {/* Intro */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-200 rounded-2xl p-4">
          <p className="font-extrabold text-sm text-sky-900 mb-1">الطَّقْس اليَوْم؟</p>
          <p className="text-xs text-muted-foreground">aT-Taqsu l-yawm? — What's the weather today? Tap any weather type!</p>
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
              className={`${selected.bg} border-2 ${selected.border} rounded-3xl p-5`}
            >
              <div className="flex items-center gap-4">
                <motion.span
                  key={selected.emoji}
                  initial={{ scale: 0.5, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="text-7xl"
                >{selected.emoji}</motion.span>
                <div className="flex-1">
                  <button onClick={() => handleSpeak(selected.arabic, "sel")} className="flex items-center gap-2">
                    <span className={`font-arabic text-3xl font-black ${selected.text}`} dir="rtl">{selected.arabic}</span>
                    <Volume2 size={16} style={{ color: speaking === "sel" ? selected.color : undefined }} className={speaking === "sel" ? "animate-pulse" : "text-muted-foreground/50"} />
                  </button>
                  <p className="text-xs text-muted-foreground italic">{selected.romanized}</p>
                  <p className="text-xl font-extrabold text-foreground">{selected.english}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selected.season.map((s) => {
                      const season = SEASONS.find((ss) => ss.id === s);
                      return season ? (
                        <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-white/60 font-semibold text-muted-foreground">{season.emoji} {season.english}</span>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>
              <button onClick={() => handleSpeak(selected.sentence, "sent")} className="mt-3 w-full bg-white/70 rounded-2xl px-4 py-2.5 flex items-center justify-between hover:bg-white transition-all active:scale-[0.98]">
                <div>
                  <p className={`font-arabic text-lg font-bold ${selected.text}`} dir="rtl">{selected.sentence}</p>
                  <p className="text-xs text-muted-foreground italic">{selected.sentenceEn}</p>
                </div>
                <Volume2 size={13} style={{ color: speaking === "sent" ? selected.color : undefined }} className={speaking === "sent" ? "animate-pulse" : "text-muted-foreground/40"} />
              </button>
              <button onClick={() => setSelected(null)} className="mt-2 text-xs text-muted-foreground w-full text-center hover:text-foreground">Close ✕</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Weather grid */}
        <motion.div key="grid" variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {WEATHER.map((w) => (
            <motion.button
              key={w.id}
              variants={item}
              whileTap={{ scale: 0.88 }}
              onClick={() => handleSelect(w)}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === w.id ? `${w.bg} ${w.border} shadow-md` : "border-border bg-card hover:border-primary/30"}`}
            >
              <motion.span
                className="text-4xl"
                animate={selected?.id === w.id ? { y: [0, -4, 0] } : {}}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >{w.emoji}</motion.span>
              <span className={`font-arabic text-sm font-black ${selected?.id === w.id ? w.text : "text-foreground"}`} dir="rtl">{w.arabic}</span>
              <span className="text-[9px] text-muted-foreground italic">{w.romanized}</span>
              <span className="text-xs font-bold text-foreground text-center leading-tight">{w.english}</span>
              <Volume2 size={10} style={{ color: speaking === w.id ? w.color : undefined }} className={speaking === w.id ? "animate-pulse" : "text-muted-foreground/30"} />
            </motion.button>
          ))}
        </motion.div>

        {/* Seasons */}
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">🗓️ Seasons — الفُصُول</p>
          <div className="grid grid-cols-2 gap-2">
            {SEASONS.map((s) => (
              <button
                key={s.id}
                onClick={() => handleSpeak(s.arabic, s.id)}
                className="flex items-center gap-3 bg-card border border-border rounded-2xl p-3 hover:border-primary/30 transition-all active:scale-[0.97]"
              >
                <span className="text-3xl">{s.emoji}</span>
                <div className="text-left">
                  <p className="font-arabic text-lg font-black" style={{ color: s.color }} dir="rtl">{s.arabic}</p>
                  <p className="text-xs text-muted-foreground italic">{s.romanized}</p>
                  <p className="text-sm font-bold text-foreground">{s.english}</p>
                </div>
                <Volume2 size={13} style={{ color: speaking === s.id ? s.color : undefined }} className={`ml-auto ${speaking === s.id ? "animate-pulse" : "text-muted-foreground/30"}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Useful phrases */}
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">💬 Useful Phrases</p>
          <div className="space-y-2">
            {PHRASES.map((p) => (
              <button
                key={p.arabic}
                onClick={() => handleSpeak(p.arabic, p.arabic)}
                className="w-full flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3 text-left hover:border-primary/30 transition-all active:scale-[0.98]"
              >
                <div className="flex-1">
                  <p className="font-arabic text-lg font-bold text-primary" dir="rtl">{p.arabic}</p>
                  <p className="text-xs text-muted-foreground italic">{p.romanized}</p>
                  <p className="text-sm font-semibold text-foreground">{p.english}</p>
                </div>
                <Volume2 size={14} style={{ color: speaking === p.arabic ? "#0891b2" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
