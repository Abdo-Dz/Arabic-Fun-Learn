import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Info } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const LETTERS = [
  { letter: "أ", name: "Alef", nameAr: "أَلِف", sound: "/a/", isolated: "أ", initial: "أ", medial: "ـأ", final: "ـا", connects: false },
  { letter: "ب", name: "Ba", nameAr: "بَاء", sound: "/b/", isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب", connects: true },
  { letter: "ت", name: "Ta", nameAr: "تَاء", sound: "/t/", isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت", connects: true },
  { letter: "ث", name: "Tha", nameAr: "ثَاء", sound: "/th/", isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث", connects: true },
  { letter: "ج", name: "Jeem", nameAr: "جِيم", sound: "/j/", isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج", connects: true },
  { letter: "ح", name: "Ha", nameAr: "حَاء", sound: "/h/", isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح", connects: true },
  { letter: "خ", name: "Kha", nameAr: "خَاء", sound: "/kh/", isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ", connects: true },
  { letter: "د", name: "Dal", nameAr: "دَال", sound: "/d/", isolated: "د", initial: "د", medial: "ـد", final: "ـد", connects: false },
  { letter: "ذ", name: "Dhal", nameAr: "ذَال", sound: "/dh/", isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ", connects: false },
  { letter: "ر", name: "Ra", nameAr: "رَاء", sound: "/r/", isolated: "ر", initial: "ر", medial: "ـر", final: "ـر", connects: false },
  { letter: "ز", name: "Zay", nameAr: "زَاي", sound: "/z/", isolated: "ز", initial: "ز", medial: "ـز", final: "ـز", connects: false },
  { letter: "س", name: "Seen", nameAr: "سِين", sound: "/s/", isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس", connects: true },
  { letter: "ش", name: "Sheen", nameAr: "شِين", sound: "/sh/", isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش", connects: true },
  { letter: "ص", name: "Sad", nameAr: "صَاد", sound: "/s*/", isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص", connects: true },
  { letter: "ض", name: "Dad", nameAr: "ضَاد", sound: "/d*/", isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض", connects: true },
  { letter: "ط", name: "Tah", nameAr: "طَاء", sound: "/t*/", isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط", connects: true },
  { letter: "ظ", name: "Dha", nameAr: "ظَاء", sound: "/dh*/", isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ", connects: true },
  { letter: "ع", name: "Ayn", nameAr: "عَيْن", sound: "/'a/", isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع", connects: true },
  { letter: "غ", name: "Ghayn", nameAr: "غَيْن", sound: "/gh/", isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ", connects: true },
  { letter: "ف", name: "Fa", nameAr: "فَاء", sound: "/f/", isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف", connects: true },
  { letter: "ق", name: "Qaf", nameAr: "قَاف", sound: "/q/", isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق", connects: true },
  { letter: "ك", name: "Kaf", nameAr: "كَاف", sound: "/k/", isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك", connects: true },
  { letter: "ل", name: "Lam", nameAr: "لَام", sound: "/l/", isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل", connects: true },
  { letter: "م", name: "Meem", nameAr: "مِيم", sound: "/m/", isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم", connects: true },
  { letter: "ن", name: "Noon", nameAr: "نُون", sound: "/n/", isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن", connects: true },
  { letter: "ه", name: "Ha (end)", nameAr: "هَاء", sound: "/h/", isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه", connects: true },
  { letter: "و", name: "Waw", nameAr: "وَاو", sound: "/w/", isolated: "و", initial: "و", medial: "ـو", final: "ـو", connects: false },
  { letter: "ي", name: "Ya", nameAr: "يَاء", sound: "/y/", isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي", connects: true },
];

const FORM_LABELS = [
  { key: "isolated", label: "Alone", labelAr: "مُفْرَدَة", desc: "Used when a letter stands alone" },
  { key: "initial", label: "Start", labelAr: "أَوَّل الكَلِمَة", desc: "Used at the beginning of a word" },
  { key: "medial", label: "Middle", labelAr: "وَسَط الكَلِمَة", desc: "Used in the middle of a word" },
  { key: "final", label: "End", labelAr: "آخِر الكَلِمَة", desc: "Used at the end of a word" },
] as const;

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export default function LetterForms() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [showTip, setShowTip] = useState(true);

  const handleSpeak = (nameAr: string, id: string) => {
    setSpeaking(id);
    speakArabic(nameAr);
    setTimeout(() => setSpeaking(null), 1400);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/alphabet">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Letter Forms</h1>
          <p className="text-xs text-muted-foreground">أشكال الحروف • How letters change shape</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Explainer */}
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50 border border-blue-200 rounded-2xl p-4 relative"
          >
            <button onClick={() => setShowTip(false)} className="absolute top-3 right-3 text-blue-400 hover:text-blue-600 transition-colors">✕</button>
            <div className="flex gap-3">
              <Info size={18} className="text-blue-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-blue-900 text-sm mb-1">Arabic letters change shape!</p>
                <p className="text-xs text-blue-800">In Arabic, most letters have 4 forms depending on where they appear in a word — alone, at the start, in the middle, or at the end. 6 letters (like ر and و) only connect on the right side, so they have fewer distinct forms.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Form legend */}
        <div className="grid grid-cols-4 gap-2">
          {FORM_LABELS.map((f) => (
            <div key={f.key} className="bg-muted rounded-xl p-2.5 text-center">
              <p className="text-xs font-black text-foreground">{f.label}</p>
              <p className="font-arabic text-[10px] text-muted-foreground" dir="rtl">{f.labelAr}</p>
            </div>
          ))}
        </div>

        {/* Letters */}
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
          {LETTERS.map((l) => (
            <motion.div key={l.letter} variants={item} className="bg-card border border-border rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-primary/5 to-teal-50/50 border-b border-border">
                <div className="h-9 w-9 flex items-center justify-center">
                  <span className="font-arabic text-3xl font-black text-primary" dir="rtl">{l.letter}</span>
                </div>
                <div className="flex-1">
                  <p className="font-extrabold text-sm text-foreground">{l.name}</p>
                  <p className="text-xs text-muted-foreground">{l.sound} · {l.connects ? "connects both sides" : "connects right only"}</p>
                </div>
                <button
                  onClick={() => handleSpeak(l.nameAr, l.letter)}
                  className={`p-2 rounded-xl transition-all ${speaking === l.letter ? "bg-primary text-white" : "bg-muted hover:bg-primary/10"}`}
                >
                  <Volume2 size={14} className={speaking === l.letter ? "animate-pulse" : "text-primary"} />
                </button>
              </div>

              {/* Forms grid */}
              <div className="grid grid-cols-4 divide-x divide-border">
                {FORM_LABELS.map((f) => (
                  <div key={f.key} className="flex flex-col items-center py-3 px-2">
                    <div className="h-10 flex items-center justify-center">
                      <span className="font-arabic text-2xl font-bold text-foreground" dir="rtl">{l[f.key]}</span>
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground mt-1">{f.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
