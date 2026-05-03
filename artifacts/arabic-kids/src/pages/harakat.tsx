import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2 } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const HARAKAT = [
  {
    id: "fatha",
    name: "Fatha",
    nameAr: "فَتْحَة",
    symbol: "\u064E",
    sound: 'Short "a"',
    soundEx: "like 'a' in 'cat'",
    color: "from-blue-400 to-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    description: 'A small diagonal stroke above the letter. Makes a short "a" sound.',
    words: [
      { arabic: "كَتَبَ", romanized: "kataba", meaning: "He wrote" },
      { arabic: "وَلَد", romanized: "walad", meaning: "Boy" },
      { arabic: "جَبَل", romanized: "jabal", meaning: "Mountain" },
    ],
  },
  {
    id: "kasra",
    name: "Kasra",
    nameAr: "كَسْرَة",
    symbol: "\u0650",
    sound: 'Short "i"',
    soundEx: "like 'i' in 'sit'",
    color: "from-rose-400 to-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    text: "text-rose-800",
    description: 'A small diagonal stroke below the letter. Makes a short "i" sound.',
    words: [
      { arabic: "كِتَاب", romanized: "kitaab", meaning: "Book" },
      { arabic: "بِئْر", romanized: "bi'r", meaning: "Well" },
      { arabic: "مِلْح", romanized: "milh", meaning: "Salt" },
    ],
  },
  {
    id: "damma",
    name: "Damma",
    nameAr: "ضَمَّة",
    symbol: "\u064F",
    sound: 'Short "u"',
    soundEx: "like 'oo' in 'book'",
    color: "from-amber-400 to-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    description: 'A small curl above the letter (like a tiny و). Makes a short "u" sound.',
    words: [
      { arabic: "كُتُب", romanized: "kutub", meaning: "Books" },
      { arabic: "بُيُوت", romanized: "buyoot", meaning: "Houses" },
      { arabic: "قُلُوب", romanized: "quloob", meaning: "Hearts" },
    ],
  },
  {
    id: "sukun",
    name: "Sukun",
    nameAr: "سُكُون",
    symbol: "\u0652",
    sound: "No vowel (silent)",
    soundEx: "the letter sound stops here",
    color: "from-gray-400 to-gray-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    text: "text-gray-700",
    description: "A small circle above the letter. Means the letter has no vowel — it's a 'closed' consonant.",
    words: [
      { arabic: "بَيْت", romanized: "bayt", meaning: "House" },
      { arabic: "كَلْب", romanized: "kalb", meaning: "Dog" },
      { arabic: "قَلْب", romanized: "qalb", meaning: "Heart" },
    ],
  },
  {
    id: "shadda",
    name: "Shadda",
    nameAr: "شَدَّة",
    symbol: "\u0651",
    sound: "Letter is doubled",
    soundEx: "hold the consonant twice as long",
    color: "from-violet-500 to-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
    text: "text-violet-800",
    description: "Looks like a small 'w' above the letter. It doubles the consonant — you say it twice!",
    words: [
      { arabic: "مُدَرِّس", romanized: "mudarris", meaning: "Teacher" },
      { arabic: "شَمَّ", romanized: "shamma", meaning: "He smelled" },
      { arabic: "جَدَّة", romanized: "jaddah", meaning: "Grandmother" },
    ],
  },
  {
    id: "tanwin-fath",
    name: "Tanwin Fath",
    nameAr: "تَنْوِين بِالفَتْح",
    symbol: "\u064B",
    sound: '"an" ending',
    soundEx: "adds '-an' to the end",
    color: "from-teal-400 to-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-200",
    text: "text-teal-800",
    description: 'Two fathas on the last letter of a word add an "an" sound at the end.',
    words: [
      { arabic: "كِتَابًا", romanized: "kitaaban", meaning: "A book (as object)" },
      { arabic: "بَيْتًا", romanized: "baytan", meaning: "A house (as object)" },
      { arabic: "وَلَدًا", romanized: "waladan", meaning: "A boy (as object)" },
    ],
  },
  {
    id: "tanwin-kasr",
    name: "Tanwin Kasr",
    nameAr: "تَنْوِين بِالكَسْر",
    symbol: "\u064D",
    sound: '"in" ending',
    soundEx: "adds '-in' to the end",
    color: "from-pink-400 to-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-200",
    text: "text-pink-800",
    description: 'Two kasras on the last letter add an "in" sound at the end.',
    words: [
      { arabic: "كِتَابٍ", romanized: "kitaabin", meaning: "Of a book" },
      { arabic: "بَيْتٍ", romanized: "baytin", meaning: "Of a house" },
      { arabic: "وَلَدٍ", romanized: "waladin", meaning: "Of a boy" },
    ],
  },
  {
    id: "tanwin-damm",
    name: "Tanwin Damm",
    nameAr: "تَنْوِين بِالضَّمّ",
    symbol: "\u064C",
    sound: '"un" ending',
    soundEx: "adds '-un' to the end",
    color: "from-orange-400 to-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-800",
    description: 'Two dammas on the last letter add an "un" sound at the end.',
    words: [
      { arabic: "كِتَابٌ", romanized: "kitaabun", meaning: "A book (as subject)" },
      { arabic: "بَيْتٌ", romanized: "baytun", meaning: "A house (as subject)" },
      { arabic: "وَلَدٌ", romanized: "waladun", meaning: "A boy (as subject)" },
    ],
  },
];

const ALL_LETTERS = [
  { letter: "ا", name: "Alef" },
  { letter: "ب", name: "Ba" },
  { letter: "ت", name: "Ta" },
  { letter: "ث", name: "Tha" },
  { letter: "ج", name: "Jim" },
  { letter: "ح", name: "Ha" },
  { letter: "خ", name: "Kha" },
  { letter: "د", name: "Dal" },
  { letter: "ذ", name: "Dhal" },
  { letter: "ر", name: "Ra" },
  { letter: "ز", name: "Zay" },
  { letter: "س", name: "Seen" },
  { letter: "ش", name: "Sheen" },
  { letter: "ص", name: "Sad" },
  { letter: "ض", name: "Dad" },
  { letter: "ط", name: "Ta'" },
  { letter: "ظ", name: "Dha'" },
  { letter: "ع", name: "Ain" },
  { letter: "غ", name: "Ghain" },
  { letter: "ف", name: "Fa" },
  { letter: "ق", name: "Qaf" },
  { letter: "ك", name: "Kaf" },
  { letter: "ل", name: "Lam" },
  { letter: "م", name: "Meem" },
  { letter: "ن", name: "Nun" },
  { letter: "ه", name: "Ha'" },
  { letter: "و", name: "Waw" },
  { letter: "ي", name: "Ya" },
];

// Per-letter example words for the three main harakat.
// Keyed by letter, then haraka id. Falls back to HARAKAT[x].words for sukun/shadda/tanwin.
const LETTER_EXAMPLES: Record<string, Record<string, { arabic: string; romanized: string; meaning: string }[]>> = {
  "ا": { fatha: [{ arabic: "أَسَد", romanized: "asad", meaning: "Lion" }, { arabic: "أَمَل", romanized: "amal", meaning: "Hope" }], kasra: [{ arabic: "إِبِل", romanized: "ibil", meaning: "Camels" }, { arabic: "إِنْسَان", romanized: "insaan", meaning: "Human" }], damma: [{ arabic: "أُمّ", romanized: "umm", meaning: "Mother" }, { arabic: "أُذُن", romanized: "udhun", meaning: "Ear" }] },
  "ب": { fatha: [{ arabic: "بَيْت", romanized: "bayt", meaning: "House" }, { arabic: "بَحْر", romanized: "bahr", meaning: "Sea" }], kasra: [{ arabic: "بِئْر", romanized: "bi'r", meaning: "Well" }, { arabic: "بِلَاد", romanized: "bilaad", meaning: "Countries" }], damma: [{ arabic: "بُرْتُقَال", romanized: "burtuqaal", meaning: "Orange" }, { arabic: "بُسْتَان", romanized: "bustaan", meaning: "Garden" }] },
  "ت": { fatha: [{ arabic: "تَمْر", romanized: "tamr", meaning: "Dates (fruit)" }, { arabic: "تَعَلَّمَ", romanized: "ta'allama", meaning: "He learned" }], kasra: [{ arabic: "تِلْمِيذ", romanized: "tilmeedh", meaning: "Student" }, { arabic: "تِين", romanized: "teen", meaning: "Figs" }], damma: [{ arabic: "تُفَّاحَة", romanized: "tuffaaha", meaning: "Apple" }, { arabic: "تُرَاب", romanized: "turaab", meaning: "Soil/Dust" }] },
  "ث": { fatha: [{ arabic: "ثَعْلَب", romanized: "tha'lab", meaning: "Fox" }, { arabic: "ثَمَرَة", romanized: "thamara", meaning: "Fruit" }], kasra: [{ arabic: "ثِقَل", romanized: "thiqal", meaning: "Weight" }, { arabic: "ثِمَار", romanized: "thimaar", meaning: "Fruits" }], damma: [{ arabic: "ثُعْبَان", romanized: "thu'baan", meaning: "Snake" }, { arabic: "ثُمَّ", romanized: "thumma", meaning: "Then" }] },
  "ج": { fatha: [{ arabic: "جَمَل", romanized: "jamal", meaning: "Camel" }, { arabic: "جَبَل", romanized: "jabal", meaning: "Mountain" }], kasra: [{ arabic: "جِسْر", romanized: "jisr", meaning: "Bridge" }, { arabic: "جِلْد", romanized: "jild", meaning: "Leather/Skin" }], damma: [{ arabic: "جُنْدِيّ", romanized: "jundiyy", meaning: "Soldier" }, { arabic: "جُمْلَة", romanized: "jumla", meaning: "Sentence" }] },
  "ح": { fatha: [{ arabic: "حَجَر", romanized: "hajar", meaning: "Stone" }, { arabic: "حَيَوَان", romanized: "hayawaan", meaning: "Animal" }], kasra: [{ arabic: "حِصَان", romanized: "hisaan", meaning: "Horse" }, { arabic: "حِجَاب", romanized: "hijaab", meaning: "Veil" }], damma: [{ arabic: "حُبّ", romanized: "hubb", meaning: "Love" }, { arabic: "حُمَار", romanized: "himaar", meaning: "Donkey" }] },
  "خ": { fatha: [{ arabic: "خَرِيطَة", romanized: "khareeTa", meaning: "Map" }, { arabic: "خَرُوف", romanized: "kharoof", meaning: "Sheep" }], kasra: [{ arabic: "خِيَار", romanized: "khiyaar", meaning: "Cucumber" }, { arabic: "خِدْمَة", romanized: "khidma", meaning: "Service" }], damma: [{ arabic: "خُبْز", romanized: "khubz", meaning: "Bread" }, { arabic: "خُضَرَوَات", romanized: "khuDarawaat", meaning: "Vegetables" }] },
  "د": { fatha: [{ arabic: "دَرْس", romanized: "dars", meaning: "Lesson" }, { arabic: "دَجَاج", romanized: "dajaaj", meaning: "Chicken" }], kasra: [{ arabic: "دِيك", romanized: "deek", meaning: "Rooster" }, { arabic: "دِرَاسَة", romanized: "diraasa", meaning: "Study" }], damma: [{ arabic: "دُبّ", romanized: "dubb", meaning: "Bear" }, { arabic: "دُكَّان", romanized: "dukkaan", meaning: "Shop" }] },
  "ذ": { fatha: [{ arabic: "ذَيْل", romanized: "dhayl", meaning: "Tail" }, { arabic: "ذَهَبَ", romanized: "dhahaba", meaning: "He went" }], kasra: [{ arabic: "ذِئْب", romanized: "dhi'b", meaning: "Wolf" }, { arabic: "ذِكْرَى", romanized: "dhikraa", meaning: "Memory" }], damma: [{ arabic: "ذُرَة", romanized: "dhura", meaning: "Corn" }, { arabic: "ذُبَاب", romanized: "dhubaab", meaning: "Fly (insect)" }] },
  "ر": { fatha: [{ arabic: "رَأْس", romanized: "ra's", meaning: "Head" }, { arabic: "رَجُل", romanized: "rajul", meaning: "Man" }], kasra: [{ arabic: "رِحْلَة", romanized: "rihla", meaning: "Trip/Journey" }, { arabic: "رِيح", romanized: "reeh", meaning: "Wind" }], damma: [{ arabic: "رُمَّان", romanized: "rummaan", meaning: "Pomegranate" }, { arabic: "رُكْبَة", romanized: "rukba", meaning: "Knee" }] },
  "ز": { fatha: [{ arabic: "زَهْرَة", romanized: "zahra", meaning: "Flower" }, { arabic: "زَيْتُون", romanized: "zaytoon", meaning: "Olives" }], kasra: [{ arabic: "زِرَاعَة", romanized: "ziraa'a", meaning: "Farming" }, { arabic: "زِيَارَة", romanized: "ziyaara", meaning: "Visit" }], damma: [{ arabic: "زُجَاج", romanized: "zujaaj", meaning: "Glass" }, { arabic: "زُهُور", romanized: "zuhoor", meaning: "Flowers" }] },
  "س": { fatha: [{ arabic: "سَمَكَة", romanized: "samaka", meaning: "Fish" }, { arabic: "سَمَاء", romanized: "samaa'", meaning: "Sky" }], kasra: [{ arabic: "سِتَّة", romanized: "sitta", meaning: "Six" }, { arabic: "سِلَاح", romanized: "silaah", meaning: "Weapon" }], damma: [{ arabic: "سُكَّر", romanized: "sukkaar", meaning: "Sugar" }, { arabic: "سُوق", romanized: "sooq", meaning: "Market" }] },
  "ش": { fatha: [{ arabic: "شَجَرَة", romanized: "shajara", meaning: "Tree" }, { arabic: "شَمْس", romanized: "shams", meaning: "Sun" }], kasra: [{ arabic: "شِتَاء", romanized: "shitaa'", meaning: "Winter" }, { arabic: "شِعْر", romanized: "shi'r", meaning: "Poetry" }], damma: [{ arabic: "شُجَاع", romanized: "shujaa'", meaning: "Brave" }, { arabic: "شُرُوق", romanized: "shurooq", meaning: "Sunrise" }] },
  "ص": { fatha: [{ arabic: "صَابُون", romanized: "saaboon", meaning: "Soap" }, { arabic: "صَدِيق", romanized: "Sadeeq", meaning: "Friend" }], kasra: [{ arabic: "صِحَّة", romanized: "SiHHa", meaning: "Health" }, { arabic: "صِنَاعَة", romanized: "Sinaa'a", meaning: "Industry" }], damma: [{ arabic: "صُورَة", romanized: "Soora", meaning: "Picture" }, { arabic: "صُبْح", romanized: "SubH", meaning: "Morning" }] },
  "ض": { fatha: [{ arabic: "ضَفْدَع", romanized: "Difda'", meaning: "Frog" }, { arabic: "ضَحِكَ", romanized: "DaHika", meaning: "He laughed" }], kasra: [{ arabic: "ضِفَّة", romanized: "Diffa", meaning: "Riverbank" }, { arabic: "ضِيَاء", romanized: "Diyaa'", meaning: "Light" }], damma: [{ arabic: "ضُحَى", romanized: "DuHaa", meaning: "Morning sun" }, { arabic: "ضُغُوط", romanized: "Dughoot", meaning: "Pressures" }] },
  "ط": { fatha: [{ arabic: "طَاوِلَة", romanized: "Taawila", meaning: "Table" }, { arabic: "طَيَّارَة", romanized: "Tayyaara", meaning: "Airplane" }], kasra: [{ arabic: "طِفْل", romanized: "Tifl", meaning: "Child" }, { arabic: "طِبّ", romanized: "Tibb", meaning: "Medicine" }], damma: [{ arabic: "طُيُور", romanized: "Tuyoor", meaning: "Birds" }, { arabic: "طُوفَان", romanized: "Toofaan", meaning: "Flood" }] },
  "ظ": { fatha: [{ arabic: "ظَبْي", romanized: "Dhabi", meaning: "Gazelle" }, { arabic: "ظَلَمَ", romanized: "Dhalama", meaning: "He wronged" }], kasra: [{ arabic: "ظِلّ", romanized: "Dhil", meaning: "Shadow" }, { arabic: "ظِبَاء", romanized: "Dhibaa'", meaning: "Gazelles" }], damma: [{ arabic: "ظُهُور", romanized: "Dhuhoor", meaning: "Appearances" }, { arabic: "ظُلْمَة", romanized: "Dhulma", meaning: "Darkness" }] },
  "ع": { fatha: [{ arabic: "عَيْن", romanized: "'ayn", meaning: "Eye" }, { arabic: "عَصِير", romanized: "'aseer", meaning: "Juice" }], kasra: [{ arabic: "عِلْم", romanized: "'ilm", meaning: "Knowledge" }, { arabic: "عِنَب", romanized: "'inab", meaning: "Grapes" }], damma: [{ arabic: "عُصْفُور", romanized: "'uSfoor", meaning: "Sparrow" }, { arabic: "عُمُر", romanized: "'umur", meaning: "Age/Life" }] },
  "غ": { fatha: [{ arabic: "غَيْمَة", romanized: "ghayma", meaning: "Cloud" }, { arabic: "غَزَالَة", romanized: "ghazaala", meaning: "Gazelle" }], kasra: [{ arabic: "غِطَاء", romanized: "ghiTaa'", meaning: "Cover/Lid" }, { arabic: "غِنَاء", romanized: "ghinaa'", meaning: "Singing" }], damma: [{ arabic: "غُرْفَة", romanized: "ghurfa", meaning: "Room" }, { arabic: "غُصْن", romanized: "ghusn", meaning: "Branch" }] },
  "ف": { fatha: [{ arabic: "فَأْر", romanized: "fa'r", meaning: "Mouse" }, { arabic: "فَلَاح", romanized: "fallaah", meaning: "Farmer" }], kasra: [{ arabic: "فِيل", romanized: "feel", meaning: "Elephant" }, { arabic: "فِضَّة", romanized: "fidDa", meaning: "Silver" }], damma: [{ arabic: "فُرْصَة", romanized: "furSa", meaning: "Opportunity" }, { arabic: "فُسْتَان", romanized: "fustaan", meaning: "Dress" }] },
  "ق": { fatha: [{ arabic: "قَمَر", romanized: "qamar", meaning: "Moon" }, { arabic: "قَلْب", romanized: "qalb", meaning: "Heart" }], kasra: [{ arabic: "قِطَّة", romanized: "qiTTa", meaning: "Cat" }, { arabic: "قِصَّة", romanized: "qiSSa", meaning: "Story" }], damma: [{ arabic: "قُبَّة", romanized: "qubba", meaning: "Dome" }, { arabic: "قُرْآن", romanized: "qur'aan", meaning: "Quran" }] },
  "ك": { fatha: [{ arabic: "كَلْب", romanized: "kalb", meaning: "Dog" }, { arabic: "كَبِير", romanized: "kabeer", meaning: "Big" }], kasra: [{ arabic: "كِتَاب", romanized: "kitaab", meaning: "Book" }, { arabic: "كِلَاب", romanized: "kilaab", meaning: "Dogs" }], damma: [{ arabic: "كُرَة", romanized: "kura", meaning: "Ball" }, { arabic: "كُوب", romanized: "koob", meaning: "Cup" }] },
  "ل": { fatha: [{ arabic: "لَيْل", romanized: "layl", meaning: "Night" }, { arabic: "لَبَن", romanized: "laban", meaning: "Milk/Yogurt" }], kasra: [{ arabic: "لِسَان", romanized: "lisaan", meaning: "Tongue" }, { arabic: "لِقَاء", romanized: "liqaa'", meaning: "Meeting" }], damma: [{ arabic: "لُغَة", romanized: "lugha", meaning: "Language" }, { arabic: "لُعْبَة", romanized: "lu'ba", meaning: "Toy/Game" }] },
  "م": { fatha: [{ arabic: "مَاء", romanized: "maa'", meaning: "Water" }, { arabic: "مَدْرَسَة", romanized: "madrasa", meaning: "School" }], kasra: [{ arabic: "مِلْح", romanized: "milH", meaning: "Salt" }, { arabic: "مِفْتَاح", romanized: "miftaaH", meaning: "Key" }], damma: [{ arabic: "مُدَرِّس", romanized: "mudarris", meaning: "Teacher" }, { arabic: "مُوز", romanized: "mooz", meaning: "Banana" }] },
  "ن": { fatha: [{ arabic: "نَجْمَة", romanized: "najma", meaning: "Star" }, { arabic: "نَهْر", romanized: "nahr", meaning: "River" }], kasra: [{ arabic: "نِمْر", romanized: "nimr", meaning: "Leopard" }, { arabic: "نِعْمَة", romanized: "ni'ma", meaning: "Blessing" }], damma: [{ arabic: "نُور", romanized: "noor", meaning: "Light" }, { arabic: "نُجُوم", romanized: "nujoom", meaning: "Stars" }] },
  "ه": { fatha: [{ arabic: "هَدِيَّة", romanized: "hadiyya", meaning: "Gift" }, { arabic: "هَوَاء", romanized: "hawaa'", meaning: "Air/Wind" }], kasra: [{ arabic: "هِرَّة", romanized: "hirra", meaning: "Cat" }, { arabic: "هِلَال", romanized: "hilaal", meaning: "Crescent" }], damma: [{ arabic: "هُدْهُد", romanized: "hudhud", meaning: "Hoopoe Bird" }, { arabic: "هُمُوم", romanized: "humoom", meaning: "Worries" }] },
  "و": { fatha: [{ arabic: "وَلَد", romanized: "walad", meaning: "Boy" }, { arabic: "وَرْدَة", romanized: "warda", meaning: "Rose" }], kasra: [{ arabic: "وِسَادَة", romanized: "wisaada", meaning: "Pillow" }, { arabic: "وِقَايَة", romanized: "wiqaaya", meaning: "Protection" }], damma: [{ arabic: "وُجُود", romanized: "wujood", meaning: "Existence" }, { arabic: "وُرُود", romanized: "wurood", meaning: "Roses" }] },
  "ي": { fatha: [{ arabic: "يَد", romanized: "yad", meaning: "Hand" }, { arabic: "يَوْم", romanized: "yawm", meaning: "Day" }], kasra: [{ arabic: "يَسِير", romanized: "yaseer", meaning: "Easy" }, { arabic: "يَمِين", romanized: "yameen", meaning: "Right side" }], damma: [{ arabic: "يُوسُف", romanized: "yoosuf", meaning: "Joseph (name)" }, { arabic: "يُشْرِق", romanized: "yushriq", meaning: "It shines" }] },
};

export default function Harakat() {
  const [selected, setSelected] = useState<typeof HARAKAT[0]>(HARAKAT[0]);
  const [demoLetter, setDemoLetter] = useState(ALL_LETTERS[1]); // start on Ba
  const [speaking, setSpeaking] = useState<string | null>(null);

  const handleSpeak = (text: string, id: string) => {
    setSpeaking(id);
    speakArabic(text);
    setTimeout(() => setSpeaking(null), 1500);
  };

  const demoText = demoLetter.letter + selected.symbol;

  const handleSelectHaraka = (h: typeof HARAKAT[0]) => {
    setSelected(h);
    // Speak the first example word for this haraka — isolated letter+diacritic
    // can mis-fire in TTS (e.g. ا + tanwin says "alif" instead of "-an")
    handleSpeak(h.words[0].arabic, "demo");
  };

  const handleSelectLetter = (l: typeof ALL_LETTERS[0]) => {
    setDemoLetter(l);
    // For the letter picker, use ب as a reliable TTS base when the selected
    // letter is ا (Alef) since Alef+haraka is often mispronounced by TTS
    const base = l.letter === "ا" ? "ب" : l.letter;
    handleSpeak(base + selected.symbol, "demo");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div>
          <h1 className="text-xl font-extrabold">Harakat — Vowel Marks</h1>
          <p className="text-xs text-muted-foreground">الحَرَكَات • Tap any letter or mark to hear it</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Intro */}
        <div className="bg-gradient-to-br from-primary/10 to-teal-50 border border-primary/20 rounded-2xl p-4">
          <p className="font-bold text-sm text-foreground mb-1">What are Harakat?</p>
          <p className="text-xs text-muted-foreground leading-relaxed">Harakat (الحَرَكَات) are small symbols written above or below Arabic letters to show how to pronounce the vowels. Pick any letter below, then tap a vowel mark to hear exactly how that combination sounds!</p>
        </div>

        {/* === LETTER PICKER — all 28 === */}
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">
            Pick a letter — <span className={selected.text}>currently: {demoLetter.name} ({demoLetter.letter})</span>
          </p>
          <div className="overflow-x-auto pb-1" dir="rtl">
            <div className="flex gap-2 w-max">
              {ALL_LETTERS.map((l) => (
                <button
                  key={l.letter}
                  onClick={() => handleSelectLetter(l)}
                  title={l.name}
                  className={`font-arabic text-xl font-bold w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                    demoLetter.letter === l.letter
                      ? `bg-gradient-to-br ${selected.color} text-white shadow-md scale-110`
                      : "bg-muted hover:bg-muted/70 text-foreground"
                  }`}
                >
                  {l.letter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* === HARAKA SELECTOR — 8 marks, tap = select + speak === */}
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">Pick a vowel mark</p>
          <div className="grid grid-cols-4 gap-2">
            {HARAKAT.map((h) => (
              <button
                key={h.id}
                onClick={() => handleSelectHaraka(h)}
                className={`rounded-2xl p-3 flex flex-col items-center gap-1 border-2 transition-all cursor-pointer active:scale-95 ${
                  selected.id === h.id
                    ? `bg-gradient-to-br ${h.color} text-white border-transparent shadow-md`
                    : `${h.bg} ${h.border} hover:shadow-sm`
                }`}
              >
                <span className="font-arabic text-2xl font-black" dir="rtl">
                  {demoLetter.letter}{h.symbol}
                </span>
                <span className={`text-[10px] font-bold leading-tight text-center ${selected.id === h.id ? "text-white/90" : "text-muted-foreground"}`}>
                  {h.name}
                </span>
                <Volume2
                  size={11}
                  className={selected.id === h.id && speaking === "demo" ? "text-white animate-pulse" : selected.id === h.id ? "text-white/60" : "text-muted-foreground/40"}
                />
              </button>
            ))}
          </div>
        </div>

        {/* === DETAIL PANEL === */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`${selected.bg} border-2 ${selected.border} rounded-3xl p-5 space-y-4`}
          >
            <div className="flex items-start gap-4">
              {/* Big interactive demo */}
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={() => handleSpeak(demoText, "demo")}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className={`w-28 h-28 rounded-2xl flex items-center justify-center bg-gradient-to-br ${selected.color} shadow-lg`}>
                    <span className="font-arabic text-7xl font-black text-white drop-shadow" dir="rtl">
                      {demoLetter.letter}{selected.symbol}
                    </span>
                  </div>
                  <span className={`text-xs font-bold ${selected.text} opacity-70 group-hover:opacity-100 transition-opacity`}>
                    {speaking === "demo" ? "🔊 Speaking…" : "Tap to hear →"}
                  </span>
                </button>
                <p className={`text-xs font-semibold ${selected.text} text-center`}>
                  {demoLetter.name} + {selected.name}
                </p>
              </div>

              <div className="flex-1 space-y-1.5 pt-1">
                <p className={`text-2xl font-black ${selected.text}`}>{selected.name}</p>
                <p className={`font-arabic text-base ${selected.text}`} dir="rtl">{selected.nameAr}</p>
                <div className={`inline-block px-2 py-1 rounded-lg bg-white/60 text-xs font-bold ${selected.text}`}>{selected.sound}</div>
                <p className={`text-xs ${selected.text} opacity-80`}>{selected.soundEx}</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{selected.description}</p>
              </div>
            </div>

            {/* Example words */}
            <div>
              <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-2">
                Example words{LETTER_EXAMPLES[demoLetter.letter]?.[selected.id] ? ` — with ${demoLetter.name}` : ""}
              </p>
              <div className="space-y-2">
                {(LETTER_EXAMPLES[demoLetter.letter]?.[selected.id] ?? selected.words).map((w) => (
                  <button
                    key={w.arabic}
                    onClick={() => handleSpeak(w.arabic, w.arabic)}
                    className="w-full flex items-center gap-3 bg-white/70 border border-white rounded-2xl px-4 py-3 hover:bg-white transition-all cursor-pointer text-left active:scale-[0.98]"
                  >
                    <div className="flex-1 text-right">
                      <span className={`font-arabic text-2xl font-bold ${selected.text}`} dir="rtl">{w.arabic}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground italic">{w.romanized}</p>
                      <p className="text-sm font-semibold text-foreground">{w.meaning}</p>
                    </div>
                    <Volume2 size={14} className={speaking === w.arabic ? `${selected.text} animate-pulse` : "text-muted-foreground/40"} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quick reference */}
        <div className="bg-muted/60 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-3">Quick Reference</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5" dir="rtl">
            {HARAKAT.map((h) => (
              <button
                key={h.id}
                onClick={() => handleSelectHaraka(h)}
                className="flex items-center gap-2 text-left hover:opacity-80 transition-opacity"
              >
                <span className={`font-arabic text-xl font-bold w-10 text-center ${h.text}`} dir="rtl">{demoLetter.letter}{h.symbol}</span>
                <div>
                  <span className="text-sm font-bold text-foreground">{h.name}</span>
                  <span className="text-xs text-muted-foreground block">{h.sound}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
