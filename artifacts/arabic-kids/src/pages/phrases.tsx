import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, Sun, Moon, Smile, Heart, Star } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const CATEGORIES = [
  {
    title: "Greetings",
    titleAr: "التحيات",
    icon: Smile,
    color: "from-teal-500 to-cyan-500",
    phrases: [
      { arabic: "السَّلَامُ عَلَيْكُم", english: "Peace be upon you (Hello)", romanized: "As-salāmu ʿalaykum" },
      { arabic: "وَعَلَيْكُمُ السَّلَام", english: "And upon you peace (Reply)", romanized: "Wa ʿalaykumu s-salām" },
      { arabic: "مَرْحَبًا", english: "Welcome / Hi", romanized: "Marhaban" },
      { arabic: "أَهْلًا", english: "Hello / Hi", romanized: "Ahlan" },
      { arabic: "كَيْفَ حَالُك؟", english: "How are you?", romanized: "Kayfa ḥāluk?" },
      { arabic: "بِخَيْر، شُكْرًا", english: "Fine, thank you", romanized: "Bikhair, shukran" },
    ],
  },
  {
    title: "Morning & Evening",
    titleAr: "الصباح والمساء",
    icon: Sun,
    color: "from-amber-400 to-orange-500",
    phrases: [
      { arabic: "صَبَاحُ الخَيْر", english: "Good morning", romanized: "Ṣabāḥ al-khayr" },
      { arabic: "صَبَاحُ النُّور", english: "Morning of light (reply)", romanized: "Ṣabāḥ an-nūr" },
      { arabic: "مَسَاءُ الخَيْر", english: "Good evening", romanized: "Masāʾ al-khayr" },
      { arabic: "مَسَاءُ النُّور", english: "Evening of light (reply)", romanized: "Masāʾ an-nūr" },
      { arabic: "تُصْبِح عَلَى خَيْر", english: "Good night", romanized: "Tuṣbiḥ ʿalā khayr" },
      { arabic: "وَأَنْتَ مِن أَهْله", english: "Good night (reply)", romanized: "Wa anta min ahlih" },
    ],
  },
  {
    title: "Polite Words",
    titleAr: "الكلمات المهذبة",
    icon: Heart,
    color: "from-rose-400 to-pink-500",
    phrases: [
      { arabic: "شُكْرًا", english: "Thank you", romanized: "Shukran" },
      { arabic: "شُكْرًا جَزِيلًا", english: "Thank you very much", romanized: "Shukran jazīlan" },
      { arabic: "عَفْوًا", english: "You're welcome / Excuse me", romanized: "ʿAfwan" },
      { arabic: "مِن فَضْلِك", english: "Please", romanized: "Min faḍlik" },
      { arabic: "آسِف", english: "Sorry", romanized: "Āsif" },
      { arabic: "بِسْمِ الله", english: "In the name of God", romanized: "Bismillāh" },
    ],
  },
  {
    title: "Classroom",
    titleAr: "في الفصل",
    icon: Star,
    color: "from-violet-500 to-purple-600",
    phrases: [
      { arabic: "نَعَم", english: "Yes", romanized: "Naʿam" },
      { arabic: "لَا", english: "No", romanized: "Lā" },
      { arabic: "أَفْهَم", english: "I understand", romanized: "Afham" },
      { arabic: "لَا أَفْهَم", english: "I don't understand", romanized: "Lā afham" },
      { arabic: "أُرِيد أَن أَعرِف", english: "I want to know", romanized: "Urīd an aʿrif" },
      { arabic: "مَا مَعْنَى هَذَا؟", english: "What does this mean?", romanized: "Mā maʿnā hādhā?" },
    ],
  },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 22 } } };

export default function Phrases() {
  const [speaking, setSpeaking] = useState<string | null>(null);

  const handleSpeak = (arabic: string) => {
    setSpeaking(arabic);
    speakArabic(arabic);
    setTimeout(() => setSpeaking(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Useful Phrases</h1>
          <p className="text-xs text-muted-foreground">العبارات المفيدة • Tap 🔊 to hear</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-8">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.title}>
              <div className={`bg-gradient-to-r ${cat.color} rounded-2xl px-4 py-3 flex items-center gap-3 mb-3`}>
                <Icon size={20} className="text-white" />
                <div>
                  <p className="font-extrabold text-white">{cat.title}</p>
                  <p className="font-arabic text-sm text-white/80" dir="rtl">{cat.titleAr}</p>
                </div>
              </div>
              <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-2">
                {cat.phrases.map((p) => (
                  <motion.div
                    key={p.arabic}
                    variants={item}
                    className="bg-card border border-border rounded-2xl px-4 py-3 flex items-center gap-3"
                  >
                    <button
                      onClick={() => handleSpeak(p.arabic)}
                      className={`shrink-0 p-2 rounded-xl transition-all ${speaking === p.arabic ? "bg-primary text-white animate-pulse" : "bg-muted hover:bg-primary/10"}`}
                    >
                      <Volume2 size={16} className={speaking === p.arabic ? "text-white" : "text-primary"} />
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className="font-arabic text-xl font-bold text-foreground text-right" dir="rtl">{p.arabic}</p>
                      <p className="text-sm font-semibold text-muted-foreground">{p.english}</p>
                      <p className="text-xs text-muted-foreground/70 italic">{p.romanized}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
