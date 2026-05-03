import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const MEMBERS = [
  // Grandparents
  { id: "grandpa",  emoji: "👴", nameAr: "جَدّ",     romanized: "jadd",    nameEn: "Grandfather", generation: "grandparents", color: "#7c3aed", fact: "Grandpas often have the best stories!" },
  { id: "grandma",  emoji: "👵", nameAr: "جَدَّة",   romanized: "jadda",   nameEn: "Grandmother", generation: "grandparents", color: "#db2777", fact: "Grandmas give the warmest hugs!" },
  // Parents
  { id: "dad",   emoji: "👨", nameAr: "أَبّ",  romanized: "abb",   nameEn: "Father",    generation: "parents", color: "#2563eb", fact: "Dad in Arabic is also بَابَا (baba)!" },
  { id: "mom",   emoji: "👩", nameAr: "أُمّ",  romanized: "umm",   nameEn: "Mother",    generation: "parents", color: "#e11d48", fact: "Mom in Arabic is also مَامَا (mama)!" },
  { id: "uncle", emoji: "👨‍💼", nameAr: "عَمّ",  romanized: "'amm",  nameEn: "Uncle (Father's side)", generation: "parents", color: "#0891b2", fact: "عَمّ is your father's brother. خَال is your mother's brother!" },
  { id: "aunt",  emoji: "👩‍💼", nameAr: "عَمَّة", romanized: "'amma", nameEn: "Aunt (Father's side)", generation: "parents", color: "#059669", fact: "عَمَّة is your father's sister. خَالَة is your mother's sister!" },
  // Siblings
  { id: "brother", emoji: "👦", nameAr: "أَخ",    romanized: "akh",    nameEn: "Brother", generation: "siblings", color: "#16a34a", fact: "Older brother: أَخ أَكْبَر, Younger: أَخ أَصْغَر" },
  { id: "sister",  emoji: "👧", nameAr: "أُخْت",  romanized: "ukht",   nameEn: "Sister",  generation: "siblings", color: "#f97316", fact: "Older sister: أُخْت كُبْرَى, Younger: أُخْت صُغْرَى" },
  // Yourself
  { id: "me",  emoji: "🧒", nameAr: "أَنَا",   romanized: "ana",     nameEn: "Me / I",     generation: "me", color: "#f59e0b", fact: "أَنَا means 'I' or 'me' in Arabic!" },
  // Children
  { id: "son",      emoji: "👶", nameAr: "اِبْن",    romanized: "ibn",     nameEn: "Son",      generation: "children", color: "#0284c7", fact: "اِبْن means 'son' and 'أَبْنَاء' is the plural!" },
  { id: "daughter", emoji: "👧", nameAr: "بِنْت",   romanized: "bint",    nameEn: "Daughter", generation: "children", color: "#c026d3", fact: "بِنْت means 'girl' or 'daughter'!" },
  // Greetings
  { id: "husband", emoji: "💍", nameAr: "زَوْج",   romanized: "zawj",   nameEn: "Husband",  generation: "couple", color: "#1d4ed8", fact: "زَوْج can also mean 'pair' in Arabic!" },
  { id: "wife",    emoji: "💍", nameAr: "زَوْجَة", romanized: "zawja",  nameEn: "Wife",     generation: "couple", color: "#be185d", fact: "زَوْجَة is the feminine form of زَوْج!" },
];

const GENERATIONS = [
  { id: "grandparents", label: "Grandparents", emoji: "👴👵" },
  { id: "parents",      label: "Parents & Relatives", emoji: "👨👩" },
  { id: "siblings",     label: "Siblings",    emoji: "👦👧" },
  { id: "me",           label: "Me",          emoji: "🧒" },
  { id: "children",     label: "Children",    emoji: "👶" },
  { id: "couple",       label: "Couple",      emoji: "💍" },
];

const PHRASES = [
  { arabic: "أُحِبُّ عَائِلَتِي", romanized: "uhibbu 'aailati", english: "I love my family" },
  { arabic: "أَهْلِي وَسَهْلِي", romanized: "ahlan wa sahlan", english: "Welcome (family greeting)" },
  { arabic: "بَيْتِي جَنَّتِي", romanized: "bayti jannati", english: "Home is my paradise" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

export default function Family() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [selected, setSelected] = useState<typeof MEMBERS[0] | null>(null);

  const handleSpeak = (member: typeof MEMBERS[0]) => {
    setSpeaking(member.id);
    speakArabic(member.nameAr);
    setTimeout(() => setSpeaking(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Family Members</h1>
          <p className="text-xs text-muted-foreground">أَفْرَاد الْعَائِلَة • Tap to hear Arabic</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-5">
        {/* Intro banner */}
        <div className="bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-4 text-center">
          <p className="font-arabic text-3xl text-rose-600 mb-1" dir="rtl">عَائِلَة</p>
          <p className="text-xs text-muted-foreground italic mb-1">aailah</p>
          <p className="text-sm font-bold text-rose-700">Family — the most important word in Arabic culture!</p>
        </div>

        {/* Selected detail */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-3xl border-2 p-5 space-y-3"
              style={{ background: `${selected.color}12`, borderColor: selected.color }}
            >
              <div className="flex items-center gap-4">
                <span className="text-6xl">{selected.emoji}</span>
                <div className="flex-1">
                  <p className="font-arabic text-3xl font-black" style={{ color: selected.color }} dir="rtl">{selected.nameAr}</p>
                  <p className="text-xs text-muted-foreground italic">{selected.romanized}</p>
                  <p className="text-xl font-extrabold">{selected.nameEn}</p>
                  <p className="text-xs text-muted-foreground mt-1">💡 {selected.fact}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleSpeak(selected)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-white active:scale-95 transition-all" style={{ background: selected.color }}>
                  <Volume2 size={15} />{speaking === selected.id ? "Speaking…" : `Hear "${selected.nameAr}"`}
                </button>
                <button onClick={() => setSelected(null)} className="px-4 rounded-2xl bg-muted text-muted-foreground text-sm font-bold">✕</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Family tree by generation */}
        {GENERATIONS.map((gen) => {
          const genMembers = MEMBERS.filter((m) => m.generation === gen.id);
          if (!genMembers.length) return null;
          return (
            <div key={gen.id}>
              <div className="flex items-center gap-2 mb-2.5 px-1">
                <span>{gen.emoji}</span>
                <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide">{gen.label}</p>
              </div>
              <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {genMembers.map((member) => (
                  <motion.button
                    key={member.id}
                    variants={item}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => { setSelected(selected?.id === member.id ? null : member); handleSpeak(member); }}
                    className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === member.id ? "shadow-md" : "border-border bg-card hover:border-primary/30"}`}
                    style={selected?.id === member.id ? { background: `${member.color}18`, borderColor: member.color } : {}}
                  >
                    <span className="text-4xl">{member.emoji}</span>
                    <p className="font-arabic text-base font-black" style={{ color: member.color }} dir="rtl">{member.nameAr}</p>
                    <p className="text-[9px] text-muted-foreground italic">{member.romanized}</p>
                    <p className="text-xs font-semibold text-foreground text-center leading-tight">{member.nameEn}</p>
                    <Volume2 size={11} style={{ color: speaking === member.id ? member.color : undefined }} className={speaking === member.id ? "animate-pulse" : "text-muted-foreground/40"} />
                  </motion.button>
                ))}
              </motion.div>
            </div>
          );
        })}

        {/* Phrases */}
        <div className="bg-muted/60 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-3">Family Phrases</p>
          <div className="space-y-3">
            {PHRASES.map((p) => (
              <button
                key={p.arabic}
                onClick={() => speakArabic(p.arabic)}
                className="w-full flex items-center gap-3 p-3 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all text-left"
              >
                <Volume2 size={14} className="text-primary flex-shrink-0" />
                <div>
                  <p className="font-arabic text-lg font-bold text-primary" dir="rtl">{p.arabic}</p>
                  <p className="text-xs text-muted-foreground italic">{p.romanized}</p>
                  <p className="text-xs font-semibold text-foreground">{p.english}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
