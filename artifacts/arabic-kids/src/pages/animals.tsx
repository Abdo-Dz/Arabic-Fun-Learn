import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Search } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const CATEGORIES = [
  {
    id: "wild",
    label: "Wild",
    labelAr: "برية",
    emoji: "🌿",
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-800",
  },
  {
    id: "pets",
    label: "Pets",
    labelAr: "حيوانات أليفة",
    emoji: "🏠",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
  },
  {
    id: "ocean",
    label: "Ocean",
    labelAr: "بحرية",
    emoji: "🌊",
    color: "from-blue-400 to-cyan-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
  },
  {
    id: "birds",
    label: "Birds",
    labelAr: "طيور",
    emoji: "🪺",
    color: "from-sky-400 to-indigo-500",
    bg: "bg-sky-50",
    border: "border-sky-200",
    text: "text-sky-800",
  },
  {
    id: "insects",
    label: "Insects",
    labelAr: "حشرات",
    emoji: "🌸",
    color: "from-pink-400 to-rose-500",
    bg: "bg-pink-50",
    border: "border-pink-200",
    text: "text-pink-800",
  },
];

const ANIMALS = [
  // Wild
  { id: "lion", emoji: "🦁", nameAr: "أَسَد", romanized: "asad", nameEn: "Lion", sound: "Roar!", category: "wild", color: "#d97706", fact: "Lions live in groups called prides." },
  { id: "elephant", emoji: "🐘", nameAr: "فِيل", romanized: "feel", nameEn: "Elephant", sound: "Trumpet!", category: "wild", color: "#6b7280", fact: "Elephants never forget — they have amazing memories." },
  { id: "giraffe", emoji: "🦒", nameAr: "زَرَافَة", romanized: "zarafa", nameEn: "Giraffe", sound: "Hum!", category: "wild", color: "#f59e0b", fact: "Giraffes are the tallest land animals on Earth!" },
  { id: "tiger", emoji: "🐯", nameAr: "نَمِر", romanized: "namir", nameEn: "Tiger", sound: "Growl!", category: "wild", color: "#f97316", fact: "Each tiger has a unique stripe pattern, like a fingerprint!" },
  { id: "monkey", emoji: "🐵", nameAr: "قِرْد", romanized: "qird", nameEn: "Monkey", sound: "Ooh-ooh!", category: "wild", color: "#92400e", fact: "Monkeys use their tails to swing between trees." },
  { id: "bear", emoji: "🐻", nameAr: "دُبّ", romanized: "dubb", nameEn: "Bear", sound: "Growl!", category: "wild", color: "#78350f", fact: "Bears can smell food from 20 miles away!" },
  { id: "fox", emoji: "🦊", nameAr: "ثَعْلَب", romanized: "tha'lab", nameEn: "Fox", sound: "Yip!", category: "wild", color: "#ea580c", fact: "Foxes use the Earth's magnetic field to hunt." },
  { id: "zebra", emoji: "🦓", nameAr: "حِمَار وَحْشِي", romanized: "himar wahshi", nameEn: "Zebra", sound: "Bark!", category: "wild", color: "#1f2937", fact: "No two zebras have the same stripe pattern." },
  // Pets
  { id: "cat", emoji: "🐱", nameAr: "قِطَّة", romanized: "qitta", nameEn: "Cat", sound: "Meow!", category: "pets", color: "#f59e0b", fact: "Cats sleep up to 16 hours a day!" },
  { id: "dog", emoji: "🐶", nameAr: "كَلْب", romanized: "kalb", nameEn: "Dog", sound: "Woof!", category: "pets", color: "#92400e", fact: "Dogs can learn over 1,000 words!" },
  { id: "rabbit", emoji: "🐰", nameAr: "أَرْنَب", romanized: "arnab", nameEn: "Rabbit", sound: "Squeak!", category: "pets", color: "#9ca3af", fact: "Rabbits can jump up to 3 feet high!" },
  { id: "horse", emoji: "🐴", nameAr: "حِصَان", romanized: "hisan", nameEn: "Horse", sound: "Neigh!", category: "pets", color: "#92400e", fact: "Horses can sleep both standing up and lying down." },
  { id: "hamster", emoji: "🐹", nameAr: "هَامِسْتَر", romanized: "haamister", nameEn: "Hamster", sound: "Squeak!", category: "pets", color: "#fbbf24", fact: "Hamsters can run up to 8 miles a night on their wheel!" },
  // Ocean
  { id: "fish", emoji: "🐟", nameAr: "سَمَكَة", romanized: "samaka", nameEn: "Fish", sound: "Blub!", category: "ocean", color: "#0ea5e9", fact: "Some fish can change their color to hide from predators." },
  { id: "shark", emoji: "🦈", nameAr: "قِرْش", romanized: "qirsh", nameEn: "Shark", sound: "!", category: "ocean", color: "#6b7280", fact: "Sharks have been on Earth longer than trees!" },
  { id: "dolphin", emoji: "🐬", nameAr: "دُلْفِين", romanized: "dolfeen", nameEn: "Dolphin", sound: "Click!", category: "ocean", color: "#0284c7", fact: "Dolphins sleep with one eye open." },
  { id: "whale", emoji: "🐋", nameAr: "حُوت", romanized: "hoot", nameEn: "Whale", sound: "Song!", category: "ocean", color: "#1e40af", fact: "The blue whale is the largest animal ever to exist!" },
  { id: "crab", emoji: "🦀", nameAr: "سَرَطَان الْبَحْر", romanized: "saratan al-bahr", nameEn: "Crab", sound: "Click!", category: "ocean", color: "#ef4444", fact: "Crabs walk sideways!" },
  // Birds
  { id: "bird", emoji: "🐦", nameAr: "طَائِر", romanized: "ta'ir", nameEn: "Bird", sound: "Tweet!", category: "birds", color: "#2563eb", fact: "There are about 10,000 species of birds!" },
  { id: "eagle", emoji: "🦅", nameAr: "نَسْر", romanized: "nasr", nameEn: "Eagle", sound: "Screech!", category: "birds", color: "#78350f", fact: "Eagles can spot prey from 2 miles away." },
  { id: "duck", emoji: "🦆", nameAr: "بَطَّة", romanized: "batta", nameEn: "Duck", sound: "Quack!", category: "birds", color: "#16a34a", fact: "A duck's quack doesn't echo — nobody knows why!" },
  { id: "owl", emoji: "🦉", nameAr: "بُومَة", romanized: "booma", nameEn: "Owl", sound: "Hoot!", category: "birds", color: "#92400e", fact: "Owls can turn their heads 270 degrees!" },
  { id: "parrot", emoji: "🦜", nameAr: "بَبَّغَاء", romanized: "babagha'", nameEn: "Parrot", sound: "Hello!", category: "birds", color: "#16a34a", fact: "Parrots can learn to say hundreds of words!" },
  // Insects
  { id: "butterfly", emoji: "🦋", nameAr: "فَرَاشَة", romanized: "farasha", nameEn: "Butterfly", sound: "Flutter!", category: "insects", color: "#7c3aed", fact: "Butterflies taste with their feet!" },
  { id: "bee", emoji: "🐝", nameAr: "نَحْلَة", romanized: "nahla", nameEn: "Bee", sound: "Buzz!", category: "insects", color: "#d97706", fact: "Bees communicate by dancing!" },
  { id: "ladybug", emoji: "🐞", nameAr: "أُمّ عَلِي", romanized: "umm ali", nameEn: "Ladybug", sound: "!", category: "insects", color: "#dc2626", fact: "Ladybug spots tell their age." },
  { id: "ant", emoji: "🐜", nameAr: "نَمْلَة", romanized: "namla", nameEn: "Ant", sound: "!", category: "insects", color: "#1f2937", fact: "Ants can carry 50 times their own weight!" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

export default function Animals() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState<typeof ANIMALS[0] | null>(null);
  const [search, setSearch] = useState("");

  const handleSpeak = (animal: typeof ANIMALS[0]) => {
    setSpeaking(animal.id);
    speakArabic(animal.nameAr);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const filtered = ANIMALS.filter((a) => {
    const matchCat = activeCategory === "all" || a.category === activeCategory;
    const q = search.toLowerCase();
    const matchSearch = !q || a.nameEn.toLowerCase().includes(q) || a.nameAr.includes(q) || a.romanized.includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Animals</h1>
          <p className="text-xs text-muted-foreground">الحَيَوَانَات • Tap any animal to hear its name</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search animals…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-border bg-card text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveCategory("all")}
            className={`flex-shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition-all ${activeCategory === "all" ? "bg-primary text-white shadow-sm" : "bg-muted text-muted-foreground"}`}
          >
            🐾 All ({ANIMALS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = ANIMALS.filter((a) => a.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition-all ${activeCategory === cat.id ? `bg-gradient-to-r ${cat.color} text-white shadow-sm` : "bg-muted text-muted-foreground"}`}
              >
                {cat.emoji} {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Selected animal detail */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-3xl border-2 p-5 space-y-3"
              style={{ background: `${selected.color}15`, borderColor: selected.color }}
            >
              <div className="flex items-center gap-4">
                <div className="text-6xl">{selected.emoji}</div>
                <div className="flex-1">
                  <p className="font-arabic text-3xl font-black" style={{ color: selected.color }} dir="rtl">{selected.nameAr}</p>
                  <p className="text-xs text-muted-foreground italic">{selected.romanized}</p>
                  <p className="text-xl font-extrabold text-foreground">{selected.nameEn}</p>
                  <p className="text-sm font-semibold mt-0.5" style={{ color: selected.color }}>{selected.sound}</p>
                </div>
              </div>
              <div className="bg-white/70 rounded-2xl px-4 py-3">
                <p className="text-sm text-foreground">🌟 {selected.fact}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSpeak(selected)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-white active:scale-95 transition-all"
                  style={{ background: selected.color }}
                >
                  <Volume2 size={15} />
                  {speaking === selected.id ? "Speaking…" : `Hear "${selected.nameAr}"`}
                </button>
                <button onClick={() => setSelected(null)} className="px-4 py-3 rounded-2xl bg-muted text-muted-foreground text-sm font-bold hover:bg-muted/80 transition-colors">
                  ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animal grid */}
        <motion.div
          key={activeCategory + search}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 sm:grid-cols-4 gap-2"
        >
          {filtered.map((animal) => (
            <motion.button
              key={animal.id}
              variants={item}
              whileTap={{ scale: 0.92 }}
              onClick={() => { setSelected(selected?.id === animal.id ? null : animal); handleSpeak(animal); }}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${selected?.id === animal.id ? "shadow-md" : "border-border bg-card hover:border-primary/30"}`}
              style={selected?.id === animal.id ? { background: `${animal.color}18`, borderColor: animal.color } : {}}
            >
              <span className="text-4xl">{animal.emoji}</span>
              <p className="font-arabic text-base font-black text-center leading-tight" style={{ color: animal.color }} dir="rtl">{animal.nameAr}</p>
              <p className="text-[10px] text-muted-foreground italic">{animal.romanized}</p>
              <p className="text-xs font-semibold text-foreground">{animal.nameEn}</p>
              <Volume2 size={11} className={speaking === animal.id ? "animate-pulse" : "text-muted-foreground/40"} style={{ color: speaking === animal.id ? animal.color : undefined }} />
            </motion.button>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground font-semibold">No animals match your search</div>
        )}
      </div>
    </div>
  );
}
