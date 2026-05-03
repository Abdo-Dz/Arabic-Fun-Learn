import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const COLORS = [
  { arabic: "أَحْمَر", english: "Red", bg: "#EF4444", text: "white", example: "تُفَّاحَة حَمْرَاء", exampleEn: "A red apple" },
  { arabic: "أَزْرَق", english: "Blue", bg: "#3B82F6", text: "white", example: "سَمَاء زَرْقَاء", exampleEn: "A blue sky" },
  { arabic: "أَخْضَر", english: "Green", bg: "#22C55E", text: "white", example: "شَجَرَة خَضْرَاء", exampleEn: "A green tree" },
  { arabic: "أَصْفَر", english: "Yellow", bg: "#EAB308", text: "white", example: "شَمْس صَفْرَاء", exampleEn: "A yellow sun" },
  { arabic: "بُرْتُقَالِي", english: "Orange", bg: "#F97316", text: "white", example: "بُرْتُقَالَة", exampleEn: "An orange" },
  { arabic: "بَنَفْسَجِي", english: "Purple", bg: "#A855F7", text: "white", example: "زَهْرَة بَنَفْسَجِيَّة", exampleEn: "A purple flower" },
  { arabic: "وَرْدِي", english: "Pink", bg: "#EC4899", text: "white", example: "وَرْدَة وَرْدِيَّة", exampleEn: "A pink rose" },
  { arabic: "أَبْيَض", english: "White", bg: "#F8FAFC", text: "#1E293B", example: "ثَلْج أَبْيَض", exampleEn: "White snow" },
  { arabic: "أَسْوَد", english: "Black", bg: "#1E293B", text: "white", example: "لَيْل أَسْوَد", exampleEn: "A black night" },
  { arabic: "بُنِّي", english: "Brown", bg: "#92400E", text: "white", example: "دُبّ بُنِّي", exampleEn: "A brown bear" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 22 } } };

export default function Colors() {
  const [active, setActive] = useState<string | null>(null);
  const [flipped, setFlipped] = useState<string | null>(null);

  const handleSpeak = (c: typeof COLORS[0], e: React.MouseEvent) => {
    e.stopPropagation();
    setActive(c.arabic);
    speakArabic(c.arabic);
    setTimeout(() => setActive(null), 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Colors in Arabic</h1>
          <p className="text-xs text-muted-foreground">الألوان • Tap to flip, speaker to hear</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 gap-4">
          {COLORS.map((c) => (
            <motion.div
              key={c.english}
              variants={item}
              onClick={() => setFlipped(flipped === c.english ? null : c.english)}
              whileTap={{ scale: 0.95 }}
              className="relative cursor-pointer rounded-3xl overflow-hidden shadow-md"
              style={{ height: "160px", perspective: "800px" }}
            >
              <motion.div
                animate={{ rotateY: flipped === c.english ? 180 : 0 }}
                transition={{ duration: 0.4 }}
                style={{ transformStyle: "preserve-3d", width: "100%", height: "100%", position: "relative" }}
              >
                {/* Front */}
                <div
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: c.bg, color: c.text }}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4"
                >
                  <span className="font-arabic text-3xl font-black" dir="rtl">{c.arabic}</span>
                  <span className="font-bold text-lg opacity-80">{c.english}</span>
                  <button
                    onClick={(e) => handleSpeak(c, e)}
                    className="mt-1 p-2 rounded-xl bg-black/20 hover:bg-black/30 transition-colors"
                  >
                    <Volume2 size={16} style={{ color: c.text }} className={active === c.arabic ? "animate-pulse" : ""} />
                  </button>
                </div>
                {/* Back — example sentence */}
                <div
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)", background: c.bg, color: c.text, opacity: 0.95 }}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4"
                >
                  <p className="font-arabic text-xl font-bold text-center" dir="rtl">{c.example}</p>
                  <p className="text-sm font-semibold opacity-80 text-center">{c.exampleEn}</p>
                  <p className="text-xs opacity-60 mt-1">Tap to flip back</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 bg-teal-50 border border-teal-200 rounded-2xl p-4 text-center">
          <p className="text-sm font-bold text-teal-800 mb-1">Learning tip</p>
          <p className="text-xs text-teal-700">Point to things around the room and say the color in Arabic — أَحْمَر، أَزْرَق، أَخْضَر!</p>
        </div>
      </div>
    </div>
  );
}
