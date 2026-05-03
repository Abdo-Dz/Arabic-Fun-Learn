import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const SHAPES = [
  {
    id: "circle",
    arabic: "دَائِرَة",
    english: "Circle",
    romanized: "Dāʾira",
    color: "#3B82F6",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="32" fill="#3B82F6" />
        <circle cx="40" cy="40" r="24" fill="#93C5FD" />
        <circle cx="40" cy="40" r="8" fill="#BFDBFE" />
      </svg>
    ),
  },
  {
    id: "square",
    arabic: "مُرَبَّع",
    english: "Square",
    romanized: "Murabbaʿ",
    color: "#EF4444",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <rect x="10" y="10" width="60" height="60" rx="4" fill="#EF4444" />
        <rect x="20" y="20" width="40" height="40" rx="3" fill="#FCA5A5" />
        <rect x="30" y="30" width="20" height="20" rx="2" fill="#FEE2E2" />
      </svg>
    ),
  },
  {
    id: "triangle",
    arabic: "مُثَلَّث",
    english: "Triangle",
    romanized: "Muthallath",
    color: "#22C55E",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <polygon points="40,6 74,72 6,72" fill="#22C55E" />
        <polygon points="40,18 66,66 14,66" fill="#86EFAC" />
        <polygon points="40,30 58,60 22,60" fill="#DCFCE7" />
      </svg>
    ),
  },
  {
    id: "rectangle",
    arabic: "مُسْتَطِيل",
    english: "Rectangle",
    romanized: "Mustatīl",
    color: "#F59E0B",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <rect x="6" y="18" width="68" height="44" rx="4" fill="#F59E0B" />
        <rect x="14" y="26" width="52" height="28" rx="3" fill="#FCD34D" />
        <rect x="22" y="32" width="36" height="16" rx="2" fill="#FEF3C7" />
      </svg>
    ),
  },
  {
    id: "star",
    arabic: "نَجْمَة",
    english: "Star",
    romanized: "Najma",
    color: "#A855F7",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <polygon points="40,6 47,30 72,30 52,46 60,70 40,54 20,70 28,46 8,30 33,30" fill="#A855F7" />
        <polygon points="40,14 45.5,30 64,30 50,41 55,57 40,47 25,57 30,41 16,30 34.5,30" fill="#D8B4FE" />
        <polygon points="40,22 43.5,32 54,32 46,38 49,49 40,43 31,49 34,38 26,32 36.5,32" fill="#F3E8FF" />
      </svg>
    ),
  },
  {
    id: "heart",
    arabic: "قَلْب",
    english: "Heart",
    romanized: "Qalb",
    color: "#F43F5E",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <path d="M40 70 C40 70 8 50 8 28 C8 16 18 8 28 8 C34 8 39 12 40 14 C41 12 46 8 52 8 C62 8 72 16 72 28 C72 50 40 70 40 70Z" fill="#F43F5E" />
        <path d="M40 62 C40 62 14 46 14 28 C14 19 21 14 28 14 C33 14 38 18 40 20 C42 18 47 14 52 14 C59 14 66 19 66 28 C66 46 40 62 40 62Z" fill="#FDA4AF" />
        <path d="M40 52 C40 52 22 40 22 28 C22 23 26 20 30 20 C34 20 38 24 40 26 C42 24 46 20 50 20 C54 20 58 23 58 28 C58 40 40 52 40 52Z" fill="#FFE4E6" />
      </svg>
    ),
  },
  {
    id: "diamond",
    arabic: "مُعَيَّن",
    english: "Diamond",
    romanized: "Muʿayyan",
    color: "#14B8A6",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <polygon points="40,6 72,40 40,74 8,40" fill="#14B8A6" />
        <polygon points="40,16 64,40 40,64 16,40" fill="#5EEAD4" />
        <polygon points="40,26 56,40 40,54 24,40" fill="#CCFBF1" />
      </svg>
    ),
  },
  {
    id: "oval",
    arabic: "بَيْضَاوِي",
    english: "Oval",
    romanized: "Baydāwī",
    color: "#EC4899",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <ellipse cx="40" cy="40" rx="34" ry="22" fill="#EC4899" />
        <ellipse cx="40" cy="40" rx="26" ry="15" fill="#F9A8D4" />
        <ellipse cx="40" cy="40" rx="14" ry="7" fill="#FCE7F3" />
      </svg>
    ),
  },
  {
    id: "crescent",
    arabic: "هِلَال",
    english: "Crescent",
    romanized: "Hilāl",
    color: "#F97316",
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="30" fill="#F97316" />
        <circle cx="52" cy="34" r="26" fill="#FFF7ED" />
        <circle cx="52" cy="34" r="18" fill="#FFF7ED" />
      </svg>
    ),
  },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

export default function Shapes() {
  const [selected, setSelected] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const handleSpeak = (arabic: string, id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSpeaking(id);
    speakArabic(arabic);
    setTimeout(() => setSpeaking(null), 1600);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Shapes in Arabic</h1>
          <p className="text-xs text-muted-foreground">الأشكال • Tap a shape to select & hear</p>
        </div>
      </header>

      {/* Selected shape detail */}
      {selected && (() => {
        const shape = SHAPES.find(s => s.id === selected)!;
        return (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-4 mt-4 rounded-3xl p-5 flex items-center gap-5 shadow-lg border-2"
            style={{ background: shape.color + "18", borderColor: shape.color + "40" }}
          >
            <div className="shrink-0">{shape.svg}</div>
            <div className="flex-1">
              <p className="font-arabic text-4xl font-black" style={{ color: shape.color }} dir="rtl">{shape.arabic}</p>
              <p className="text-xl font-extrabold text-foreground mt-1">{shape.english}</p>
              <p className="text-sm text-muted-foreground italic">{shape.romanized}</p>
            </div>
            <button
              onClick={() => handleSpeak(shape.arabic, shape.id)}
              className="shrink-0 p-3 rounded-2xl text-white shadow-md active:scale-95 transition-all"
              style={{ background: shape.color }}
            >
              <Volume2 size={22} className={speaking === shape.id ? "animate-pulse" : ""} />
            </button>
          </motion.div>
        );
      })()}

      <div className="max-w-2xl mx-auto px-4 py-5">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 gap-4"
        >
          {SHAPES.map((s) => (
            <motion.button
              key={s.id}
              variants={item}
              onClick={() => {
                setSelected(selected === s.id ? null : s.id);
                handleSpeak(s.arabic, s.id);
              }}
              whileTap={{ scale: 0.93 }}
              className={`flex flex-col items-center gap-2.5 p-4 rounded-3xl border-2 cursor-pointer transition-all ${selected === s.id ? "shadow-lg scale-105" : "border-border bg-card hover:shadow-md"}`}
              style={selected === s.id ? { borderColor: s.color, background: s.color + "12" } : {}}
            >
              <div className="w-20 h-20 flex items-center justify-center">
                {s.svg}
              </div>
              <p className="font-arabic text-xl font-bold text-foreground text-center" dir="rtl">{s.arabic}</p>
              <p className="text-xs font-bold text-muted-foreground">{s.english}</p>
              {speaking === s.id && <Volume2 size={14} className="text-primary animate-pulse" />}
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-6 bg-teal-50 border border-teal-200 rounded-2xl p-4 text-center">
          <p className="text-sm font-bold text-teal-800 mb-1">Activity idea</p>
          <p className="text-xs text-teal-700">Look around the room — can you find a دَائِرَة (circle) or مُرَبَّع (square)? Point and say the Arabic name!</p>
        </div>
      </div>
    </div>
  );
}
