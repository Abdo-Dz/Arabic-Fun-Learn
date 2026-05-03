import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Volume2, Search } from "lucide-react";
import { speakArabic } from "@/lib/speech";
import { WORD_ILLUSTRATIONS } from "@/components/illustrations";

const ALL_LETTERS = [
  { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد", forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" } },
  { letter: "ب", name: "Ba", nameAr: "بَاء", transliteration: "b", exampleWord: "House", exampleWordAr: "بَيْت", forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" } },
  { letter: "ت", name: "Ta", nameAr: "تَاء", transliteration: "t", exampleWord: "Apple", exampleWordAr: "تُفَّاحَة", forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" } },
  { letter: "ث", name: "Tha", nameAr: "ثَاء", transliteration: "th", exampleWord: "Snake", exampleWordAr: "ثُعْبَان", forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" } },
  { letter: "ج", name: "Jeem", nameAr: "جِيم", transliteration: "j", exampleWord: "Camel", exampleWordAr: "جَمَل", forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" } },
  { letter: "ح", name: "Ha", nameAr: "حَاء", transliteration: "h", exampleWord: "Horse", exampleWordAr: "حِصَان", forms: { isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح" } },
  { letter: "خ", name: "Kha", nameAr: "خَاء", transliteration: "kh", exampleWord: "Map", exampleWordAr: "خَرِيطَة", forms: { isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ" } },
  { letter: "د", name: "Dal", nameAr: "دَال", transliteration: "d", exampleWord: "Bear", exampleWordAr: "دُبّ", forms: { isolated: "د", initial: "د", medial: "ـد", final: "ـد" } },
  { letter: "ذ", name: "Dhal", nameAr: "ذَال", transliteration: "dh", exampleWord: "Tail", exampleWordAr: "ذَيْل", forms: { isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ" } },
  { letter: "ر", name: "Ra", nameAr: "رَاء", transliteration: "r", exampleWord: "Head", exampleWordAr: "رَأْس", forms: { isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" } },
  { letter: "ز", name: "Zay", nameAr: "زَاي", transliteration: "z", exampleWord: "Flower", exampleWordAr: "زَهْرَة", forms: { isolated: "ز", initial: "ز", medial: "ـز", final: "ـز" } },
  { letter: "س", name: "Seen", nameAr: "سِين", transliteration: "s", exampleWord: "Fish", exampleWordAr: "سَمَكَة", forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" } },
  { letter: "ش", name: "Shin", nameAr: "شِين", transliteration: "sh", exampleWord: "Tree", exampleWordAr: "شَجَرَة", forms: { isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" } },
  { letter: "ص", name: "Sad", nameAr: "صَاد", transliteration: "s*", exampleWord: "Soap", exampleWordAr: "صَابُون", forms: { isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" } },
  { letter: "ض", name: "Dad", nameAr: "ضَاد", transliteration: "d*", exampleWord: "Frog", exampleWordAr: "ضِفْدَع", forms: { isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض" } },
  { letter: "ط", name: "Ta (emp.)", nameAr: "طَاء", transliteration: "t*", exampleWord: "Table", exampleWordAr: "طَاوِلَة", forms: { isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط" } },
  { letter: "ظ", name: "Dha", nameAr: "ظَاء", transliteration: "dh*", exampleWord: "Shadow", exampleWordAr: "ظِل", forms: { isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ" } },
  { letter: "ع", name: "Ayn", nameAr: "عَيْن", transliteration: "'a", exampleWord: "Eye", exampleWordAr: "عَيْن", forms: { isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع" } },
  { letter: "غ", name: "Ghayn", nameAr: "غَيْن", transliteration: "gh", exampleWord: "Cloud", exampleWordAr: "غَيْمَة", forms: { isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ" } },
  { letter: "ف", name: "Fa", nameAr: "فَاء", transliteration: "f", exampleWord: "Mouse", exampleWordAr: "فَأْر", forms: { isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف" } },
  { letter: "ق", name: "Qaf", nameAr: "قَاف", transliteration: "q", exampleWord: "Moon", exampleWordAr: "قَمَر", forms: { isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق" } },
  { letter: "ك", name: "Kaf", nameAr: "كَاف", transliteration: "k", exampleWord: "Dog", exampleWordAr: "كَلْب", forms: { isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك" } },
  { letter: "ل", name: "Lam", nameAr: "لَام", transliteration: "l", exampleWord: "Toy", exampleWordAr: "لُعْبَة", forms: { isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل" } },
  { letter: "م", name: "Meem", nameAr: "مِيم", transliteration: "m", exampleWord: "Water", exampleWordAr: "مَاء", forms: { isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" } },
  { letter: "ن", name: "Noon", nameAr: "نُون", transliteration: "n", exampleWord: "Star", exampleWordAr: "نَجْمَة", forms: { isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن" } },
  { letter: "ه", name: "Ha (end)", nameAr: "هَاء", transliteration: "h", exampleWord: "Gift", exampleWordAr: "هَدِيَّة", forms: { isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه" } },
  { letter: "و", name: "Waw", nameAr: "وَاو", transliteration: "w", exampleWord: "Rose", exampleWordAr: "وَرْدَة", forms: { isolated: "و", initial: "و", medial: "ـو", final: "ـو" } },
  { letter: "ي", name: "Ya", nameAr: "يَاء", transliteration: "y", exampleWord: "Hand", exampleWordAr: "يَد", forms: { isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي" } },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } };
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function AlphabetReference() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof ALL_LETTERS[0] | null>(null);

  const filtered = ALL_LETTERS.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.letter.includes(search) ||
      l.exampleWord.toLowerCase().includes(search.toLowerCase())
  );

  const Illustration = selected ? WORD_ILLUSTRATIONS[selected.exampleWord] : null;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft size={20} />
          </button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold leading-tight">Arabic Alphabet</h1>
          <p className="text-xs text-muted-foreground">All 28 letters • tap any to expand</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search letters..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-border bg-card text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Detail panel */}
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary/10 to-teal-50 border-2 border-primary/20 rounded-3xl p-5"
          >
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center gap-1">
                <div className="h-24 flex items-center justify-center">
                  <span className="font-arabic text-7xl text-primary font-bold" dir="rtl">{selected.letter}</span>
                </div>
                <button
                  onClick={() => speakArabic(selected.nameAr)}
                  className="flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-primary/90 active:scale-95 transition-all"
                >
                  <Volume2 size={13} /> Letter
                </button>
                <button
                  onClick={() => speakArabic(selected.exampleWordAr)}
                  className="flex items-center gap-1.5 bg-teal-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-teal-600 active:scale-95 transition-all"
                >
                  <Volume2 size={13} /> Word
                </button>
              </div>
              <div className="flex-1">
                <p className="text-xl font-extrabold text-foreground">{selected.name}</p>
                <p className="font-arabic text-sm text-muted-foreground" dir="rtl">{selected.nameAr}</p>
                <p className="text-sm text-muted-foreground mt-0.5">/{selected.transliteration}/</p>
                <div className="grid grid-cols-4 gap-1.5 mt-3">
                  {[
                    { label: "Iso.", value: selected.forms.isolated },
                    { label: "Init.", value: selected.forms.initial },
                    { label: "Med.", value: selected.forms.medial },
                    { label: "Fin.", value: selected.forms.final },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col items-center gap-0.5 bg-white/60 rounded-xl py-1.5">
                      <span className="font-arabic text-xl text-foreground" dir="rtl">{value}</span>
                      <span className="text-xs text-muted-foreground">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="shrink-0 bg-white/60 rounded-2xl p-2 w-20 h-20 flex items-center justify-center">
                {Illustration ? (
                  <Illustration size={68} />
                ) : (
                  <span className="font-arabic text-3xl text-accent" dir="rtl">{selected.exampleWordAr[0]}</span>
                )}
              </div>
            </div>
            <button
              onClick={() => speakArabic(selected.exampleWordAr)}
              className="mt-3 bg-white/60 rounded-2xl px-4 py-2 flex items-center justify-between w-full hover:bg-white/90 active:scale-[0.98] transition-all"
            >
              <span className="text-sm font-semibold text-foreground">{selected.exampleWord}</span>
              <span className="font-arabic text-xl text-accent font-bold" dir="rtl">{selected.exampleWordAr}</span>
              <Volume2 size={14} className="text-teal-500 flex-shrink-0" />
            </button>
            <button onClick={() => setSelected(null)} className="mt-3 text-xs text-muted-foreground font-semibold w-full text-center hover:text-foreground transition-colors">
              Close ✕
            </button>
          </motion.div>
        )}

        {/* Letter grid */}
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-4 sm:grid-cols-5 gap-3" dir="rtl">
          {filtered.map((l) => {
            const Illus = WORD_ILLUSTRATIONS[l.exampleWord];
            return (
              <motion.button
                key={l.letter}
                variants={item}
                onClick={() => setSelected(selected?.letter === l.letter ? null : l)}
                whileTap={{ scale: 0.93 }}
                className={`flex flex-col items-center gap-1 p-3 rounded-2xl border-2 cursor-pointer transition-all ${selected?.letter === l.letter ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/40 hover:bg-primary/5"}`}
              >
                <div className="h-10 flex items-center justify-center">
                  <span className="font-arabic text-3xl text-primary font-bold" dir="rtl">{l.letter}</span>
                </div>
                {Illus && (
                  <div className="w-8 h-8 flex items-center justify-center mt-1">
                    <Illus size={28} />
                  </div>
                )}
                <span className="text-xs font-bold text-foreground leading-tight text-center mt-1">{l.name}</span>
                <span className="text-xs text-muted-foreground">/{l.transliteration}/</span>
              </motion.button>
            );
          })}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground font-semibold">No letters match your search</div>
        )}
      </div>
    </div>
  );
}
