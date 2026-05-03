import { Router } from "express";
import { db } from "@workspace/db";
import { lessonProgressTable } from "@workspace/db";

const router = Router();

const ARABIC_LESSONS = [
  // ─── ALPHABET LESSONS (in order, 3 letters per group) ───────────────────────
  {
    id: "alef-ba-ta",
    title: "Letters: Alef, Ba, Ta",
    titleAr: "الحروف: أ، ب، ت",
    type: "alphabet" as const,
    difficulty: "beginner" as const,
    order: 1,
    locked: false,
    letters: [
      { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد", forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" } },
      { letter: "ب", name: "Ba", nameAr: "بَاء", transliteration: "b", exampleWord: "House", exampleWordAr: "بَيْت", forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" } },
      { letter: "ت", name: "Ta", nameAr: "تَاء", transliteration: "t", exampleWord: "Apple", exampleWordAr: "تُفَّاحَة", forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" } },
    ],
  },
  {
    id: "tha-jeem-ha",
    title: "Letters: Tha, Jeem, Ha",
    titleAr: "الحروف: ث، ج، ح",
    type: "alphabet" as const,
    difficulty: "beginner" as const,
    order: 2,
    locked: false,
    letters: [
      { letter: "ث", name: "Tha", nameAr: "ثَاء", transliteration: "th", exampleWord: "Snake", exampleWordAr: "ثُعْبَان", forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" } },
      { letter: "ج", name: "Jeem", nameAr: "جِيم", transliteration: "j", exampleWord: "Camel", exampleWordAr: "جَمَل", forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" } },
      { letter: "ح", name: "Ha", nameAr: "حَاء", transliteration: "h", exampleWord: "Horse", exampleWordAr: "حِصَان", forms: { isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح" } },
    ],
  },
  {
    id: "kha-dal-dhal",
    title: "Letters: Kha, Dal, Dhal",
    titleAr: "الحروف: خ، د، ذ",
    type: "alphabet" as const,
    difficulty: "beginner" as const,
    order: 3,
    locked: false,
    letters: [
      { letter: "خ", name: "Kha", nameAr: "خَاء", transliteration: "kh", exampleWord: "Map", exampleWordAr: "خَرِيطَة", forms: { isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ" } },
      { letter: "د", name: "Dal", nameAr: "دَال", transliteration: "d", exampleWord: "Bear", exampleWordAr: "دُبّ", forms: { isolated: "د", initial: "د", medial: "ـد", final: "ـد" } },
      { letter: "ذ", name: "Dhal", nameAr: "ذَال", transliteration: "dh", exampleWord: "Tail", exampleWordAr: "ذَيْل", forms: { isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ" } },
    ],
  },
  {
    id: "ra-zay-seen",
    title: "Letters: Ra, Zay, Seen",
    titleAr: "الحروف: ر، ز، س",
    type: "alphabet" as const,
    difficulty: "beginner" as const,
    order: 4,
    locked: false,
    letters: [
      { letter: "ر", name: "Ra", nameAr: "رَاء", transliteration: "r", exampleWord: "Head", exampleWordAr: "رَأْس", forms: { isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" } },
      { letter: "ز", name: "Zay", nameAr: "زَاي", transliteration: "z", exampleWord: "Flower", exampleWordAr: "زَهْرَة", forms: { isolated: "ز", initial: "ز", medial: "ـز", final: "ـز" } },
      { letter: "س", name: "Seen", nameAr: "سِين", transliteration: "s", exampleWord: "Fish", exampleWordAr: "سَمَكَة", forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" } },
    ],
  },
  {
    id: "shin-sad-dad",
    title: "Letters: Shin, Sad, Dad",
    titleAr: "الحروف: ش، ص، ض",
    type: "alphabet" as const,
    difficulty: "intermediate" as const,
    order: 5,
    locked: false,
    letters: [
      { letter: "ش", name: "Shin", nameAr: "شِين", transliteration: "sh", exampleWord: "Tree", exampleWordAr: "شَجَرَة", forms: { isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" } },
      { letter: "ص", name: "Sad", nameAr: "صَاد", transliteration: "s*", exampleWord: "Soap", exampleWordAr: "صَابُون", forms: { isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" } },
      { letter: "ض", name: "Dad", nameAr: "ضَاد", transliteration: "d*", exampleWord: "Frog", exampleWordAr: "ضِفْدَع", forms: { isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض" } },
    ],
  },
  {
    id: "ta-dha-ayn",
    title: "Letters: Ta, Dha, Ayn",
    titleAr: "الحروف: ط، ظ، ع",
    type: "alphabet" as const,
    difficulty: "intermediate" as const,
    order: 6,
    locked: false,
    letters: [
      { letter: "ط", name: "Ta (emp.)", nameAr: "طَاء", transliteration: "t*", exampleWord: "Table", exampleWordAr: "طَاوِلَة", forms: { isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط" } },
      { letter: "ظ", name: "Dha", nameAr: "ظَاء", transliteration: "dh*", exampleWord: "Shadow", exampleWordAr: "ظِل", forms: { isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ" } },
      { letter: "ع", name: "Ayn", nameAr: "عَيْن", transliteration: "'a", exampleWord: "Eye", exampleWordAr: "عَيْن", forms: { isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع" } },
    ],
  },
  {
    id: "ghayn-fa-qaf",
    title: "Letters: Ghayn, Fa, Qaf",
    titleAr: "الحروف: غ، ف، ق",
    type: "alphabet" as const,
    difficulty: "intermediate" as const,
    order: 7,
    locked: false,
    letters: [
      { letter: "غ", name: "Ghayn", nameAr: "غَيْن", transliteration: "gh", exampleWord: "Cloud", exampleWordAr: "غَيْمَة", forms: { isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ" } },
      { letter: "ف", name: "Fa", nameAr: "فَاء", transliteration: "f", exampleWord: "Mouse", exampleWordAr: "فَأْر", forms: { isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف" } },
      { letter: "ق", name: "Qaf", nameAr: "قَاف", transliteration: "q", exampleWord: "Moon", exampleWordAr: "قَمَر", forms: { isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق" } },
    ],
  },
  {
    id: "kaf-lam-meem",
    title: "Letters: Kaf, Lam, Meem",
    titleAr: "الحروف: ك، ل، م",
    type: "alphabet" as const,
    difficulty: "intermediate" as const,
    order: 8,
    locked: false,
    letters: [
      { letter: "ك", name: "Kaf", nameAr: "كَاف", transliteration: "k", exampleWord: "Dog", exampleWordAr: "كَلْب", forms: { isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك" } },
      { letter: "ل", name: "Lam", nameAr: "لَام", transliteration: "l", exampleWord: "Toy", exampleWordAr: "لُعْبَة", forms: { isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل" } },
      { letter: "م", name: "Meem", nameAr: "مِيم", transliteration: "m", exampleWord: "Water", exampleWordAr: "مَاء", forms: { isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" } },
    ],
  },
  {
    id: "noon-ha-waw",
    title: "Letters: Noon, Ha, Waw",
    titleAr: "الحروف: ن، ه، و",
    type: "alphabet" as const,
    difficulty: "advanced" as const,
    order: 9,
    locked: false,
    letters: [
      { letter: "ن", name: "Noon", nameAr: "نُون", transliteration: "n", exampleWord: "Star", exampleWordAr: "نَجْمَة", forms: { isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن" } },
      { letter: "ه", name: "Ha", nameAr: "هَاء", transliteration: "h", exampleWord: "Gift", exampleWordAr: "هَدِيَّة", forms: { isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه" } },
      { letter: "و", name: "Waw", nameAr: "وَاو", transliteration: "w", exampleWord: "Rose", exampleWordAr: "وَرْدَة", forms: { isolated: "و", initial: "و", medial: "ـو", final: "ـو" } },
    ],
  },
  {
    id: "ya-review",
    title: "Letter: Ya & Review",
    titleAr: "الحرف: ي ومراجعة",
    type: "alphabet" as const,
    difficulty: "advanced" as const,
    order: 10,
    locked: false,
    letters: [
      { letter: "ي", name: "Ya", nameAr: "يَاء", transliteration: "y", exampleWord: "Hand", exampleWordAr: "يَد", forms: { isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي" } },
      { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد", forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" } },
      { letter: "م", name: "Meem", nameAr: "مِيم", transliteration: "m", exampleWord: "Water", exampleWordAr: "مَاء", forms: { isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" } },
    ],
  },
  // ─── PRACTICE LESSONS (games, in order after all letters) ────────────────────
  {
    id: "matching-1",
    title: "Match Letters! (Beginner)",
    titleAr: "طَابِق الحُرُوف",
    type: "matching" as const,
    difficulty: "beginner" as const,
    order: 11,
    locked: false,
    letters: [
      { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد", forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" } },
      { letter: "ب", name: "Ba", nameAr: "بَاء", transliteration: "b", exampleWord: "House", exampleWordAr: "بَيْت", forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" } },
      { letter: "ت", name: "Ta", nameAr: "تَاء", transliteration: "t", exampleWord: "Apple", exampleWordAr: "تُفَّاحَة", forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" } },
      { letter: "ج", name: "Jeem", nameAr: "جِيم", transliteration: "j", exampleWord: "Camel", exampleWordAr: "جَمَل", forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" } },
    ],
  },
  {
    id: "quiz-1",
    title: "Quiz: First Letters",
    titleAr: "اختِبَار: الحُرُوف الأولى",
    type: "quiz" as const,
    difficulty: "beginner" as const,
    order: 12,
    locked: false,
    letters: [
      { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد", forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" } },
      { letter: "ب", name: "Ba", nameAr: "بَاء", transliteration: "b", exampleWord: "House", exampleWordAr: "بَيْت", forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" } },
      { letter: "ت", name: "Ta", nameAr: "تَاء", transliteration: "t", exampleWord: "Apple", exampleWordAr: "تُفَّاحَة", forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" } },
      { letter: "ث", name: "Tha", nameAr: "ثَاء", transliteration: "th", exampleWord: "Snake", exampleWordAr: "ثُعْبَان", forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" } },
      { letter: "ج", name: "Jeem", nameAr: "جِيم", transliteration: "j", exampleWord: "Camel", exampleWordAr: "جَمَل", forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" } },
    ],
  },
  {
    id: "listening-1",
    title: "Listen & Find",
    titleAr: "اِسْتَمِع وَاعْثُر",
    type: "listening" as const,
    difficulty: "intermediate" as const,
    order: 13,
    locked: false,
    letters: [
      { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد", forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" } },
      { letter: "ب", name: "Ba", nameAr: "بَاء", transliteration: "b", exampleWord: "House", exampleWordAr: "بَيْت", forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" } },
      { letter: "ت", name: "Ta", nameAr: "تَاء", transliteration: "t", exampleWord: "Apple", exampleWordAr: "تُفَّاحَة", forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" } },
      { letter: "ث", name: "Tha", nameAr: "ثَاء", transliteration: "th", exampleWord: "Snake", exampleWordAr: "ثُعْبَان", forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" } },
    ],
  },
  {
    id: "tracing-1",
    title: "Trace the Letters",
    titleAr: "تَتَبَّع الحُرُوف",
    type: "tracing" as const,
    difficulty: "intermediate" as const,
    order: 14,
    locked: false,
    letters: [
      { letter: "أ", name: "Alef", nameAr: "أَلِف", transliteration: "a", exampleWord: "Lion", exampleWordAr: "أَسَد", forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" } },
      { letter: "ب", name: "Ba", nameAr: "بَاء", transliteration: "b", exampleWord: "House", exampleWordAr: "بَيْت", forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" } },
      { letter: "س", name: "Seen", nameAr: "سِين", transliteration: "s", exampleWord: "Fish", exampleWordAr: "سَمَكَة", forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" } },
    ],
  },
  {
    id: "matching-2",
    title: "Match Letters! (Advanced)",
    titleAr: "مُطَابَقَة مُتَقَدِّمَة",
    type: "matching" as const,
    difficulty: "advanced" as const,
    order: 15,
    locked: false,
    letters: [
      { letter: "ر", name: "Ra", nameAr: "رَاء", transliteration: "r", exampleWord: "Head", exampleWordAr: "رَأْس", forms: { isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" } },
      { letter: "س", name: "Seen", nameAr: "سِين", transliteration: "s", exampleWord: "Fish", exampleWordAr: "سَمَكَة", forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" } },
      { letter: "ش", name: "Shin", nameAr: "شِين", transliteration: "sh", exampleWord: "Tree", exampleWordAr: "شَجَرَة", forms: { isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" } },
      { letter: "ص", name: "Sad", nameAr: "صَاد", transliteration: "s*", exampleWord: "Soap", exampleWordAr: "صَابُون", forms: { isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" } },
    ],
  },
  {
    id: "quiz-2",
    title: "Quiz: All Letters",
    titleAr: "اختِبَار: جَمِيع الحُرُوف",
    type: "quiz" as const,
    difficulty: "advanced" as const,
    order: 16,
    locked: false,
    letters: [
      { letter: "ك", name: "Kaf", nameAr: "كَاف", transliteration: "k", exampleWord: "Dog", exampleWordAr: "كَلْب", forms: { isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك" } },
      { letter: "ل", name: "Lam", nameAr: "لَام", transliteration: "l", exampleWord: "Toy", exampleWordAr: "لُعْبَة", forms: { isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل" } },
      { letter: "م", name: "Meem", nameAr: "مِيم", transliteration: "m", exampleWord: "Water", exampleWordAr: "مَاء", forms: { isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" } },
      { letter: "ن", name: "Noon", nameAr: "نُون", transliteration: "n", exampleWord: "Star", exampleWordAr: "نَجْمَة", forms: { isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن" } },
      { letter: "ي", name: "Ya", nameAr: "يَاء", transliteration: "y", exampleWord: "Hand", exampleWordAr: "يَد", forms: { isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي" } },
    ],
  },
];

router.get("/lessons", async (req, res) => {
  try {
    const allProgress = await db.select().from(lessonProgressTable);
    const progressMap = new Map(allProgress.map((p) => [p.lessonId, p]));

    const lessons = ARABIC_LESSONS.map((lesson) => {
      const progress = progressMap.get(lesson.id);
      return {
        ...lesson,
        starsEarned: progress?.starsEarned ?? 0,
        completed: progress?.completed ?? false,
      };
    });

    res.json(lessons);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch lessons");
    res.status(500).json({ error: "Failed to fetch lessons" });
  }
});

router.get("/lessons/:lessonId", async (req, res) => {
  const { lessonId } = req.params;
  const lesson = ARABIC_LESSONS.find((l) => l.id === lessonId);

  if (!lesson) {
    res.status(404).json({ error: "Lesson not found" });
    return;
  }

  try {
    const { eq } = await import("drizzle-orm");
    const [progress] = await db
      .select()
      .from(lessonProgressTable)
      .where(eq(lessonProgressTable.lessonId, lessonId))
      .limit(1);

    res.json({
      ...lesson,
      starsEarned: progress?.starsEarned ?? 0,
      completed: progress?.completed ?? false,
    });
  } catch {
    res.json({ ...lesson, starsEarned: 0, completed: false });
  }
});

export { ARABIC_LESSONS };
export default router;
