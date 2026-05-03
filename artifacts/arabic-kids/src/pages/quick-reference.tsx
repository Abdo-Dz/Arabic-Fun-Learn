import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const LETTERS = [
  { ar: "أ", name: "Alif", sound: "a/ā" },   { ar: "ب", name: "Ba", sound: "b" },
  { ar: "ت", name: "Ta", sound: "t" },        { ar: "ث", name: "Tha", sound: "th" },
  { ar: "ج", name: "Jim", sound: "j" },       { ar: "ح", name: "Ha", sound: "ḥ" },
  { ar: "خ", name: "Kha", sound: "kh" },      { ar: "د", name: "Dal", sound: "d" },
  { ar: "ذ", name: "Dhal", sound: "dh" },     { ar: "ر", name: "Ra", sound: "r" },
  { ar: "ز", name: "Zay", sound: "z" },       { ar: "س", name: "Sin", sound: "s" },
  { ar: "ش", name: "Shin", sound: "sh" },     { ar: "ص", name: "Sad", sound: "ṣ" },
  { ar: "ض", name: "Dad", sound: "ḍ" },       { ar: "ط", name: "Ta", sound: "ṭ" },
  { ar: "ظ", name: "Dha", sound: "ẓ" },       { ar: "ع", name: "'Ayn", sound: "'" },
  { ar: "غ", name: "Ghayn", sound: "gh" },    { ar: "ف", name: "Fa", sound: "f" },
  { ar: "ق", name: "Qaf", sound: "q" },       { ar: "ك", name: "Kaf", sound: "k" },
  { ar: "ل", name: "Lam", sound: "l" },       { ar: "م", name: "Mim", sound: "m" },
  { ar: "ن", name: "Nun", sound: "n" },       { ar: "ه", name: "Ha", sound: "h" },
  { ar: "و", name: "Waw", sound: "w/ū" },     { ar: "ي", name: "Ya", sound: "y/ī" },
];

const NUMBERS = [
  { ar: "١", arabic: "وَاحِد", english: "One", n: 1 },
  { ar: "٢", arabic: "اِثْنَان", english: "Two", n: 2 },
  { ar: "٣", arabic: "ثَلَاثَة", english: "Three", n: 3 },
  { ar: "٤", arabic: "أَرْبَعَة", english: "Four", n: 4 },
  { ar: "٥", arabic: "خَمْسَة", english: "Five", n: 5 },
  { ar: "٦", arabic: "سِتَّة", english: "Six", n: 6 },
  { ar: "٧", arabic: "سَبْعَة", english: "Seven", n: 7 },
  { ar: "٨", arabic: "ثَمَانِيَة", english: "Eight", n: 8 },
  { ar: "٩", arabic: "تِسْعَة", english: "Nine", n: 9 },
  { ar: "١٠", arabic: "عَشَرَة", english: "Ten", n: 10 },
];

const COLORS = [
  { arabic: "أَحْمَر", english: "Red", hex: "#ef4444" },
  { arabic: "أَزْرَق", english: "Blue", hex: "#3b82f6" },
  { arabic: "أَخْضَر", english: "Green", hex: "#22c55e" },
  { arabic: "أَصْفَر", english: "Yellow", hex: "#eab308" },
  { arabic: "أَبْيَض", english: "White", hex: "#e5e7eb", textDark: true },
  { arabic: "أَسْوَد", english: "Black", hex: "#111827" },
  { arabic: "بُرْتُقَالِي", english: "Orange", hex: "#f97316" },
  { arabic: "بَنَفْسَجِي", english: "Purple", hex: "#a855f7" },
  { arabic: "وَرْدِي", english: "Pink", hex: "#ec4899" },
  { arabic: "بُنِّي", english: "Brown", hex: "#a16207" },
];

const PHRASES = [
  { arabic: "مَرْحَبًا", romanized: "MarHaban", english: "Hello" },
  { arabic: "شُكْرًا", romanized: "Shukran", english: "Thank you" },
  { arabic: "مِنْ فَضْلِكَ", romanized: "Min faDlik", english: "Please" },
  { arabic: "مَعَ السَّلَامَة", romanized: "Ma'a s-salaama", english: "Goodbye" },
  { arabic: "نَعَم", romanized: "Na'am", english: "Yes" },
  { arabic: "لَا", romanized: "Laa", english: "No" },
  { arabic: "كَيْفَ حَالُكَ؟", romanized: "Kayfa Haaluk?", english: "How are you?" },
  { arabic: "أَنَا بِخَيْر", romanized: "Ana bikhayr", english: "I'm fine" },
  { arabic: "مَا اسْمُكَ؟", romanized: "Ma smuk?", english: "What is your name?" },
  { arabic: "اسْمِي...", romanized: "Ismee...", english: "My name is..." },
  { arabic: "أُحِبُّكَ", romanized: "UHibbuk", english: "I love you" },
  { arabic: "أُرِيد", romanized: "Ureed", english: "I want" },
];

const HARAKAT = [
  { mark: "فَ", name: "Fatha", desc: "Short /a/ sound — 'fa'" },
  { mark: "فِ", name: "Kasra", desc: "Short /i/ sound — 'fi'" },
  { mark: "فُ", name: "Damma", desc: "Short /u/ sound — 'fu'" },
  { mark: "فْ", name: "Sukun", desc: "No vowel — consonant only" },
  { mark: "فَّ", name: "Shadda", desc: "Double/stressed consonant" },
  { mark: "فً", name: "Tanwin Fath", desc: "'-an' ending (indefinite)" },
];

const TABS = ["Alphabet", "Numbers", "Colors", "Phrases", "Vowels"];

export default function QuickReference() {
  const [tab, setTab] = useState("Alphabet");
  const [speaking, setSpeaking] = useState<string | null>(null);

  const speak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 1800);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/"><button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button></Link>
        <div>
          <h1 className="text-xl font-extrabold">Quick Reference — مَرْجِع سَرِيع</h1>
          <p className="text-xs text-muted-foreground">Your Arabic study cheat sheet</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Tab bar */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl font-bold text-xs transition-all ${tab === t ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Alphabet */}
        {tab === "Alphabet" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="mb-3 bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
              <strong>28 letters</strong> — Arabic is written right-to-left. Tap any letter to hear it!
            </div>
            <div className="grid grid-cols-4 gap-2">
              {LETTERS.map((l, i) => (
                <motion.button key={l.ar} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                  whileTap={{ scale: 0.88 }} onClick={() => speak(l.ar, l.ar)}
                  className={`rounded-xl border-2 p-2.5 flex flex-col items-center gap-1 transition-all ${speaking === l.ar ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"}`}>
                  <span className="font-arabic text-2xl font-black text-primary">{l.ar}</span>
                  <span className="text-[10px] font-bold text-foreground leading-none">{l.name}</span>
                  <span className="text-[9px] text-muted-foreground bg-muted rounded px-1">{l.sound}</span>
                </motion.button>
              ))}
            </div>
            <div className="mt-3 bg-muted/50 rounded-xl p-3 text-xs text-muted-foreground">
              💡 <strong>Tip:</strong> Letters change shape depending on their position (beginning, middle, end, or standalone). See the <Link href="/letter-forms" className="text-primary underline">Letter Forms</Link> page for details.
            </div>
          </motion.div>
        )}

        {/* Numbers */}
        {tab === "Numbers" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900">
              Arabic numerals are written left-to-right. Arabic uses both Western (0–9) and Eastern Arabic numerals (٠–٩)!
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {NUMBERS.map((n) => (
                <button key={n.n} onClick={() => speak(n.arabic, n.arabic)}
                  className={`rounded-xl border-2 p-3 flex items-center gap-3 text-left transition-all ${speaking === n.arabic ? "border-blue-400 bg-blue-50" : "border-border bg-card hover:border-blue-300"}`}>
                  <span className="text-3xl font-black text-blue-700 w-10 text-center">{n.ar}</span>
                  <div>
                    <p className="font-arabic text-lg font-black text-foreground" dir="rtl">{n.arabic}</p>
                    <p className="text-xs text-muted-foreground">{n.english}</p>
                  </div>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-5 gap-2 bg-muted/50 rounded-xl p-3">
              <p className="col-span-5 text-xs font-extrabold text-muted-foreground mb-1">Eastern Arabic numerals</p>
              {["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"].map((d, i) => (
                <div key={d} className="flex flex-col items-center">
                  <span className="font-arabic text-xl font-black text-primary">{d}</span>
                  <span className="text-xs text-muted-foreground">{i}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Colors */}
        {tab === "Colors" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-900">
              Colors in Arabic change for masculine/feminine and plural. These are the masculine singular forms.
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {COLORS.map((c) => (
                <button key={c.arabic} onClick={() => speak(c.arabic, c.arabic)}
                  style={{ borderColor: c.hex }}
                  className={`rounded-xl border-2 p-3 flex items-center gap-3 text-left transition-all bg-card hover:opacity-90 active:scale-[0.97]`}>
                  <div className="w-10 h-10 rounded-xl flex-shrink-0 border border-border/20" style={{ backgroundColor: c.hex }} />
                  <div>
                    <p className="font-arabic text-lg font-black text-foreground" dir="rtl">{c.arabic}</p>
                    <p className="text-xs text-muted-foreground">{c.english}</p>
                  </div>
                  <Volume2 size={12} className={`ml-auto ${speaking === c.arabic ? "animate-pulse text-primary" : "text-muted-foreground/30"}`} />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Phrases */}
        {tab === "Phrases" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-xs text-green-900 mb-1">
              Essential Arabic phrases for beginners. Tap any to hear pronunciation!
            </div>
            {PHRASES.map((p) => (
              <button key={p.arabic} onClick={() => speak(p.arabic, p.arabic)}
                className={`w-full rounded-xl border-2 px-4 py-3 flex items-center gap-3 text-left transition-all ${speaking === p.arabic ? "border-green-400 bg-green-50" : "border-border bg-card hover:border-green-300"}`}>
                <div className="flex-1">
                  <p className="font-arabic text-xl font-black text-foreground" dir="rtl">{p.arabic}</p>
                  <p className="text-xs text-muted-foreground italic">{p.romanized}</p>
                  <p className="text-sm font-bold text-foreground">{p.english}</p>
                </div>
                <Volume2 size={16} style={{ color: speaking === p.arabic ? "#16a34a" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/30"} />
              </button>
            ))}
          </motion.div>
        )}

        {/* Vowels / Harakat */}
        {tab === "Vowels" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 text-xs text-purple-900">
              <strong>Harakat (حَرَكَات)</strong> are small diacritical marks written above or below letters to show short vowel sounds. Mostly used in children's books and the Quran.
            </div>
            <div className="grid grid-cols-2 gap-3">
              {HARAKAT.map((h) => (
                <div key={h.name} className="rounded-xl border-2 border-purple-200 bg-purple-50 p-4 flex flex-col items-center gap-2 text-center">
                  <span className="font-arabic text-4xl font-black text-purple-700">{h.mark}</span>
                  <p className="font-bold text-sm text-foreground">{h.name}</p>
                  <p className="text-xs text-muted-foreground">{h.desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-muted/50 rounded-xl p-4 space-y-2">
              <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide">Long Vowels (Madd)</p>
              {[
                { ar: "آ / ا", desc: "Long ā — like 'father'", example: "كِتَاب (kitaab)" },
                { ar: "و", desc: "Long ū — like 'moon'", example: "نُور (noor)" },
                { ar: "ي", desc: "Long ī — like 'seen'", example: "كَبِير (kabeer)" },
              ].map((v) => (
                <div key={v.ar} className="flex items-center gap-3 bg-card rounded-lg px-3 py-2">
                  <span className="font-arabic text-2xl font-black text-primary w-10 text-center">{v.ar}</span>
                  <div>
                    <p className="text-sm font-bold text-foreground">{v.desc}</p>
                    <p className="text-xs text-muted-foreground">{v.example}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/harakat">
              <button className="w-full bg-purple-600 text-white font-bold rounded-xl py-3 text-sm">
                → Full Harakat Lesson
              </button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
