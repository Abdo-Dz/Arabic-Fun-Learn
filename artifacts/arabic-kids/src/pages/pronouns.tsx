import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const PRONOUN_GROUPS = [
  {
    label: "1st Person",
    labelAr: "المُتَكَلِّم",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    border: "border-violet-200",
    text: "text-violet-800",
    accent: "#7c3aed",
    pronouns: [
      {
        arabic: "أَنَا", romanized: "ana", english: "I / Me", emoji: "🧒",
        sentences: [
          { arabic: "أَنَا طَالِب", romanized: "ana Talib", english: "I am a student" },
          { arabic: "أَنَا أُحِبُّ الْعَرَبِيَّة", romanized: "ana uhibbu al-'arabiyya", english: "I love Arabic" },
        ],
        note: "Used by all genders",
      },
      {
        arabic: "نَحْنُ", romanized: "nahnu", english: "We / Us", emoji: "👨‍👩‍👧‍👦",
        sentences: [
          { arabic: "نَحْنُ أَصْدِقَاء", romanized: "nahnu asdiqa'", english: "We are friends" },
          { arabic: "نَحْنُ نَدْرُسُ", romanized: "nahnu nadrusu", english: "We study" },
        ],
        note: "Used for all genders",
      },
    ],
  },
  {
    label: "2nd Person — Masculine",
    labelAr: "المُخَاطَب (مُذَكَّر)",
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    accent: "#2563eb",
    pronouns: [
      {
        arabic: "أَنْتَ", romanized: "anta", english: "You (singular, male)", emoji: "👦",
        sentences: [
          { arabic: "أَنْتَ طَالِب", romanized: "anta Talib", english: "You are a student (m)" },
          { arabic: "أَنْتَ كَبِير", romanized: "anta kabeer", english: "You are big (m)" },
        ],
        note: "Speaking to one male",
      },
      {
        arabic: "أَنْتُمَا", romanized: "antuma", english: "You two (dual, both)", emoji: "👦👦",
        sentences: [
          { arabic: "أَنْتُمَا طَالِبَان", romanized: "antuma Taliban", english: "You two are students" },
        ],
        note: "For exactly two people (any gender)",
      },
      {
        arabic: "أَنْتُمْ", romanized: "antum", english: "You (plural, males / mixed)", emoji: "👨‍👦‍👦",
        sentences: [
          { arabic: "أَنْتُمْ أَذْكِيَاء", romanized: "antum adhkiya'", english: "You are smart" },
          { arabic: "أَنْتُمْ أَصْدِقَائِي", romanized: "antum asdiqa'i", english: "You are my friends" },
        ],
        note: "For 3+ people (male or mixed)",
      },
    ],
  },
  {
    label: "2nd Person — Feminine",
    labelAr: "المُخَاطَبَة (مُؤَنَّث)",
    color: "from-pink-500 to-rose-600",
    bg: "bg-pink-50",
    border: "border-pink-200",
    text: "text-pink-800",
    accent: "#db2777",
    pronouns: [
      {
        arabic: "أَنْتِ", romanized: "anti", english: "You (singular, female)", emoji: "👧",
        sentences: [
          { arabic: "أَنْتِ طَالِبَة", romanized: "anti Taliba", english: "You are a student (f)" },
          { arabic: "أَنْتِ جَمِيلَة", romanized: "anti jameela", english: "You are beautiful" },
        ],
        note: "Speaking to one female",
      },
      {
        arabic: "أَنْتُنَّ", romanized: "antunna", english: "You (plural, all female)", emoji: "👧👧",
        sentences: [
          { arabic: "أَنْتُنَّ طَالِبَات", romanized: "antunna Talibat", english: "You are (female) students" },
        ],
        note: "For 3+ females only",
      },
    ],
  },
  {
    label: "3rd Person — Masculine",
    labelAr: "الغَائِب (مُذَكَّر)",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-800",
    accent: "#059669",
    pronouns: [
      {
        arabic: "هُوَ", romanized: "huwa", english: "He / It (male)", emoji: "👨",
        sentences: [
          { arabic: "هُوَ مُعَلِّم", romanized: "huwa mu'allim", english: "He is a teacher" },
          { arabic: "هُوَ يَلْعَبُ", romanized: "huwa yal'abu", english: "He plays" },
        ],
        note: "Also used for male objects/things",
      },
      {
        arabic: "هُمَا", romanized: "huma", english: "They two (dual, male or both)", emoji: "👨👨",
        sentences: [
          { arabic: "هُمَا صَدِيقَان", romanized: "huma Sadiqan", english: "They two are friends" },
        ],
        note: "For exactly two males (or male+female)",
      },
      {
        arabic: "هُمْ", romanized: "hum", english: "They (males / mixed group)", emoji: "👨‍👦‍👦",
        sentences: [
          { arabic: "هُمْ طُلَّاب", romanized: "hum Tullab", english: "They are students" },
          { arabic: "هُمْ يَدْرُسُونَ", romanized: "hum yadrusoon", english: "They study" },
        ],
        note: "For 3+ males (or mixed group)",
      },
    ],
  },
  {
    label: "3rd Person — Feminine",
    labelAr: "الغَائِبَة (مُؤَنَّث)",
    color: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    accent: "#d97706",
    pronouns: [
      {
        arabic: "هِيَ", romanized: "hiya", english: "She / It (female)", emoji: "👩",
        sentences: [
          { arabic: "هِيَ مُعَلِّمَة", romanized: "hiya mu'allima", english: "She is a teacher" },
          { arabic: "هِيَ تَقْرَأُ", romanized: "hiya taqra'u", english: "She reads" },
        ],
        note: "Also used for female objects",
      },
      {
        arabic: "هُمَا", romanized: "huma", english: "They two (dual, female)", emoji: "👩👩",
        sentences: [
          { arabic: "هُمَا طَالِبَتَان", romanized: "huma Talibatan", english: "They two are (female) students" },
        ],
        note: "Same word as dual male!",
      },
      {
        arabic: "هُنَّ", romanized: "hunna", english: "They (all female)", emoji: "👩‍👧‍👧",
        sentences: [
          { arabic: "هُنَّ طَالِبَات", romanized: "hunna Talibat", english: "They are (female) students" },
        ],
        note: "For 3+ females only",
      },
    ],
  },
];

const QUICK_REF = [
  { arabic: "أَنَا", romanized: "ana", english: "I", color: "#7c3aed" },
  { arabic: "أَنْتَ", romanized: "anta", english: "You (m)", color: "#2563eb" },
  { arabic: "أَنْتِ", romanized: "anti", english: "You (f)", color: "#db2777" },
  { arabic: "هُوَ", romanized: "huwa", english: "He", color: "#059669" },
  { arabic: "هِيَ", romanized: "hiya", english: "She", color: "#d97706" },
  { arabic: "نَحْنُ", romanized: "nahnu", english: "We", color: "#7c3aed" },
  { arabic: "أَنْتُمْ", romanized: "antum", english: "You (pl)", color: "#2563eb" },
  { arabic: "هُمْ", romanized: "hum", english: "They (m)", color: "#059669" },
  { arabic: "هُنَّ", romanized: "hunna", english: "They (f)", color: "#d97706" },
];

export default function Pronouns() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Pronouns — الضَّمَائِر</h1>
          <p className="text-xs text-muted-foreground">Personal pronouns in Arabic • Tap to hear</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-5">
        {/* Quick reference card */}
        <div className="bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-violet-800 uppercase tracking-wide mb-3">Quick Reference</p>
          <div className="grid grid-cols-3 gap-2" dir="rtl">
            {QUICK_REF.map((p) => (
              <button
                key={p.arabic}
                onClick={() => handleSpeak(p.arabic, p.arabic)}
                className="flex flex-col items-center gap-0.5 bg-white/70 rounded-xl py-2 px-1 hover:bg-white transition-all active:scale-95"
              >
                <span className="font-arabic text-xl font-black" style={{ color: p.color }}>{p.arabic}</span>
                <span className="text-[9px] text-muted-foreground italic">{p.romanized}</span>
                <span className="text-[10px] font-semibold text-foreground">{p.english}</span>
                <Volume2 size={10} style={{ color: speaking === p.arabic ? p.color : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/30"} />
              </button>
            ))}
          </div>
        </div>

        {/* Intro note */}
        <div className="bg-muted/60 rounded-2xl p-4 text-sm text-muted-foreground leading-relaxed">
          <span className="font-extrabold text-foreground">Did you know?</span> Arabic has <strong>12 personal pronouns</strong> — separate pronouns for masculine/feminine, and even for <em>exactly two people</em> (dual form)! English just uses "you" and "they" for everything.
        </div>

        {/* Pronoun groups */}
        {PRONOUN_GROUPS.map((group) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className={`flex items-center gap-2 mb-2.5 px-1`}>
              <h2 className={`text-xs font-extrabold uppercase tracking-wide ${group.text}`}>{group.label}</h2>
              <span className="font-arabic text-xs text-muted-foreground" dir="rtl">({group.labelAr})</span>
            </div>
            <div className="space-y-2">
              {group.pronouns.map((pronoun) => {
                const isExpanded = expanded === pronoun.arabic;
                return (
                  <div
                    key={pronoun.arabic}
                    className={`rounded-2xl border-2 overflow-hidden transition-all ${isExpanded ? `${group.bg} ${group.border}` : "border-border bg-card"}`}
                  >
                    <div
                      className="w-full flex items-center gap-4 p-4 text-left cursor-pointer select-none"
                      role="button"
                      tabIndex={0}
                      onClick={() => setExpanded(isExpanded ? null : pronoun.arabic)}
                      onKeyDown={(e) => e.key === "Enter" && setExpanded(isExpanded ? null : pronoun.arabic)}
                    >
                      <span className="text-3xl">{pronoun.emoji}</span>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="font-arabic text-3xl font-black" style={{ color: group.accent }} dir="rtl">{pronoun.arabic}</span>
                          <span className="text-xs text-muted-foreground italic">{pronoun.romanized}</span>
                        </div>
                        <p className="text-sm font-bold text-foreground">{pronoun.english}</p>
                        <p className="text-xs text-muted-foreground">{pronoun.note}</p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleSpeak(pronoun.arabic, pronoun.arabic); }}
                        className="p-2.5 rounded-xl text-white active:scale-90 transition-all flex-shrink-0"
                        style={{ background: group.accent }}
                      >
                        <Volume2 size={15} className={speaking === pronoun.arabic ? "animate-pulse" : ""} />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 space-y-2">
                            <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide">Example Sentences</p>
                            {pronoun.sentences.map((s) => (
                              <button
                                key={s.arabic}
                                onClick={() => handleSpeak(s.arabic, s.arabic)}
                                className="w-full flex items-center gap-3 bg-white/70 rounded-2xl px-4 py-3 text-left hover:bg-white transition-all active:scale-[0.98]"
                              >
                                <div className="flex-1">
                                  <p className="font-arabic text-lg font-bold" style={{ color: group.accent }} dir="rtl">{s.arabic}</p>
                                  <p className="text-xs text-muted-foreground italic">{s.romanized}</p>
                                  <p className="text-sm font-semibold text-foreground">{s.english}</p>
                                </div>
                                <Volume2 size={14} style={{ color: speaking === s.arabic ? group.accent : undefined }} className={speaking === s.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Summary table */}
        <div className="bg-muted/60 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-3">Arabic Pronoun Summary</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left pb-2 font-bold text-muted-foreground">Person</th>
                  <th className="text-center pb-2 font-bold text-muted-foreground">Singular</th>
                  <th className="text-center pb-2 font-bold text-muted-foreground">Dual</th>
                  <th className="text-center pb-2 font-bold text-muted-foreground">Plural</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                {[
                  { person: "1st", singular: "أَنَا", dual: "—", plural: "نَحْنُ" },
                  { person: "2nd (m)", singular: "أَنْتَ", dual: "أَنْتُمَا", plural: "أَنْتُمْ" },
                  { person: "2nd (f)", singular: "أَنْتِ", dual: "أَنْتُمَا", plural: "أَنْتُنَّ" },
                  { person: "3rd (m)", singular: "هُوَ", dual: "هُمَا", plural: "هُمْ" },
                  { person: "3rd (f)", singular: "هِيَ", dual: "هُمَا", plural: "هُنَّ" },
                ].map((row) => (
                  <tr key={row.person} className="border-b border-border/40 last:border-0">
                    <td className="py-1.5 font-semibold text-foreground">{row.person}</td>
                    <td className="py-1.5 text-center font-arabic font-bold text-primary" dir="rtl">{row.singular}</td>
                    <td className="py-1.5 text-center font-arabic font-bold text-muted-foreground" dir="rtl">{row.dual}</td>
                    <td className="py-1.5 text-center font-arabic font-bold text-primary" dir="rtl">{row.plural}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
