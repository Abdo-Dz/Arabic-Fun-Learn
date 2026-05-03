import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const CATEGORIES = [
  {
    id: "animals",
    label: "Animals",
    labelAr: "الحيوانات",
    emoji: "🦁",
    color: "from-orange-400 to-amber-500",
    words: [
      { arabic: "أَسَد", english: "Lion", emoji: "🦁" },
      { arabic: "قِطَّة", english: "Cat", emoji: "🐱" },
      { arabic: "كَلْب", english: "Dog", emoji: "🐶" },
      { arabic: "حِصَان", english: "Horse", emoji: "🐴" },
      { arabic: "فِيل", english: "Elephant", emoji: "🐘" },
      { arabic: "أَرْنَب", english: "Rabbit", emoji: "🐰" },
      { arabic: "سَمَكَة", english: "Fish", emoji: "🐟" },
      { arabic: "طَائِر", english: "Bird", emoji: "🐦" },
      { arabic: "فَرَاشَة", english: "Butterfly", emoji: "🦋" },
      { arabic: "دُبّ", english: "Bear", emoji: "🐻" },
      { arabic: "جَمَل", english: "Camel", emoji: "🐪" },
      { arabic: "ضِفْدَع", english: "Frog", emoji: "🐸" },
    ],
  },
  {
    id: "foods",
    label: "Foods",
    labelAr: "الأطعمة",
    emoji: "🍎",
    color: "from-red-400 to-rose-500",
    words: [
      { arabic: "تُفَّاحَة", english: "Apple", emoji: "🍎" },
      { arabic: "مَوْز", english: "Banana", emoji: "🍌" },
      { arabic: "بُرْتُقَال", english: "Orange", emoji: "🍊" },
      { arabic: "فَرَاوِلَة", english: "Strawberry", emoji: "🍓" },
      { arabic: "خُبْز", english: "Bread", emoji: "🍞" },
      { arabic: "حَلِيب", english: "Milk", emoji: "🥛" },
      { arabic: "جُبْن", english: "Cheese", emoji: "🧀" },
      { arabic: "بَيْضَة", english: "Egg", emoji: "🥚" },
      { arabic: "أَرُزّ", english: "Rice", emoji: "🍚" },
      { arabic: "دَجَاج", english: "Chicken", emoji: "🍗" },
      { arabic: "عَسَل", english: "Honey", emoji: "🍯" },
      { arabic: "كَعْكَة", english: "Cake", emoji: "🎂" },
    ],
  },
  {
    id: "body",
    label: "Body Parts",
    labelAr: "أعضاء الجسم",
    emoji: "👁️",
    color: "from-teal-500 to-cyan-500",
    words: [
      { arabic: "رَأْس", english: "Head", emoji: "🗣️" },
      { arabic: "عَيْن", english: "Eye", emoji: "👁️" },
      { arabic: "أُذُن", english: "Ear", emoji: "👂" },
      { arabic: "أَنْف", english: "Nose", emoji: "👃" },
      { arabic: "فَم", english: "Mouth", emoji: "👄" },
      { arabic: "يَد", english: "Hand", emoji: "✋" },
      { arabic: "قَدَم", english: "Foot", emoji: "🦶" },
      { arabic: "قَلْب", english: "Heart", emoji: "❤️" },
      { arabic: "شَعْر", english: "Hair", emoji: "💇" },
      { arabic: "أَسْنَان", english: "Teeth", emoji: "🦷" },
      { arabic: "إِصْبَع", english: "Finger", emoji: "☝️" },
      { arabic: "ظَهْر", english: "Back", emoji: "🔙" },
    ],
  },
  {
    id: "family",
    label: "Family",
    labelAr: "العائلة",
    emoji: "👨‍👩‍👧",
    color: "from-violet-500 to-purple-600",
    words: [
      { arabic: "أَبّ", english: "Father", emoji: "👨" },
      { arabic: "أُمّ", english: "Mother", emoji: "👩" },
      { arabic: "أَخ", english: "Brother", emoji: "👦" },
      { arabic: "أُخْت", english: "Sister", emoji: "👧" },
      { arabic: "جَدّ", english: "Grandfather", emoji: "👴" },
      { arabic: "جَدَّة", english: "Grandmother", emoji: "👵" },
      { arabic: "عَمّ", english: "Uncle (pat.)", emoji: "👨‍💼" },
      { arabic: "عَمَّة", english: "Aunt (pat.)", emoji: "👩‍💼" },
      { arabic: "ابْن", english: "Son", emoji: "👦" },
      { arabic: "بِنْت", english: "Daughter", emoji: "👧" },
      { arabic: "زَوْج", english: "Husband", emoji: "💍" },
      { arabic: "طِفْل", english: "Child", emoji: "👶" },
    ],
  },
  {
    id: "school",
    label: "School",
    labelAr: "المدرسة",
    emoji: "🏫",
    color: "from-blue-500 to-indigo-600",
    words: [
      { arabic: "كِتَاب", english: "Book", emoji: "📚" },
      { arabic: "قَلَم", english: "Pen", emoji: "✏️" },
      { arabic: "مَدْرَسَة", english: "School", emoji: "🏫" },
      { arabic: "فَصْل", english: "Classroom", emoji: "🏛️" },
      { arabic: "مُعَلِّم", english: "Teacher", emoji: "👨‍🏫" },
      { arabic: "طَالِب", english: "Student", emoji: "🎒" },
      { arabic: "سَبُّورَة", english: "Blackboard", emoji: "🖊️" },
      { arabic: "مِسْطَرَة", english: "Ruler", emoji: "📏" },
      { arabic: "مِقَصّ", english: "Scissors", emoji: "✂️" },
      { arabic: "حَقِيبَة", english: "Bag", emoji: "🎒" },
      { arabic: "وَرَقَة", english: "Paper", emoji: "📄" },
      { arabic: "مَمْحَاة", english: "Eraser", emoji: "🧹" },
    ],
  },
  {
    id: "nature",
    label: "Nature",
    labelAr: "الطبيعة",
    emoji: "🌿",
    color: "from-green-500 to-emerald-600",
    words: [
      { arabic: "شَمْس", english: "Sun", emoji: "☀️" },
      { arabic: "قَمَر", english: "Moon", emoji: "🌙" },
      { arabic: "نَجْمَة", english: "Star", emoji: "⭐" },
      { arabic: "سَمَاء", english: "Sky", emoji: "🌌" },
      { arabic: "مَاء", english: "Water", emoji: "💧" },
      { arabic: "نَار", english: "Fire", emoji: "🔥" },
      { arabic: "شَجَرَة", english: "Tree", emoji: "🌳" },
      { arabic: "زَهْرَة", english: "Flower", emoji: "🌸" },
      { arabic: "جَبَل", english: "Mountain", emoji: "⛰️" },
      { arabic: "بَحْر", english: "Sea", emoji: "🌊" },
      { arabic: "رِيح", english: "Wind", emoji: "💨" },
      { arabic: "مَطَر", english: "Rain", emoji: "🌧️" },
    ],
  },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 22 } },
};

export default function Words() {
  const [activeCat, setActiveCat] = useState(CATEGORIES[0].id);
  const [speaking, setSpeaking] = useState<string | null>(null);

  const cat = CATEGORIES.find((c) => c.id === activeCat)!;

  const handleSpeak = (arabic: string) => {
    setSpeaking(arabic);
    speakArabic(arabic);
    setTimeout(() => setSpeaking(null), 1600);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Arabic Words</h1>
          <p className="text-xs text-muted-foreground">المفردات • Tap any word to hear it</p>
        </div>
      </header>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3 border-b border-border scrollbar-hide">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCat(c.id)}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold transition-all ${activeCat === c.id ? `bg-gradient-to-r ${c.color} text-white shadow-sm` : "bg-muted text-muted-foreground hover:text-foreground"}`}
          >
            <span>{c.emoji}</span> {c.label}
          </button>
        ))}
      </div>

      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`bg-gradient-to-r ${cat.color} rounded-2xl px-4 py-3 mb-4 flex items-center gap-2`}>
              <span className="text-2xl">{cat.emoji}</span>
              <div>
                <p className="font-extrabold text-white">{cat.label}</p>
                <p className="font-arabic text-sm text-white/80" dir="rtl">{cat.labelAr}</p>
              </div>
              <span className="ml-auto text-white/70 text-sm font-bold">{cat.words.length} words</span>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {cat.words.map((w) => (
                <motion.button
                  key={w.arabic}
                  variants={item}
                  onClick={() => handleSpeak(w.arabic)}
                  whileTap={{ scale: 0.95 }}
                  className={`bg-card border-2 rounded-2xl p-3 flex flex-col items-center gap-2 cursor-pointer transition-all text-left w-full ${speaking === w.arabic ? "border-primary bg-primary/5 shadow-md" : "border-border hover:border-primary/30 hover:bg-primary/3"}`}
                >
                  <span className="text-3xl">{w.emoji}</span>
                  <div className="text-center">
                    <p className="font-arabic text-xl font-bold text-foreground" dir="rtl">{w.arabic}</p>
                    <p className="text-xs font-semibold text-muted-foreground mt-0.5">{w.english}</p>
                  </div>
                  <div className={`p-1.5 rounded-lg transition-all ${speaking === w.arabic ? "bg-primary" : "bg-muted"}`}>
                    <Volume2 size={12} className={speaking === w.arabic ? "text-white animate-pulse" : "text-muted-foreground"} />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
