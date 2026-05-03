import { BookOpen, Puzzle, Headphones, PenLine, HelpCircle } from "lucide-react";

const TYPE_CONFIG = {
  alphabet: { icon: BookOpen, label: "Learn", color: "bg-teal-100 text-teal-700" },
  matching: { icon: Puzzle, label: "Match", color: "bg-purple-100 text-purple-700" },
  listening: { icon: Headphones, label: "Listen", color: "bg-blue-100 text-blue-700" },
  tracing: { icon: PenLine, label: "Trace", color: "bg-orange-100 text-orange-700" },
  quiz: { icon: HelpCircle, label: "Quiz", color: "bg-rose-100 text-rose-700" },
} as const;

interface LessonTypeIconProps {
  type: keyof typeof TYPE_CONFIG;
  showLabel?: boolean;
}

export function LessonTypeIcon({ type, showLabel = false }: LessonTypeIconProps) {
  const config = TYPE_CONFIG[type] ?? TYPE_CONFIG.alphabet;
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${config.color}`}>
      <Icon size={12} />
      {showLabel && config.label}
    </span>
  );
}
