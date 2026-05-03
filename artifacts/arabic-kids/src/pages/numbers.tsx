import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const NUMBERS = [
  { numeral: "١", arabic: "واحد", english: "One", digit: 1, color: "from-red-400 to-rose-500" },
  { numeral: "٢", arabic: "اثنان", english: "Two", digit: 2, color: "from-orange-400 to-amber-500" },
  { numeral: "٣", arabic: "ثلاثة", english: "Three", digit: 3, color: "from-yellow-400 to-yellow-500" },
  { numeral: "٤", arabic: "أربعة", english: "Four", digit: 4, color: "from-green-400 to-emerald-500" },
  { numeral: "٥", arabic: "خمسة", english: "Five", digit: 5, color: "from-teal-400 to-cyan-500" },
  { numeral: "٦", arabic: "ستة", english: "Six", digit: 6, color: "from-blue-400 to-blue-500" },
  { numeral: "٧", arabic: "سبعة", english: "Seven", digit: 7, color: "from-indigo-400 to-violet-500" },
  { numeral: "٨", arabic: "ثمانية", english: "Eight", digit: 8, color: "from-purple-400 to-purple-500" },
  { numeral: "٩", arabic: "تسعة", english: "Nine", digit: 9, color: "from-pink-400 to-rose-500" },
  { numeral: "١٠", arabic: "عشرة", english: "Ten", digit: 10, color: "from-amber-500 to-orange-600" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item: Variants = { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } } };

export default function Numbers() {
  const [active, setActive] = useState<number | null>(null);

  const handleSpeak = (n: typeof NUMBERS[0]) => {
    setActive(n.digit);
    speakArabic(n.arabic);
    setTimeout(() => setActive(null), 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Arabic Numbers</h1>
          <p className="text-xs text-muted-foreground">الأرقام العربية • 1 to 10</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-center text-sm text-muted-foreground font-semibold mb-6">Tap any card to hear the Arabic pronunciation</p>

        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {NUMBERS.map((n) => (
            <motion.button
              key={n.digit}
              variants={item}
              onClick={() => handleSpeak(n)}
              whileTap={{ scale: 0.93 }}
              className={`bg-gradient-to-br ${n.color} rounded-3xl p-5 flex flex-col items-center gap-2 shadow-md cursor-pointer ${active === n.digit ? "ring-4 ring-white/60" : ""}`}
            >
              {/* Arabic-Eastern numeral */}
              <span className="font-arabic text-5xl font-black text-white" dir="rtl">{n.numeral}</span>
              {/* Western digit */}
              <span className="text-white/70 font-extrabold text-lg">{n.digit}</span>
              {/* Arabic word */}
              <span className="font-arabic text-lg font-bold text-white" dir="rtl">{n.arabic}</span>
              {/* English */}
              <span className="text-white/80 text-sm font-semibold">{n.english}</span>
              {/* Dots visualizer */}
              <div className="flex flex-wrap gap-1 justify-center mt-1 max-w-[80px]">
                {Array.from({ length: Math.min(n.digit, 10) }).map((_, i) => (
                  <div key={i} className="w-3 h-3 rounded-full bg-white/60" />
                ))}
              </div>
              {active === n.digit && (
                <Volume2 size={16} className="text-white animate-pulse" />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Counting song tip */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
          <p className="text-sm font-bold text-amber-800 mb-1">Tip for parents</p>
          <p className="text-xs text-amber-700">Count together from واحد (one) to عشرة (ten) every day to help memorize the numbers!</p>
        </div>
      </div>
    </div>
  );
}
