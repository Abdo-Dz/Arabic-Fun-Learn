import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

type Conjugation = { arabic: string; romanized: string };
type TenseMap = Record<string, Conjugation>;

const PRONOUNS: { id: string; arabic: string; roman: string; english: string; color: string }[] = [
  { id: "huwa",   arabic: "هُوَ",  roman: "huwa",   english: "He",     color: "#059669" },
  { id: "hiya",   arabic: "هِيَ",  roman: "hiya",   english: "She",    color: "#db2777" },
  { id: "ana",    arabic: "أَنَا", roman: "ana",    english: "I",      color: "#7c3aed" },
  { id: "nahnu",  arabic: "نَحْنُ",roman: "nahnu",  english: "We",     color: "#0891b2" },
  { id: "anta",   arabic: "أَنْتَ",roman: "anta",   english: "You (m)",color: "#2563eb" },
  { id: "anti",   arabic: "أَنْتِ",roman: "anti",   english: "You (f)",color: "#e11d48" },
];

const VERBS = [
  {
    id: "kataba",
    emoji: "✍️",
    root: "ك-ت-ب",
    infinitive: "كَتَبَ",
    romanized: "kataba",
    meaning: "To Write",
    color: "#6366f1",
    past: {
      huwa:  { arabic: "كَتَبَ",   romanized: "kataba" },
      hiya:  { arabic: "كَتَبَتْ", romanized: "katabat" },
      ana:   { arabic: "كَتَبْتُ", romanized: "katabtu" },
      nahnu: { arabic: "كَتَبْنَا",romanized: "katabna" },
      anta:  { arabic: "كَتَبْتَ", romanized: "katabta" },
      anti:  { arabic: "كَتَبْتِ", romanized: "katabti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَكْتُبُ",   romanized: "yaktubu" },
      hiya:  { arabic: "تَكْتُبُ",   romanized: "taktubu" },
      ana:   { arabic: "أَكْتُبُ",   romanized: "aktubu" },
      nahnu: { arabic: "نَكْتُبُ",   romanized: "naktubu" },
      anta:  { arabic: "تَكْتُبُ",   romanized: "taktubu" },
      anti:  { arabic: "تَكْتُبِينَ",romanized: "taktubeen" },
    } as TenseMap,
  },
  {
    id: "qara2a",
    emoji: "📖",
    root: "ق-ر-أ",
    infinitive: "قَرَأَ",
    romanized: "qara'a",
    meaning: "To Read",
    color: "#0891b2",
    past: {
      huwa:  { arabic: "قَرَأَ",   romanized: "qara'a" },
      hiya:  { arabic: "قَرَأَتْ", romanized: "qara'at" },
      ana:   { arabic: "قَرَأْتُ", romanized: "qara'tu" },
      nahnu: { arabic: "قَرَأْنَا",romanized: "qara'na" },
      anta:  { arabic: "قَرَأْتَ", romanized: "qara'ta" },
      anti:  { arabic: "قَرَأْتِ", romanized: "qara'ti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَقْرَأُ",   romanized: "yaqra'u" },
      hiya:  { arabic: "تَقْرَأُ",   romanized: "taqra'u" },
      ana:   { arabic: "أَقْرَأُ",   romanized: "aqra'u" },
      nahnu: { arabic: "نَقْرَأُ",   romanized: "naqra'u" },
      anta:  { arabic: "تَقْرَأُ",   romanized: "taqra'u" },
      anti:  { arabic: "تَقْرَئِينَ",romanized: "taqra'een" },
    } as TenseMap,
  },
  {
    id: "akala",
    emoji: "🍽️",
    root: "أ-ك-ل",
    infinitive: "أَكَلَ",
    romanized: "akala",
    meaning: "To Eat",
    color: "#d97706",
    past: {
      huwa:  { arabic: "أَكَلَ",   romanized: "akala" },
      hiya:  { arabic: "أَكَلَتْ", romanized: "akalat" },
      ana:   { arabic: "أَكَلْتُ", romanized: "akaltu" },
      nahnu: { arabic: "أَكَلْنَا",romanized: "akalna" },
      anta:  { arabic: "أَكَلْتَ", romanized: "akalta" },
      anti:  { arabic: "أَكَلْتِ", romanized: "akalti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَأْكُلُ",   romanized: "ya'kulu" },
      hiya:  { arabic: "تَأْكُلُ",   romanized: "ta'kulu" },
      ana:   { arabic: "آكُلُ",      romanized: "aakulu" },
      nahnu: { arabic: "نَأْكُلُ",   romanized: "na'kulu" },
      anta:  { arabic: "تَأْكُلُ",   romanized: "ta'kulu" },
      anti:  { arabic: "تَأْكُلِينَ",romanized: "ta'kuleen" },
    } as TenseMap,
  },
  {
    id: "shariba",
    emoji: "🥤",
    root: "ش-ر-ب",
    infinitive: "شَرِبَ",
    romanized: "shariba",
    meaning: "To Drink",
    color: "#0ea5e9",
    past: {
      huwa:  { arabic: "شَرِبَ",   romanized: "shariba" },
      hiya:  { arabic: "شَرِبَتْ", romanized: "sharibat" },
      ana:   { arabic: "شَرِبْتُ", romanized: "sharibtu" },
      nahnu: { arabic: "شَرِبْنَا",romanized: "sharibna" },
      anta:  { arabic: "شَرِبْتَ", romanized: "sharibta" },
      anti:  { arabic: "شَرِبْتِ", romanized: "sharibti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَشْرَبُ",   romanized: "yashrabu" },
      hiya:  { arabic: "تَشْرَبُ",   romanized: "tashrabu" },
      ana:   { arabic: "أَشْرَبُ",   romanized: "ashrabu" },
      nahnu: { arabic: "نَشْرَبُ",   romanized: "nashrabu" },
      anta:  { arabic: "تَشْرَبُ",   romanized: "tashrabu" },
      anti:  { arabic: "تَشْرَبِينَ",romanized: "tashrabeen" },
    } as TenseMap,
  },
  {
    id: "dhahaba",
    emoji: "🚶",
    root: "ذ-ه-ب",
    infinitive: "ذَهَبَ",
    romanized: "dhahaba",
    meaning: "To Go",
    color: "#16a34a",
    past: {
      huwa:  { arabic: "ذَهَبَ",   romanized: "dhahaba" },
      hiya:  { arabic: "ذَهَبَتْ", romanized: "dhahabat" },
      ana:   { arabic: "ذَهَبْتُ", romanized: "dhahabtu" },
      nahnu: { arabic: "ذَهَبْنَا",romanized: "dhahabna" },
      anta:  { arabic: "ذَهَبْتَ", romanized: "dhahabta" },
      anti:  { arabic: "ذَهَبْتِ", romanized: "dhahabti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَذْهَبُ",   romanized: "yadh-habu" },
      hiya:  { arabic: "تَذْهَبُ",   romanized: "tadh-habu" },
      ana:   { arabic: "أَذْهَبُ",   romanized: "adh-habu" },
      nahnu: { arabic: "نَذْهَبُ",   romanized: "nadh-habu" },
      anta:  { arabic: "تَذْهَبُ",   romanized: "tadh-habu" },
      anti:  { arabic: "تَذْهَبِينَ",romanized: "tadh-habeen" },
    } as TenseMap,
  },
  {
    id: "la3iba",
    emoji: "⚽",
    root: "ل-ع-ب",
    infinitive: "لَعِبَ",
    romanized: "la'iba",
    meaning: "To Play",
    color: "#f97316",
    past: {
      huwa:  { arabic: "لَعِبَ",   romanized: "la'iba" },
      hiya:  { arabic: "لَعِبَتْ", romanized: "la'ibat" },
      ana:   { arabic: "لَعِبْتُ", romanized: "la'ibtu" },
      nahnu: { arabic: "لَعِبْنَا",romanized: "la'ibna" },
      anta:  { arabic: "لَعِبْتَ", romanized: "la'ibta" },
      anti:  { arabic: "لَعِبْتِ", romanized: "la'ibti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَلْعَبُ",   romanized: "yal'abu" },
      hiya:  { arabic: "تَلْعَبُ",   romanized: "tal'abu" },
      ana:   { arabic: "أَلْعَبُ",   romanized: "al'abu" },
      nahnu: { arabic: "نَلْعَبُ",   romanized: "nal'abu" },
      anta:  { arabic: "تَلْعَبُ",   romanized: "tal'abu" },
      anti:  { arabic: "تَلْعَبِينَ",romanized: "tal'abeen" },
    } as TenseMap,
  },
  {
    id: "darasa",
    emoji: "📚",
    root: "د-ر-س",
    infinitive: "دَرَسَ",
    romanized: "darasa",
    meaning: "To Study",
    color: "#7c3aed",
    past: {
      huwa:  { arabic: "دَرَسَ",   romanized: "darasa" },
      hiya:  { arabic: "دَرَسَتْ", romanized: "darasat" },
      ana:   { arabic: "دَرَسْتُ", romanized: "darastu" },
      nahnu: { arabic: "دَرَسْنَا",romanized: "darasna" },
      anta:  { arabic: "دَرَسْتَ", romanized: "darasta" },
      anti:  { arabic: "دَرَسْتِ", romanized: "darasti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَدْرُسُ",   romanized: "yadrusu" },
      hiya:  { arabic: "تَدْرُسُ",   romanized: "tadrusu" },
      ana:   { arabic: "أَدْرُسُ",   romanized: "adrusu" },
      nahnu: { arabic: "نَدْرُسُ",   romanized: "nadrusu" },
      anta:  { arabic: "تَدْرُسُ",   romanized: "tadrusu" },
      anti:  { arabic: "تَدْرُسِينَ",romanized: "tadruseen" },
    } as TenseMap,
  },
  {
    id: "fataHa",
    emoji: "🚪",
    root: "ف-ت-ح",
    infinitive: "فَتَحَ",
    romanized: "fataHa",
    meaning: "To Open",
    color: "#e11d48",
    past: {
      huwa:  { arabic: "فَتَحَ",   romanized: "fataHa" },
      hiya:  { arabic: "فَتَحَتْ", romanized: "fataHat" },
      ana:   { arabic: "فَتَحْتُ", romanized: "fataHtu" },
      nahnu: { arabic: "فَتَحْنَا",romanized: "fataHna" },
      anta:  { arabic: "فَتَحْتَ", romanized: "fataHta" },
      anti:  { arabic: "فَتَحْتِ", romanized: "fataHti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَفْتَحُ",   romanized: "yaftaHu" },
      hiya:  { arabic: "تَفْتَحُ",   romanized: "taftaHu" },
      ana:   { arabic: "أَفْتَحُ",   romanized: "aftaHu" },
      nahnu: { arabic: "نَفْتَحُ",   romanized: "naftaHu" },
      anta:  { arabic: "تَفْتَحُ",   romanized: "taftaHu" },
      anti:  { arabic: "تَفْتَحِينَ",romanized: "taftaHeen" },
    } as TenseMap,
  },
  {
    id: "nama",
    emoji: "😴",
    root: "ن-و-م",
    infinitive: "نَامَ",
    romanized: "naama",
    meaning: "To Sleep",
    color: "#4f46e5",
    past: {
      huwa:  { arabic: "نَامَ",   romanized: "naama" },
      hiya:  { arabic: "نَامَتْ", romanized: "naamat" },
      ana:   { arabic: "نِمْتُ",  romanized: "nimtu" },
      nahnu: { arabic: "نِمْنَا", romanized: "nimna" },
      anta:  { arabic: "نِمْتَ",  romanized: "nimta" },
      anti:  { arabic: "نِمْتِ",  romanized: "nimti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَنَامُ",   romanized: "yanaamu" },
      hiya:  { arabic: "تَنَامُ",   romanized: "tanaamu" },
      ana:   { arabic: "أَنَامُ",   romanized: "anaamu" },
      nahnu: { arabic: "نَنَامُ",   romanized: "nanaamu" },
      anta:  { arabic: "تَنَامُ",   romanized: "tanaamu" },
      anti:  { arabic: "تَنَامِينَ",romanized: "tanaameen" },
    } as TenseMap,
  },
  {
    id: "jalasa",
    emoji: "🪑",
    root: "ج-ل-س",
    infinitive: "جَلَسَ",
    romanized: "jalasa",
    meaning: "To Sit",
    color: "#0284c7",
    past: {
      huwa:  { arabic: "جَلَسَ",   romanized: "jalasa" },
      hiya:  { arabic: "جَلَسَتْ", romanized: "jalasat" },
      ana:   { arabic: "جَلَسْتُ", romanized: "jalastu" },
      nahnu: { arabic: "جَلَسْنَا",romanized: "jalasna" },
      anta:  { arabic: "جَلَسْتَ", romanized: "jalasta" },
      anti:  { arabic: "جَلَسْتِ", romanized: "jalasti" },
    } as TenseMap,
    present: {
      huwa:  { arabic: "يَجْلِسُ",   romanized: "yajlisu" },
      hiya:  { arabic: "تَجْلِسُ",   romanized: "tajlisu" },
      ana:   { arabic: "أَجْلِسُ",   romanized: "ajlisu" },
      nahnu: { arabic: "نَجْلِسُ",   romanized: "najlisu" },
      anta:  { arabic: "تَجْلِسُ",   romanized: "tajlisu" },
      anti:  { arabic: "تَجْلِسِينَ",romanized: "tajliseen" },
    } as TenseMap,
  },
];

type Tense = "past" | "present";

export default function Verbs() {
  const [activeVerb, setActiveVerb] = useState(VERBS[0].id);
  const [tense, setTense] = useState<Tense>("past");
  const [speaking, setSpeaking] = useState<string | null>(null);

  const verb = VERBS.find((v) => v.id === activeVerb)!;

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const conjugations = tense === "past" ? verb.past : verb.present;

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Verbs — الأَفْعَال</h1>
          <p className="text-xs text-muted-foreground">Conjugation in past & present • Tap to hear</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Intro */}
        <div className="bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-200 rounded-2xl p-4 text-sm text-muted-foreground">
          <span className="font-extrabold text-foreground">Arabic verbs</span> change form based on <strong>who</strong> is doing the action, <strong>when</strong> (past/present), and <strong>gender</strong>. Tap any conjugated form to hear it!
        </div>

        {/* Verb picker */}
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">Pick a Verb</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {VERBS.map((v) => (
              <button
                key={v.id}
                onClick={() => setActiveVerb(v.id)}
                className={`flex-shrink-0 flex flex-col items-center gap-1 rounded-2xl border-2 px-3 py-2.5 transition-all ${activeVerb === v.id ? "border-transparent text-white shadow-md" : "border-border bg-card"}`}
                style={activeVerb === v.id ? { background: v.color } : {}}
              >
                <span className="text-xl">{v.emoji}</span>
                <span className="font-arabic text-sm font-bold" dir="rtl">{v.infinitive}</span>
                <span className="text-[10px] font-semibold">{v.meaning}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active verb card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={verb.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* Verb info */}
            <div className="rounded-3xl p-5 text-white" style={{ background: `linear-gradient(135deg, ${verb.color}dd, ${verb.color}99)` }}>
              <div className="flex items-center gap-4">
                <span className="text-5xl">{verb.emoji}</span>
                <div className="flex-1">
                  <button onClick={() => handleSpeak(verb.infinitive, "inf")} className="flex items-center gap-2 mb-1">
                    <span className="font-arabic text-4xl font-black text-white" dir="rtl">{verb.infinitive}</span>
                    <Volume2 size={16} className={speaking === "inf" ? "animate-pulse text-white/80" : "text-white/60"} />
                  </button>
                  <p className="text-white/80 text-sm italic">{verb.romanized}</p>
                  <p className="text-xl font-extrabold">{verb.meaning}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 bg-white/20 rounded-xl px-3 py-2">
                <span className="text-white/70 text-xs font-bold">Root:</span>
                <span className="font-arabic font-black text-white text-lg" dir="rtl">{verb.root}</span>
                <span className="text-white/70 text-xs ml-2">Three-letter root pattern (جَذْر)</span>
              </div>
            </div>

            {/* Tense toggle */}
            <div className="flex gap-2">
              {(["past", "present"] as Tense[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTense(t)}
                  className={`flex-1 rounded-2xl py-3 font-extrabold text-sm transition-all ${tense === t ? "text-white shadow-sm" : "bg-muted text-muted-foreground"}`}
                  style={tense === t ? { background: verb.color } : {}}
                >
                  {t === "past" ? "⏪ Past — ماضٍ" : "▶️ Present — مضارع"}
                </button>
              ))}
            </div>

            {/* Conjugation grid */}
            <div>
              <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">
                {tense === "past" ? "Past Tense Conjugation" : "Present Tense Conjugation"}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PRONOUNS.map((pron) => {
                  const conj = conjugations[pron.id];
                  const speakId = `${verb.id}-${tense}-${pron.id}`;
                  return (
                    <motion.button
                      key={pron.id}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => handleSpeak(conj.arabic, speakId)}
                      className={`rounded-2xl border-2 p-3 flex flex-col gap-1 text-left transition-all ${speaking === speakId ? "shadow-md border-transparent" : "border-border bg-card hover:border-primary/30"}`}
                      style={speaking === speakId ? { background: `${verb.color}18`, borderColor: verb.color } : {}}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-lg text-white" style={{ background: pron.color }}>{pron.english}</span>
                        <Volume2 size={11} style={{ color: speaking === speakId ? verb.color : undefined }} className={speaking === speakId ? "animate-pulse" : "text-muted-foreground/40"} />
                      </div>
                      <span className="font-arabic text-lg font-black" style={{ color: verb.color }} dir="rtl">{conj.arabic}</span>
                      <span className="text-[10px] text-muted-foreground italic">{conj.romanized}</span>
                      <span className="font-arabic text-xs text-muted-foreground" dir="rtl">{pron.arabic}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Pattern tip */}
            <div className="bg-muted/60 rounded-2xl p-4">
              <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">💡 Pattern Tip</p>
              {tense === "past" ? (
                <p className="text-sm text-foreground leading-relaxed">
                  Past tense adds <strong>suffixes</strong> after the verb root. <br/>
                  He: <span className="font-arabic" dir="rtl">فَعَلَ</span> | She: <span className="font-arabic" dir="rtl">فَعَلَتْ</span> | I: <span className="font-arabic" dir="rtl">فَعَلْتُ</span> | We: <span className="font-arabic" dir="rtl">فَعَلْنَا</span>
                </p>
              ) : (
                <p className="text-sm text-foreground leading-relaxed">
                  Present tense adds <strong>prefixes</strong> before the verb root.<br/>
                  He: <span className="font-arabic" dir="rtl">يَفْعَلُ</span> | She: <span className="font-arabic" dir="rtl">تَفْعَلُ</span> | I: <span className="font-arabic" dir="rtl">أَفْعَلُ</span> | We: <span className="font-arabic" dir="rtl">نَفْعَلُ</span>
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
