import { Star } from "lucide-react";

interface StarRatingProps {
  stars: number;
  max?: number;
  size?: "sm" | "md" | "lg";
}

export function StarRating({ stars, max = 3, size = "md" }: StarRatingProps) {
  const sizeMap = { sm: 16, md: 24, lg: 36 };
  const px = sizeMap[size];

  return (
    <div className="flex gap-1 items-center">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={px}
          className={i < stars ? "fill-yellow-400 text-yellow-400" : "text-gray-300 fill-gray-100"}
        />
      ))}
    </div>
  );
}
