import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Search } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const CLOTHES = [
  { id: "qamees", emoji: "👔", arabic: "قَمِيص", romanized: "qamees", english: "Shirt", category: "tops", sentence: "أَلْبَسُ قَمِيصًا", sentenceEn: "I wear a shirt" },
  { id: "tishirt", emoji: "👕", arabic: "تِي-شِيرْت", romanized: "ti-sheert", english: "T-Shirt", category: "tops", sentence: "تِي-شِيرْت مَلَوَّن", sentenceEn: "A colorful t-shirt" },
  { id: "jakit", emoji: "🧥", arabic: "جَاكِيت", romanized: "jaakit", english: "Jacket", category: "tops", sentence: "الجَاكِيت دَافِئ", sentenceEn: "The jacket is warm" },
  { id: "mi3Taf", emoji: "🧣", arabic: "مِعْطَف", romanized: "mi'Taf", english: "Coat", category: "tops", sentence: "المِعْطَف لِلشِّتَاء", sentenceEn: "The coat is for winter" },
  { id: "bijaama", emoji: "🩲", arabic: "بِيجَامَا", romanized: "bijaama", english: "Pajamas", category: "tops", sentence: "أَلْبَسُ البِيجَامَا لِلنَّوْم", sentenceEn: "I wear pajamas for sleep" },
  { id: "banTaloon", emoji: "👖", arabic: "بَنْطَلُون", romanized: "banTaloon", english: "Pants", category: "bottoms", sentence: "البَنْطَلُون أَزْرَق", sentenceEn: "The pants are blue" },
  { id: "tannooRa", emoji: "👗", arabic: "تَنُّورَة", romanized: "tannooRa", english: "Skirt", category: "bottoms", sentence: "التَّنُّورَة قَصِيرَة", sentenceEn: "The skirt is short" },
  { id: "fustaan", emoji: "👗", arabic: "فُسْتَان", romanized: "fustaan", english: "Dress", category: "bottoms", sentence: "الفُسْتَان جَمِيل", sentenceEn: "The dress is beautiful" },
  { id: "shooRT", emoji: "🩳", arabic: "شُورْت", romanized: "shoort", english: "Shorts", category: "bottoms", sentence: "الشُّورْت لِلصَّيْف", sentenceEn: "Shorts are for summer" },
  { id: "Hidaa2", emoji: "👟", arabic: "حِذَاء", romanized: "Hidaa'", english: "Shoes", category: "footwear", sentence: "الحِذَاء جَدِيد", sentenceEn: "The shoes are new" },
  { id: "SandaL", emoji: "👡", arabic: "صَنْدَل", romanized: "SandaL", english: "Sandals", category: "footwear", sentence: "الصَّنْدَل لِلصَّيْف", sentenceEn: "Sandals are for summer" },
  { id: "jazma", emoji: "👢", arabic: "جَزْمَة", romanized: "jazma", english: "Boots", category: "footwear", sentence: "الجَزْمَة لِلمَطَر", sentenceEn: "Boots are for rain" },
  { id: "jawaarib", emoji: "🧦", arabic: "جَوَارِب", romanized: "jawaarib", english: "Socks", category: "footwear", sentence: "الجَوَارِب نَاعِمَة", sentenceEn: "The socks are soft" },
  { id: "qubba3a", emoji: "🧢", arabic: "قُبَّعَة", romanized: "qubba'a", english: "Hat", category: "accessories", sentence: "القُبَّعَة تَقِي مِن الشَّمْس", sentenceEn: "The hat protects from sun" },
  { id: "wishaaH", emoji: "🧣", arabic: "وِشَاح", romanized: "wishaaH", english: "Scarf", category: "accessories", sentence: "الوِشَاح دَافِئ", sentenceEn: "The scarf is warm" },
  { id: "quffaazaat", emoji: "🧤", arabic: "قُفَّازَات", romanized: "quffaazaat", english: "Gloves", category: "accessories", sentence: "القُفَّازَات لِلشِّتَاء", sentenceEn: "Gloves are for winter" },
  { id: "Haqeeba", emoji: "👜", arabic: "حَقِيبَة", romanized: "Haqeeba", english: "Bag", category: "accessories", sentence: "الحَقِيبَة ثَقِيلَة", sentenceEn: "The bag is heavy" },
  { id: "naZZaara", emoji: "🕶️", arabic: "نَظَّارَة", romanized: "naZZaara", english: "Glasses", category: "accessories", sentence: "النَّظَّارَة جَدِيدَة", sentenceEn: "The glasses are new" },
];

const CATS = [
  { id: "all", label: "All", emoji: "👗", color: "bg-foreground text-background" },
  { id: "tops", label: "Tops", emoji: "👕", color: "bg-blue-500 text-white" },
  { id: "bottoms", label: "Bottoms", emoji: "👖", color: "bg-indigo-500 text-white" },
  { id: "footwear", label: "Footwear", emoji: "👟", color: "bg-amber-500 text-white" },
  { id: "accessories", label: "Accessories", emoji: "🧢", color: "bg-rose-500 text-white" },
];

const CAT_COLORS: Record<string, { bg: string; border: string; text: string; accent: string }> = {
  tops:        { bg: "bg-blue-50",   border: "border-blue-300",   text: "text-blue-800",   accent: "#2563eb" },
  bottoms:     { bg: "bg-indigo-50", border: "border-indigo-300", text: "text-indigo-800", accent: "#4f46e5" },
  footwear:    { bg: "bg-amber-50",  border: "border-amber-300",  text: "text-amber-800",  accent: "#d97706" },
  accessories: { bg: "bg-rose-50",   border: "border-rose-300",   text: "text-rose-800",   accent: "#e11d48" },
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

export default function Clothes() {
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof CLOTHES[0] | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const filtered = CLOTHES.filter((c) => {
    const matchesCat = cat === "all" || c.category === cat;
    const matchesSearch = !search || c.english.toLowerCase().includes(search.toLowerCase()) || c.arabic.includes(search) || c.romanized.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const handleSelect = (c: typeof CLOTHES[0]) => {
    setSelected(selected?.id === c.id ? null : c);
    handleSpeak(c.arabic, c.id);
  };

  const colors = selected ? (CAT_COLORS[selected.category] ?? CAT_COLORS.tops) : CAT_COLORS.tops;

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Clothes — المَلَابِس</h1>
          <p className="text-xs text-muted-foreground">18 clothing items • Tap to hear</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search clothes..."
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
              <span className="text-6xl">{selected.emoji}</span>
              <div className="flex-1">
                <button onClick={() => handleSpeak(selected.arabic, "sel")} className="flex items-center gap-2 mb-0.5">
                  <span className={`font-arabic text-3xl font-black ${colors.text}`} dir="rtl">{selected.arabic}</span>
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
            <button onClick={() => setSelected(null)} className="mt-2 text-xs text-muted-foreground w-full text-center hover:text-foreground transition-colors">
              Close ✕
            </button>
          </motion.div>
        )}

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATS.map((c) => (
            <button
              key={c.id}
              onClick={() => { setCat(c.id); setSelected(null); }}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs transition-all ${cat === c.id ? c.color + " shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"}`}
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
                <span className={`font-arabic text-sm font-black ${selected?.id === c.id ? col.text : "text-foreground"}`} dir="rtl">{c.arabic}</span>
                <span className="text-[9px] text-muted-foreground italic">{c.romanized}</span>
                <span className="text-xs font-bold text-foreground text-center leading-tight">{c.english}</span>
                <Volume2 size={10} style={{ color: speaking === c.id ? col.accent : undefined }} className={speaking === c.id ? "animate-pulse" : "text-muted-foreground/30"} />
              </motion.button>
            );
          })}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground font-semibold">Nothing matches — try a different search</div>
        )}

        {/* Tip */}
        <div className="bg-muted/60 rounded-2xl p-4 text-sm text-muted-foreground leading-relaxed">
          <span className="font-extrabold text-foreground">💡 Tip:</span> In Arabic, to say "I wear a ___", use{" "}
          <span className="font-arabic font-bold text-foreground" dir="rtl">أَلْبَسُ</span>{" "}
          (albasu) + the clothing item. For example:{" "}
          <span className="font-arabic font-bold text-foreground" dir="rtl">أَلْبَسُ قَمِيصًا</span> = "I wear a shirt".
        </div>
      </div>
    </div>
  );
}