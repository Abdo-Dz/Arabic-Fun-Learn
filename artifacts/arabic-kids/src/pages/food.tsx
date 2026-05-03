import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Search } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const CATEGORIES = [
  { id: "fruits",     label: "Fruits",     labelAr: "فَوَاكِه",   emoji: "🍎", color: "from-red-400 to-rose-500",    bg: "#fee2e2", border: "#f87171", text: "#991b1b" },
  { id: "vegetables", label: "Vegetables", labelAr: "خُضَرَوَات", emoji: "🥦", color: "from-green-400 to-emerald-500", bg: "#d1fae5", border: "#34d399", text: "#065f46" },
  { id: "drinks",     label: "Drinks",     labelAr: "مَشْرُوبَات", emoji: "🥤", color: "from-blue-400 to-cyan-500",   bg: "#cffafe", border: "#22d3ee", text: "#155e75" },
  { id: "meals",      label: "Meals",      labelAr: "وَجَبَات",   emoji: "🍽️", color: "from-amber-400 to-orange-500", bg: "#fef3c7", border: "#fbbf24", text: "#92400e" },
  { id: "sweets",     label: "Sweets",     labelAr: "حَلْوَيَات", emoji: "🍬", color: "from-pink-400 to-fuchsia-500", bg: "#fce7f3", border: "#f472b6", text: "#9d174d" },
];

const FOODS = [
  // Fruits
  { id: "apple",      emoji: "🍎", nameAr: "تُفَّاحَة",  romanized: "tuffaha",     nameEn: "Apple",      category: "fruits",     color: "#ef4444", fact: "An apple a day keeps the doctor away!" },
  { id: "banana",     emoji: "🍌", nameAr: "مَوْزَة",    romanized: "mawza",       nameEn: "Banana",     category: "fruits",     color: "#f59e0b", fact: "Bananas are technically berries!" },
  { id: "orange",     emoji: "🍊", nameAr: "بُرْتُقَالَة", romanized: "burtuqala",  nameEn: "Orange",     category: "fruits",     color: "#f97316", fact: "Oranges are full of vitamin C!" },
  { id: "grapes",     emoji: "🍇", nameAr: "عِنَب",      romanized: "'inab",       nameEn: "Grapes",     category: "fruits",     color: "#7c3aed", fact: "Grapes can be red, green, or purple!" },
  { id: "strawberry", emoji: "🍓", nameAr: "فَرَاوِلَة", romanized: "farawla",     nameEn: "Strawberry", category: "fruits",     color: "#e11d48", fact: "Strawberries have seeds on the outside!" },
  { id: "watermelon", emoji: "🍉", nameAr: "بِطِّيخَة",  romanized: "battiikha",   nameEn: "Watermelon", category: "fruits",     color: "#16a34a", fact: "Watermelon is 92% water!" },
  { id: "mango",      emoji: "🥭", nameAr: "مَانْجُو",   romanized: "mango",       nameEn: "Mango",      category: "fruits",     color: "#d97706", fact: "Mango is the national fruit of several countries!" },
  { id: "lemon",      emoji: "🍋", nameAr: "لَيْمُون",   romanized: "laymoon",     nameEn: "Lemon",      category: "fruits",     color: "#ca8a04", fact: "Lemons float in water but limes sink!" },
  // Vegetables
  { id: "carrot",     emoji: "🥕", nameAr: "جَزَرَة",   romanized: "jazara",     nameEn: "Carrot",     category: "vegetables", color: "#f97316", fact: "Carrots were originally purple, not orange!" },
  { id: "tomato",     emoji: "🍅", nameAr: "طَمَاطِم",  romanized: "tamaTim",    nameEn: "Tomato",     category: "vegetables", color: "#dc2626", fact: "Tomatoes are actually a fruit!" },
  { id: "broccoli",   emoji: "🥦", nameAr: "بُرُكُّولِي", romanized: "brukuli",  nameEn: "Broccoli",   category: "vegetables", color: "#16a34a", fact: "Broccoli is a tree-shaped vegetable!" },
  { id: "cucumber",   emoji: "🥒", nameAr: "خِيَار",   romanized: "khiyaar",    nameEn: "Cucumber",   category: "vegetables", color: "#15803d", fact: "Cucumbers are 96% water!" },
  { id: "corn",       emoji: "🌽", nameAr: "ذُرَة",    romanized: "dhura",      nameEn: "Corn",       category: "vegetables", color: "#ca8a04", fact: "A corn cob always has an even number of rows!" },
  { id: "lettuce",    emoji: "🥬", nameAr: "خَسّ",     romanized: "khass",      nameEn: "Lettuce",    category: "vegetables", color: "#4ade80", fact: "Lettuce is 95% water!" },
  { id: "onion",      emoji: "🧅", nameAr: "بَصَلَة",  romanized: "basala",     nameEn: "Onion",      category: "vegetables", color: "#d97706", fact: "Onions make you cry because of a chemical called syn-propanethial-S-oxide!" },
  // Drinks
  { id: "water",   emoji: "💧", nameAr: "مَاء",    romanized: "maa'",    nameEn: "Water",  category: "drinks", color: "#0ea5e9", fact: "You should drink 8 glasses of water a day!" },
  { id: "milk",    emoji: "🥛", nameAr: "حَلِيب",  romanized: "Haleeb",  nameEn: "Milk",   category: "drinks", color: "#94a3b8", fact: "Milk helps build strong bones!" },
  { id: "juice",   emoji: "🧃", nameAr: "عَصِير",  romanized: "'aseer",  nameEn: "Juice",  category: "drinks", color: "#f59e0b", fact: "Orange juice is one of the most popular juices!" },
  { id: "tea",     emoji: "🫖", nameAr: "شَاي",    romanized: "shaay",   nameEn: "Tea",    category: "drinks", color: "#92400e", fact: "Tea is the most popular drink after water!" },
  { id: "coffee",  emoji: "☕", nameAr: "قَهْوَة", romanized: "qahwa",   nameEn: "Coffee", category: "drinks", color: "#78350f", fact: "Coffee was discovered in Ethiopia over 1,000 years ago!" },
  // Meals
  { id: "rice",     emoji: "🍚", nameAr: "أَرُزّ",   romanized: "aruzz",    nameEn: "Rice",    category: "meals", color: "#d97706", fact: "Half the world eats rice every day!" },
  { id: "bread",    emoji: "🍞", nameAr: "خُبْز",    romanized: "khubz",    nameEn: "Bread",   category: "meals", color: "#92400e", fact: "Bread has been made for over 10,000 years!" },
  { id: "chicken",  emoji: "🍗", nameAr: "دَجَاج",   romanized: "dajaaj",   nameEn: "Chicken", category: "meals", color: "#f97316", fact: "Chicken is the most eaten meat in the world!" },
  { id: "fish",     emoji: "🐟", nameAr: "سَمَك",    romanized: "samak",    nameEn: "Fish",    category: "meals", color: "#0ea5e9", fact: "Fish is very healthy for the brain!" },
  { id: "soup",     emoji: "🍲", nameAr: "شُورَبَة", romanized: "shooraba", nameEn: "Soup",    category: "meals", color: "#ef4444", fact: "Soup was one of the first cooked foods!" },
  { id: "eggs",     emoji: "🥚", nameAr: "بَيْضَة",  romanized: "bayDa",    nameEn: "Eggs",    category: "meals", color: "#fbbf24", fact: "Eggs are one of the most nutritious foods!" },
  // Sweets
  { id: "cake",       emoji: "🎂", nameAr: "كَيْك",      romanized: "kayk",       nameEn: "Cake",       category: "sweets", color: "#f472b6", fact: "Birthday cakes date back to ancient Greece!" },
  { id: "chocolate",  emoji: "🍫", nameAr: "شُوكُولَاتَة", romanized: "shukulaata", nameEn: "Chocolate", category: "sweets", color: "#78350f", fact: "Chocolate comes from cacao beans!" },
  { id: "icecream",   emoji: "🍦", nameAr: "آيْس كِرِيم", romanized: "aays kireem", nameEn: "Ice Cream", category: "sweets", color: "#e879f9", fact: "The world's largest ice cream scoop was 3 meters tall!" },
  { id: "honey",      emoji: "🍯", nameAr: "عَسَل",      romanized: "'asal",      nameEn: "Honey",      category: "sweets", color: "#d97706", fact: "Honey never expires — 3,000-year-old honey was found edible!" },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } };
const item: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

export default function Food() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("fruits");
  const [selected, setSelected] = useState<typeof FOODS[0] | null>(null);
  const [search, setSearch] = useState("");

  const handleSpeak = (food: typeof FOODS[0]) => {
    setSpeaking(food.id);
    speakArabic(food.nameAr);
    setTimeout(() => setSpeaking(null), 2000);
  };

  const filtered = FOODS.filter((f) => {
    const q = search.toLowerCase();
    if (q) return f.nameEn.toLowerCase().includes(q) || f.nameAr.includes(q) || f.romanized.includes(q);
    return f.category === activeCategory;
  });

  const activecat = CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Food & Drinks</h1>
          <p className="text-xs text-muted-foreground">الطَّعَام وَالشَّرَاب • Tap to hear Arabic</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search food…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-border bg-card text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Category tabs */}
        {!search && (
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const count = FOODS.filter((f) => f.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setSelected(null); }}
                  className={`flex-shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition-all ${activeCategory === cat.id ? `bg-gradient-to-r ${cat.color} text-white shadow-sm` : "bg-muted text-muted-foreground"}`}
                >
                  {cat.emoji} {cat.label} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Category header */}
        {!search && (
          <div className="rounded-2xl px-4 py-3 flex items-center gap-3" style={{ background: activecat.bg, border: `1px solid ${activecat.border}` }}>
            <span className="text-3xl">{activecat.emoji}</span>
            <div>
              <p className="font-extrabold" style={{ color: activecat.text }}>{activecat.label}</p>
              <p className="font-arabic text-sm" style={{ color: activecat.text }} dir="rtl">{activecat.labelAr}</p>
            </div>
          </div>
        )}

        {/* Selected detail */}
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
                <span className="text-6xl">{selected.emoji}</span>
                <div className="flex-1">
                  <p className="font-arabic text-3xl font-black" style={{ color: selected.color }} dir="rtl">{selected.nameAr}</p>
                  <p className="text-xs text-muted-foreground italic">{selected.romanized}</p>
                  <p className="text-xl font-extrabold">{selected.nameEn}</p>
                </div>
              </div>
              <div className="bg-white/70 rounded-2xl px-4 py-2.5">
                <p className="text-sm text-foreground">🌟 {selected.fact}</p>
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

        {/* Food grid */}
        <motion.div
          key={activeCategory + search}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 sm:grid-cols-4 gap-2.5"
        >
          {filtered.map((food) => (
            <motion.button
              key={food.id}
              variants={item}
              whileTap={{ scale: 0.92 }}
              onClick={() => { setSelected(selected?.id === food.id ? null : food); handleSpeak(food); }}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center gap-1 cursor-pointer transition-all ${selected?.id === food.id ? "shadow-md" : "border-border bg-card hover:border-primary/30"}`}
              style={selected?.id === food.id ? { background: `${food.color}18`, borderColor: food.color } : {}}
            >
              <span className="text-3xl">{food.emoji}</span>
              <p className="font-arabic text-sm font-black text-center leading-tight" style={{ color: food.color }} dir="rtl">{food.nameAr}</p>
              <p className="text-[9px] text-muted-foreground italic">{food.romanized}</p>
              <p className="text-xs font-semibold text-foreground">{food.nameEn}</p>
              <Volume2 size={11} style={{ color: speaking === food.id ? food.color : undefined }} className={speaking === food.id ? "animate-pulse" : "text-muted-foreground/40"} />
            </motion.button>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground font-semibold">No food items found</div>
        )}
      </div>
    </div>
  );
}
