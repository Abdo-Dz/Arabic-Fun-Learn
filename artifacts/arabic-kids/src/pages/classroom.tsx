import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Search } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const ITEMS = [
  { id: "kitaab", emoji: "📗", arabic: "كِتَاب", romanized: "kitaab", english: "Book", category: "supplies", sentence: "هَذَا كِتَاب عَرَبِيّ", sentenceEn: "This is an Arabic book" },
  { id: "qalam", emoji: "✏️", arabic: "قَلَم رَصَاص", romanized: "qalam rasaaS", english: "Pencil", category: "supplies", sentence: "الْقَلَمُ عَلَى الطَّاوِلَة", sentenceEn: "The pencil is on the table" },
  { id: "qalamHibr", emoji: "🖊️", arabic: "قَلَم حِبْر", romanized: "qalam hibr", english: "Pen", category: "supplies", sentence: "أَكْتُبُ بِالقَلَم", sentenceEn: "I write with a pen" },
  { id: "mimHaa", emoji: "🩹", arabic: "مِمْحَاة", romanized: "mimHaa", english: "Eraser", category: "supplies", sentence: "الْمِمْحَاةُ صَغِيرَة", sentenceEn: "The eraser is small" },
  { id: "mastara", emoji: "📏", arabic: "مِسْطَرَة", romanized: "mistara", english: "Ruler", category: "supplies", sentence: "الْمِسْطَرَةُ طَوِيلَة", sentenceEn: "The ruler is long" },
  { id: "miqaSS", emoji: "✂️", arabic: "مِقَصّ", romanized: "miqaSS", english: "Scissors", category: "supplies", sentence: "المِقَصُّ حَادّ", sentenceEn: "The scissors are sharp" },
  { id: "waraqa", emoji: "📄", arabic: "وَرَقَة", romanized: "waraqa", english: "Paper", category: "supplies", sentence: "أَكْتُبُ عَلَى الوَرَقَة", sentenceEn: "I write on the paper" },
  { id: "Haasib", emoji: "💻", arabic: "حَاسُوب", romanized: "Haasoob", english: "Computer", category: "supplies", sentence: "أَتَعَلَّمُ مِن الحَاسُوب", sentenceEn: "I learn from the computer" },
  { id: "Haqeebamadrasia", emoji: "🎒", arabic: "حَقِيبَة مَدْرَسِيَّة", romanized: "Haqeeba madrasiyya", english: "School Bag", category: "supplies", sentence: "حَقِيبَتِي ثَقِيلَة", sentenceEn: "My school bag is heavy" },
  { id: "daftar", emoji: "📓", arabic: "دَفْتَر", romanized: "daftar", english: "Notebook", category: "supplies", sentence: "أَكْتُبُ فِي الدَّفْتَر", sentenceEn: "I write in the notebook" },
  { id: "kursi", emoji: "🪑", arabic: "كُرْسِيّ", romanized: "kursiyy", english: "Chair", category: "furniture", sentence: "اِجْلِسْ عَلَى الكُرْسِيّ", sentenceEn: "Sit on the chair" },
  { id: "Taawila", emoji: "🪵", arabic: "طَاوِلَة", romanized: "Taawila", english: "Desk/Table", category: "furniture", sentence: "الطَّاوِلَةُ نَظِيفَة", sentenceEn: "The desk is clean" },
  { id: "sabhooRa", emoji: "🖊️", arabic: "سَبُّورَة", romanized: "sabbooRa", english: "Chalkboard", category: "furniture", sentence: "المُعَلِّمُ يَكْتُبُ عَلَى السَّبُّورَة", sentenceEn: "The teacher writes on the board" },
  { id: "baab", emoji: "🚪", arabic: "بَاب", romanized: "baab", english: "Door", category: "furniture", sentence: "افْتَحِ الْبَابَ", sentenceEn: "Open the door" },
  { id: "naafidha", emoji: "🪟", arabic: "نَافِذَة", romanized: "naafidha", english: "Window", category: "furniture", sentence: "النَّافِذَةُ مَفْتُوحَة", sentenceEn: "The window is open" },
  { id: "mu3allim", emoji: "👨‍🏫", arabic: "مُعَلِّم", romanized: "mu'allim", english: "Teacher (m)", category: "people", sentence: "المُعَلِّمُ يَشْرَح الدَّرْس", sentenceEn: "The teacher explains the lesson" },
  { id: "mu3allima", emoji: "👩‍🏫", arabic: "مُعَلِّمَة", romanized: "mu'allima", english: "Teacher (f)", category: "people", sentence: "المُعَلِّمَةُ لَطِيفَة", sentenceEn: "The female teacher is kind" },
  { id: "Taalib", emoji: "👦", arabic: "طَالِب", romanized: "Taalib", english: "Student (m)", category: "people", sentence: "الطَّالِبُ يَدْرُس", sentenceEn: "The student studies" },
  { id: "Taaliba", emoji: "👧", arabic: "طَالِبَة", romanized: "Taaliba", english: "Student (f)", category: "people", sentence: "الطَّالِبَةُ ذَكِيَّة", sentenceEn: "The female student is smart" },
  { id: "faSl", emoji: "🏫", arabic: "فَصْل", romanized: "faSl", english: "Classroom", category: "people", sentence: "الفَصْلُ كَبِير", sentenceEn: "The classroom is big" },
];

const CATS = [
  { id: "all", label: "All", emoji: "🏫" },
  { id: "supplies", label: "Supplies", emoji: "✏️" },
  { id: "furniture", label: "Furniture", emoji: "🪑" },
  { id: "people", label: "People", emoji: "👨‍🏫" },
];

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; accent: string }> = {
  supplies:  { bg: "bg-blue-50",    border: "border-blue-300",   text: "text-blue-800",   accent: "#2563eb" },
  furniture: { bg: "bg-amber-50",   border: "border-amber-300",  text: "text-amber-800",  accent: "#d97706" },
  people:    { bg: "bg-emerald-50", border: "border-emerald-300",text: "text-emerald-800",accent: "#059669" },
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

export default function Classroom() {
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof ITEMS[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = ITEMS.filter((c) => {
    const matchesCat = cat === "all" || c.category === cat;
    const matchesSearch = !search || c.english.toLowerCase().includes(search.toLowerCase()) || c.arabic.includes(search) || c.romanized.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const handleSelect = (c: typeof ITEMS[0]) => {
    setSelected(selected?.id === c.id ? null : c);
    handleSpeak(c.arabic, c.id);
  };

  const colors = selected ? (CAT_COLORS[selected.category] ?? CAT_COLORS.supplies) : CAT_COLORS.supplies;

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Classroom — الفَصْل</h1>
          <p className="text-xs text-muted-foreground">20 school words • Tap to hear</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search school items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-border bg-card text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Selected spotlight */}
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${colors.bg} border-2 ${colors.border} rounded-3xl p-5`}
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl">{selected.emoji}</span>
              <div className="flex-1">
                <button onClick={() => handleSpeak(selected.arabic, "sel")} className="flex items-center gap-2 mb-0.5">
                  <span className={`font-arabic text-2xl font-black ${colors.text}`} dir="rtl">{selected.arabic}</span>
                  <Volume2 size={15} style={{ color: speaking === "sel" ? colors.accent : undefined }} className={speaking === "sel" ? "animate-pulse" : "text-muted-foreground/50"} />
                </button>
                <p className="text-muted-foreground text-xs italic">{selected.romanized}</p>
                <p className="text-lg font-extrabold text-foreground">{selected.english}</p>
              </div>
            </div>
            <button onClick={() => handleSpeak(selected.sentence, "sent")} className="mt-3 w-full bg-white/70 rounded-2xl px-4 py-2.5 flex items-center justify-between hover:bg-white transition-all active:scale-[0.98]">
              <div>
                <p className={`font-arabic text-lg font-bold ${colors.text}`} dir="rtl">{selected.sentence}</p>
                <p className="text-xs text-muted-foreground italic">{selected.sentenceEn}</p>
              </div>
              <Volume2 size={13} style={{ color: speaking === "sent" ? colors.accent : undefined }} className={speaking === "sent" ? "animate-pulse" : "text-muted-foreground/40"} />
            </button>
            <button onClick={() => setSelected(null)} className="mt-2 text-xs text-muted-foreground w-full text-center hover:text-foreground">Close ✕</button>
          </motion.div>
        )}

        {/* Category filter */}
        <div className="flex gap-2">
          {CATS.map((c) => (
            <button
              key={c.id}
              onClick={() => { setCat(c.id); setSelected(null); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-bold text-xs transition-all ${cat === c.id ? "bg-foreground text-background shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div key={cat} variants={container} initial="hidden" animate="show" className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {filtered.map((c) => {
            const col = CAT_COLORS[c.category];
            return (
              <motion.button
                key={c.id}
                variants={item}
                whileTap={{ scale: 0.91 }}
                onClick={() => handleSelect(c)}
                className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === c.id ? `${col.bg} ${col.border} shadow-md` : "border-border bg-card hover:border-primary/30"}`}
              >
                <span className="text-3xl">{c.emoji}</span>
                <span className={`font-arabic text-sm font-black ${selected?.id === c.id ? col.text : "text-foreground"} leading-tight text-center`} dir="rtl">{c.arabic}</span>
                <span className="text-[9px] text-muted-foreground italic leading-tight text-center">{c.romanized}</span>
                <span className="text-xs font-bold text-foreground text-center leading-tight">{c.english}</span>
                <Volume2 size={10} style={{ color: speaking === c.id ? col.accent : undefined }} className={speaking === c.id ? "animate-pulse" : "text-muted-foreground/30"} />
              </motion.button>
            );
          })}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground font-semibold">Nothing matches — try a different search</div>
        )}

        {/* Quick phrases */}
        <div className="bg-muted/60 rounded-2xl p-4 space-y-2">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-1">📣 Classroom Commands</p>
          {[
            { arabic: "اِفْتَحِ الكِتَاب", romanized: "iftaHi l-kitaab", english: "Open the book" },
            { arabic: "اُكْتُبْ عَلَى الدَّفْتَر", romanized: "uktub 'ala d-daftar", english: "Write in the notebook" },
            { arabic: "اِسْتَمِعْ جَيِّدًا", romanized: "istami' jayyidan", english: "Listen carefully" },
            { arabic: "الدَّرْسُ انْتَهَى", romanized: "ad-darsu ntahaa", english: "The lesson is over" },
          ].map((p) => (
            <button
              key={p.arabic}
              onClick={() => handleSpeak(p.arabic, p.arabic)}
              className="w-full flex items-center gap-3 bg-card border border-border/60 rounded-xl px-3 py-2 text-left hover:bg-background transition-all active:scale-[0.98]"
            >
              <div className="flex-1">
                <p className="font-arabic text-base font-bold text-primary" dir="rtl">{p.arabic}</p>
                <p className="text-xs text-muted-foreground">{p.romanized} — {p.english}</p>
              </div>
              <Volume2 size={13} style={{ color: speaking === p.arabic ? "#2563eb" : undefined }} className={speaking === p.arabic ? "animate-pulse" : "text-muted-foreground/40"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
