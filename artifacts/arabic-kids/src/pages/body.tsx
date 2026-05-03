import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const BODY_PARTS = [
  // Head
  { id: "hair",   emoji: "💇",  nameAr: "شَعْر",    romanized: "sha'r",    nameEn: "Hair",    zone: "head",  color: "#8b5cf6", fact: "Hair grows about 6 inches per year!" },
  { id: "head",   emoji: "🗣️", nameAr: "رَأْس",   romanized: "ra's",     nameEn: "Head",    zone: "head",  color: "#7c3aed", fact: "Your brain lives inside your head!" },
  { id: "eye",    emoji: "👁️", nameAr: "عَيْن",   romanized: "'ayn",     nameEn: "Eye",     zone: "head",  color: "#2563eb", fact: "Eyes can see millions of colors!" },
  { id: "ear",    emoji: "👂",  nameAr: "أُذُن",   romanized: "udhun",    nameEn: "Ear",     zone: "head",  color: "#db2777", fact: "Ears never stop hearing — even while you sleep!" },
  { id: "nose",   emoji: "👃",  nameAr: "أَنْف",   romanized: "anf",      nameEn: "Nose",    zone: "head",  color: "#d97706", fact: "Your nose can smell over 1 trillion scents!" },
  { id: "mouth",  emoji: "👄",  nameAr: "فَم",     romanized: "fam",      nameEn: "Mouth",   zone: "head",  color: "#dc2626", fact: "You use 72 muscles to speak!" },
  { id: "teeth",  emoji: "🦷",  nameAr: "أَسْنَان", romanized: "asnan",    nameEn: "Teeth",   zone: "head",  color: "#6b7280", fact: "You have 20 baby teeth and 32 adult teeth!" },
  { id: "tongue", emoji: "👅",  nameAr: "لِسَان",  romanized: "lisan",    nameEn: "Tongue",  zone: "head",  color: "#ef4444", fact: "Your tongue is the strongest muscle for its size!" },
  // Upper body
  { id: "neck",     emoji: "🧣", nameAr: "رَقَبَة",  romanized: "raqaba",   nameEn: "Neck",     zone: "upper", color: "#0891b2", fact: "Your neck has 7 bones, just like a giraffe!" },
  { id: "shoulder", emoji: "🤷", nameAr: "كَتِف",   romanized: "katif",    nameEn: "Shoulder", zone: "upper", color: "#059669", fact: "Shoulders are the most flexible joints in your body!" },
  { id: "arm",      emoji: "💪", nameAr: "ذِرَاع",  romanized: "dhira'",   nameEn: "Arm",      zone: "upper", color: "#16a34a", fact: "Your arm has 3 bones: upper arm, forearm (2 bones)!" },
  { id: "hand",     emoji: "🤲", nameAr: "يَد",    romanized: "yad",      nameEn: "Hand",     zone: "upper", color: "#0284c7", fact: "Each hand has 27 bones!" },
  { id: "finger",   emoji: "☝️", nameAr: "إِصْبَع", romanized: "isba'",    nameEn: "Finger",   zone: "upper", color: "#7c3aed", fact: "Fingerprints are unique — no two are the same!" },
  { id: "chest",    emoji: "🫀", nameAr: "صَدْر",  romanized: "sadr",     nameEn: "Chest",    zone: "upper", color: "#ef4444", fact: "Your heart beats about 100,000 times every day!" },
  { id: "belly",    emoji: "🫃", nameAr: "بَطْن",  romanized: "batn",     nameEn: "Belly",    zone: "upper", color: "#f59e0b", fact: "Your stomach can stretch to hold 1 liter of food!" },
  { id: "back",     emoji: "🧍", nameAr: "ظَهْر",  romanized: "dHahr",    nameEn: "Back",     zone: "upper", color: "#78350f", fact: "Your spine has 33 vertebrae (bones)!" },
  // Lower body
  { id: "leg",   emoji: "🦵", nameAr: "رِجْل",   romanized: "rijl",    nameEn: "Leg",    zone: "lower", color: "#92400e", fact: "The femur (thigh bone) is the longest bone in your body!" },
  { id: "knee",  emoji: "🦿", nameAr: "رُكْبَة",  romanized: "rukba",   nameEn: "Knee",   zone: "lower", color: "#374151", fact: "Knees are the largest joints in your body!" },
  { id: "foot",  emoji: "🦶", nameAr: "قَدَم",   romanized: "qadam",   nameEn: "Foot",   zone: "lower", color: "#b45309", fact: "Each foot has 26 bones — that's 52 bones just in your feet!" },
  { id: "toe",   emoji: "🦵", nameAr: "إِصْبَع الْقَدَم", romanized: "isba' al-qadam", nameEn: "Toe", zone: "lower", color: "#6b7280", fact: "Your big toe helps you balance when you walk!" },
];

const ZONES = [
  { id: "all",   label: "All",         emoji: "🧍" },
  { id: "head",  label: "Head & Face", emoji: "🗣️" },
  { id: "upper", label: "Upper Body",  emoji: "💪" },
  { id: "lower", label: "Lower Body",  emoji: "🦵" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

export default function Body() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [zone, setZone] = useState("all");
  const [selected, setSelected] = useState<typeof BODY_PARTS[0] | null>(null);

  const handleSpeak = (part: typeof BODY_PARTS[0]) => {
    setSpeaking(part.id);
    speakArabic(part.nameAr);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const filtered = zone === "all" ? BODY_PARTS : BODY_PARTS.filter((p) => p.zone === zone);

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Body Parts</h1>
          <p className="text-xs text-muted-foreground">أَجْزَاء الجِسْم • Tap to hear Arabic</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Zone tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {ZONES.map((z) => {
            const count = z.id === "all" ? BODY_PARTS.length : BODY_PARTS.filter((p) => p.zone === z.id).length;
            return (
              <button
                key={z.id}
                onClick={() => setZone(z.id)}
                className={`flex-shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition-all ${zone === z.id ? "bg-primary text-white shadow-sm" : "bg-muted text-muted-foreground"}`}
              >
                {z.emoji} {z.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Selected detail */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-3xl border-2 p-5 flex gap-4 items-center"
              style={{ background: `${selected.color}12`, borderColor: selected.color }}
            >
              <span className="text-6xl">{selected.emoji}</span>
              <div className="flex-1">
                <p className="font-arabic text-3xl font-black" style={{ color: selected.color }} dir="rtl">{selected.nameAr}</p>
                <p className="text-xs text-muted-foreground italic">{selected.romanized}</p>
                <p className="text-xl font-extrabold">{selected.nameEn}</p>
                <p className="text-xs text-muted-foreground mt-1">🌟 {selected.fact}</p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => handleSpeak(selected)}
                  className="p-3 rounded-2xl text-white font-bold transition-all active:scale-95"
                  style={{ background: selected.color }}
                >
                  <Volume2 size={18} />
                </button>
                <button onClick={() => setSelected(null)} className="p-3 rounded-2xl bg-muted text-muted-foreground text-xs font-bold">✕</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Body parts grid */}
        <motion.div
          key={zone}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 sm:grid-cols-4 gap-2.5"
        >
          {filtered.map((part) => (
            <motion.button
              key={part.id}
              variants={item}
              whileTap={{ scale: 0.92 }}
              onClick={() => { setSelected(selected?.id === part.id ? null : part); handleSpeak(part); }}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === part.id ? "shadow-md" : "border-border bg-card hover:border-primary/30"}`}
              style={selected?.id === part.id ? { background: `${part.color}18`, borderColor: part.color } : {}}
            >
              <span className="text-3xl">{part.emoji}</span>
              <p className="font-arabic text-base font-black text-center leading-tight" style={{ color: part.color }} dir="rtl">{part.nameAr}</p>
              <p className="text-[9px] text-muted-foreground italic">{part.romanized}</p>
              <p className="text-xs font-semibold text-foreground">{part.nameEn}</p>
              <Volume2 size={11} style={{ color: speaking === part.id ? part.color : undefined }} className={speaking === part.id ? "animate-pulse" : "text-muted-foreground/40"} />
            </motion.button>
          ))}
        </motion.div>

        {/* Fun fact banner */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-blue-800 uppercase tracking-wide mb-2">Did you know?</p>
          <p className="text-sm text-blue-700">The human body has <strong>206 bones</strong>, over <strong>600 muscles</strong>, and about <strong>37 trillion cells</strong>!</p>
          <p className="font-arabic text-sm text-blue-600 mt-1" dir="rtl">جِسْمُ الإِنْسَان مُعْجِزَة!</p>
        </div>
      </div>
    </div>
  );
}
