import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Sun, Moon } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const DAYS = [
  { arabic: "الأَحَد", english: "Sunday", short: "Sun", color: "from-yellow-400 to-amber-500", num: 1 },
  { arabic: "الاِثْنَيْن", english: "Monday", short: "Mon", color: "from-blue-400 to-blue-500", num: 2 },
  { arabic: "الثُّلَاثَاء", english: "Tuesday", short: "Tue", color: "from-green-400 to-emerald-500", num: 3 },
  { arabic: "الأَرْبِعَاء", english: "Wednesday", short: "Wed", color: "from-teal-400 to-cyan-500", num: 4 },
  { arabic: "الخَمِيس", english: "Thursday", short: "Thu", color: "from-purple-400 to-violet-500", num: 5 },
  { arabic: "الجُمُعَة", english: "Friday", short: "Fri", color: "from-rose-400 to-pink-500", num: 6 },
  { arabic: "السَّبْت", english: "Saturday", short: "Sat", color: "from-orange-400 to-red-500", num: 7 },
];

const MONTHS = [
  { arabic: "يَنَايِر", english: "January", num: 1 },
  { arabic: "فِبْرَايِر", english: "February", num: 2 },
  { arabic: "مَارِس", english: "March", num: 3 },
  { arabic: "أَبْرِيل", english: "April", num: 4 },
  { arabic: "مَايُو", english: "May", num: 5 },
  { arabic: "يُونِيو", english: "June", num: 6 },
  { arabic: "يُولِيو", english: "July", num: 7 },
  { arabic: "أَغُسْطُس", english: "August", num: 8 },
  { arabic: "سِبْتِمْبِر", english: "September", num: 9 },
  { arabic: "أُكْتُوبِر", english: "October", num: 10 },
  { arabic: "نُوفِمْبِر", english: "November", num: 11 },
  { arabic: "دِيسِمْبِر", english: "December", num: 12 },
];

const TIME_WORDS = [
  { arabic: "اليَوْم", english: "Today", emoji: "📅" },
  { arabic: "غَدًا", english: "Tomorrow", emoji: "⏭️" },
  { arabic: "أَمْس", english: "Yesterday", emoji: "⏮️" },
  { arabic: "الأُسْبُوع", english: "Week", emoji: "🗓️" },
  { arabic: "الشَّهْر", english: "Month", emoji: "📆" },
  { arabic: "السَّنَة", english: "Year", emoji: "🗓️" },
  { arabic: "الصَّبَاح", english: "Morning", emoji: "🌅" },
  { arabic: "المَسَاء", english: "Evening", emoji: "🌆" },
  { arabic: "اللَّيْل", english: "Night", emoji: "🌙" },
  { arabic: "الظُّهْر", english: "Noon", emoji: "☀️" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 280, damping: 22 } },
};

const monthItem = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

export default function Days() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [tab, setTab] = useState<"days" | "months" | "time">("days");

  const handleSpeak = (arabic: string) => {
    setSpeaking(arabic);
    speakArabic(arabic);
    setTimeout(() => setSpeaking(null), 1800);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Days & Time</h1>
          <p className="text-xs text-muted-foreground">الأيام والوقت • Tap to hear</p>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 px-4 py-3 border-b border-border">
        {(["days", "months", "time"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-2xl text-xs font-bold capitalize transition-all ${tab === t ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:text-foreground"}`}
          >
            {t === "days" ? "Days of the Week" : t === "months" ? "Months" : "Time Words"}
          </button>
        ))}
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5">
        {tab === "days" && (
          <>
            <div className="flex items-center gap-2 mb-4">
              <Sun size={18} className="text-amber-500" />
              <h2 className="font-extrabold text-foreground">Days of the Week</h2>
              <span className="text-xs text-muted-foreground ml-auto">أيام الأسبوع</span>
            </div>
            <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
              {DAYS.map((d) => (
                <motion.button
                  key={d.arabic}
                  variants={item}
                  onClick={() => handleSpeak(d.arabic)}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center gap-4 bg-card border-2 border-border rounded-2xl p-4 hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer text-left"
                >
                  <div className={`bg-gradient-to-br ${d.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}>
                    <span className="font-arabic text-white font-bold text-sm" dir="rtl">{d.num}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-arabic text-2xl font-bold text-foreground" dir="rtl">{d.arabic}</p>
                    <p className="text-sm font-semibold text-muted-foreground">{d.english}</p>
                  </div>
                  <div className={`p-2 rounded-xl transition-all ${speaking === d.arabic ? "bg-primary" : "bg-muted"}`}>
                    <Volume2 size={16} className={speaking === d.arabic ? "text-white animate-pulse" : "text-muted-foreground"} />
                  </div>
                </motion.button>
              ))}
            </motion.div>

            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="text-sm font-bold text-amber-800 mb-1">Did you know?</p>
              <p className="text-xs text-amber-700">In Arabic-speaking countries, the week starts on Sunday (الأَحَد). Friday (الجُمُعَة) is the Islamic holy day, similar to Sunday in many Western countries.</p>
            </div>
          </>
        )}

        {tab === "months" && (
          <>
            <div className="flex items-center gap-2 mb-4">
              <Moon size={18} className="text-blue-500" />
              <h2 className="font-extrabold text-foreground">Months of the Year</h2>
              <span className="text-xs text-muted-foreground ml-auto">أشهر السنة</span>
            </div>
            <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 gap-3">
              {MONTHS.map((m) => (
                <motion.button
                  key={m.arabic}
                  variants={monthItem}
                  onClick={() => handleSpeak(m.arabic)}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-start gap-1.5 bg-card border-2 rounded-2xl p-4 cursor-pointer transition-all text-left ${speaking === m.arabic ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                >
                  <span className="text-xs font-black text-primary/60">#{m.num}</span>
                  <p className="font-arabic text-xl font-bold text-foreground" dir="rtl">{m.arabic}</p>
                  <p className="text-sm font-semibold text-muted-foreground">{m.english}</p>
                  <Volume2 size={12} className={speaking === m.arabic ? "text-primary animate-pulse" : "text-muted-foreground/40"} />
                </motion.button>
              ))}
            </motion.div>
          </>
        )}

        {tab === "time" && (
          <>
            <div className="flex items-center gap-2 mb-4">
              <Sun size={18} className="text-teal-500" />
              <h2 className="font-extrabold text-foreground">Time Words</h2>
              <span className="text-xs text-muted-foreground ml-auto">كلمات الوقت</span>
            </div>
            <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 gap-3">
              {TIME_WORDS.map((w) => (
                <motion.button
                  key={w.arabic}
                  variants={monthItem}
                  onClick={() => handleSpeak(w.arabic)}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center gap-2 bg-card border-2 rounded-2xl p-4 cursor-pointer transition-all ${speaking === w.arabic ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/30"}`}
                >
                  <span className="text-3xl">{w.emoji}</span>
                  <p className="font-arabic text-xl font-bold text-foreground" dir="rtl">{w.arabic}</p>
                  <p className="text-xs font-semibold text-muted-foreground">{w.english}</p>
                  <Volume2 size={12} className={speaking === w.arabic ? "text-primary animate-pulse" : "text-muted-foreground/40"} />
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
