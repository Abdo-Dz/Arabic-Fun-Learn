import { Router } from "express";
import { db } from "@workspace/db";
import { lessonProgressTable } from "@workspace/db";

const router = Router();

const ARABIC_LESSONS = [
  {
    id: "alef-ba-ta",
    title: "Letters: Alef, Ba, Ta",
    titleAr: "الحروف: أ، ب، ت",
    type: "alphabet" as const,
    difficulty: "beginner" as const,
    order: 1,
    locked: false,
    letters: [
      {
        letter: "أ",
        name: "Alef",
        nameAr: "أَلِف",
        transliteration: "a",
        exampleWord: "Lion",
        exampleWordAr: "أَسَد",
        forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" },
      },
      {
        letter: "ب",
        name: "Ba",
        nameAr: "بَاء",
        transliteration: "b",
        exampleWord: "House",
        exampleWordAr: "بَيْت",
        forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
      },
      {
        letter: "ت",
        name: "Ta",
        nameAr: "تَاء",
        transliteration: "t",
        exampleWord: "Apple",
        exampleWordAr: "تُفَّاحَة",
        forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" },
      },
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
      {
        letter: "ث",
        name: "Tha",
        nameAr: "ثَاء",
        transliteration: "th",
        exampleWord: "Snake",
        exampleWordAr: "ثُعْبَان",
        forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" },
      },
      {
        letter: "ج",
        name: "Jeem",
        nameAr: "جِيم",
        transliteration: "j",
        exampleWord: "Camel",
        exampleWordAr: "جَمَل",
        forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" },
      },
      {
        letter: "ح",
        name: "Ha",
        nameAr: "حَاء",
        transliteration: "h",
        exampleWord: "Horse",
        exampleWordAr: "حِصَان",
        forms: { isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح" },
      },
    ],
  },
  {
    id: "matching-1",
    title: "Match Letters!",
    titleAr: "طَابِق الحُرُوف",
    type: "matching" as const,
    difficulty: "beginner" as const,
    order: 3,
    locked: false,
    letters: [
      {
        letter: "أ",
        name: "Alef",
        nameAr: "أَلِف",
        transliteration: "a",
        exampleWord: "Lion",
        exampleWordAr: "أَسَد",
        forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" },
      },
      {
        letter: "ب",
        name: "Ba",
        nameAr: "بَاء",
        transliteration: "b",
        exampleWord: "House",
        exampleWordAr: "بَيْت",
        forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
      },
      {
        letter: "ت",
        name: "Ta",
        nameAr: "تَاء",
        transliteration: "t",
        exampleWord: "Apple",
        exampleWordAr: "تُفَّاحَة",
        forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" },
      },
      {
        letter: "ج",
        name: "Jeem",
        nameAr: "جِيم",
        transliteration: "j",
        exampleWord: "Camel",
        exampleWordAr: "جَمَل",
        forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" },
      },
    ],
  },
  {
    id: "kha-dal-dhal",
    title: "Letters: Kha, Dal, Dhal",
    titleAr: "الحروف: خ، د، ذ",
    type: "alphabet" as const,
    difficulty: "beginner" as const,
    order: 4,
    locked: false,
    letters: [
      {
        letter: "خ",
        name: "Kha",
        nameAr: "خَاء",
        transliteration: "kh",
        exampleWord: "Map",
        exampleWordAr: "خَرِيطَة",
        forms: { isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ" },
      },
      {
        letter: "د",
        name: "Dal",
        nameAr: "دَال",
        transliteration: "d",
        exampleWord: "Bear",
        exampleWordAr: "دُبّ",
        forms: { isolated: "د", initial: "د", medial: "ـد", final: "ـد" },
      },
      {
        letter: "ذ",
        name: "Dhal",
        nameAr: "ذَال",
        transliteration: "dh",
        exampleWord: "Tail",
        exampleWordAr: "ذَيْل",
        forms: { isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ" },
      },
    ],
  },
  {
    id: "quiz-1",
    title: "Quiz: First Letters",
    titleAr: "اختِبَار: الحُرُوف الأولى",
    type: "quiz" as const,
    difficulty: "beginner" as const,
    order: 5,
    locked: false,
    letters: [
      {
        letter: "أ",
        name: "Alef",
        nameAr: "أَلِف",
        transliteration: "a",
        exampleWord: "Lion",
        exampleWordAr: "أَسَد",
        forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" },
      },
      {
        letter: "ب",
        name: "Ba",
        nameAr: "بَاء",
        transliteration: "b",
        exampleWord: "House",
        exampleWordAr: "بَيْت",
        forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
      },
      {
        letter: "ت",
        name: "Ta",
        nameAr: "تَاء",
        transliteration: "t",
        exampleWord: "Apple",
        exampleWordAr: "تُفَّاحَة",
        forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" },
      },
      {
        letter: "ث",
        name: "Tha",
        nameAr: "ثَاء",
        transliteration: "th",
        exampleWord: "Snake",
        exampleWordAr: "ثُعْبَان",
        forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" },
      },
      {
        letter: "ج",
        name: "Jeem",
        nameAr: "جِيم",
        transliteration: "j",
        exampleWord: "Camel",
        exampleWordAr: "جَمَل",
        forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" },
      },
    ],
  },
  {
    id: "listening-1",
    title: "Listen & Find",
    titleAr: "اِسْتَمِع وَاعْثُر",
    type: "listening" as const,
    difficulty: "intermediate" as const,
    order: 6,
    locked: false,
    letters: [
      {
        letter: "أ",
        name: "Alef",
        nameAr: "أَلِف",
        transliteration: "a",
        exampleWord: "Lion",
        exampleWordAr: "أَسَد",
        forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" },
      },
      {
        letter: "ب",
        name: "Ba",
        nameAr: "بَاء",
        transliteration: "b",
        exampleWord: "House",
        exampleWordAr: "بَيْت",
        forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
      },
      {
        letter: "ت",
        name: "Ta",
        nameAr: "تَاء",
        transliteration: "t",
        exampleWord: "Apple",
        exampleWordAr: "تُفَّاحَة",
        forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" },
      },
      {
        letter: "ث",
        name: "Tha",
        nameAr: "ثَاء",
        transliteration: "th",
        exampleWord: "Snake",
        exampleWordAr: "ثُعْبَان",
        forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" },
      },
    ],
  },
  {
    id: "ra-zay-seen",
    title: "Letters: Ra, Zay, Seen",
    titleAr: "الحروف: ر، ز، س",
    type: "alphabet" as const,
    difficulty: "intermediate" as const,
    order: 7,
    locked: false,
    letters: [
      {
        letter: "ر",
        name: "Ra",
        nameAr: "رَاء",
        transliteration: "r",
        exampleWord: "Head",
        exampleWordAr: "رَأْس",
        forms: { isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" },
      },
      {
        letter: "ز",
        name: "Zay",
        nameAr: "زَاي",
        transliteration: "z",
        exampleWord: "Flower",
        exampleWordAr: "زَهْرَة",
        forms: { isolated: "ز", initial: "ز", medial: "ـز", final: "ـز" },
      },
      {
        letter: "س",
        name: "Seen",
        nameAr: "سِين",
        transliteration: "s",
        exampleWord: "Fish",
        exampleWordAr: "سَمَكَة",
        forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" },
      },
    ],
  },
  {
    id: "tracing-1",
    title: "Trace the Letters",
    titleAr: "تَتَبَّع الحُرُوف",
    type: "tracing" as const,
    difficulty: "intermediate" as const,
    order: 8,
    locked: false,
    letters: [
      {
        letter: "أ",
        name: "Alef",
        nameAr: "أَلِف",
        transliteration: "a",
        exampleWord: "Lion",
        exampleWordAr: "أَسَد",
        forms: { isolated: "أ", initial: "أ", medial: "ـأ", final: "ـأ" },
      },
      {
        letter: "ب",
        name: "Ba",
        nameAr: "بَاء",
        transliteration: "b",
        exampleWord: "House",
        exampleWordAr: "بَيْت",
        forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
      },
      {
        letter: "س",
        name: "Seen",
        nameAr: "سِين",
        transliteration: "s",
        exampleWord: "Fish",
        exampleWordAr: "سَمَكَة",
        forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" },
      },
    ],
  },
  {
    id: "shin-sad-dad",
    title: "Letters: Shin, Sad, Dad",
    titleAr: "الحروف: ش، ص، ض",
    type: "alphabet" as const,
    difficulty: "advanced" as const,
    order: 9,
    locked: false,
    letters: [
      {
        letter: "ش",
        name: "Shin",
        nameAr: "شِين",
        transliteration: "sh",
        exampleWord: "Tree",
        exampleWordAr: "شَجَرَة",
        forms: { isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" },
      },
      {
        letter: "ص",
        name: "Sad",
        nameAr: "صَاد",
        transliteration: "s (emphatic)",
        exampleWord: "Soap",
        exampleWordAr: "صَابُون",
        forms: { isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" },
      },
      {
        letter: "ض",
        name: "Dad",
        nameAr: "ضَاد",
        transliteration: "d (emphatic)",
        exampleWord: "Frog",
        exampleWordAr: "ضِفْدَع",
        forms: { isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض" },
      },
    ],
  },
  {
    id: "matching-2",
    title: "Advanced Matching",
    titleAr: "مُطَابَقَة مُتَقَدِّمَة",
    type: "matching" as const,
    difficulty: "advanced" as const,
    order: 10,
    locked: false,
    letters: [
      {
        letter: "ر",
        name: "Ra",
        nameAr: "رَاء",
        transliteration: "r",
        exampleWord: "Head",
        exampleWordAr: "رَأْس",
        forms: { isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" },
      },
      {
        letter: "س",
        name: "Seen",
        nameAr: "سِين",
        transliteration: "s",
        exampleWord: "Fish",
        exampleWordAr: "سَمَكَة",
        forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" },
      },
      {
        letter: "ش",
        name: "Shin",
        nameAr: "شِين",
        transliteration: "sh",
        exampleWord: "Tree",
        exampleWordAr: "شَجَرَة",
        forms: { isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" },
      },
      {
        letter: "ص",
        name: "Sad",
        nameAr: "صَاد",
        transliteration: "s (emphatic)",
        exampleWord: "Soap",
        exampleWordAr: "صَابُون",
        forms: { isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" },
      },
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
