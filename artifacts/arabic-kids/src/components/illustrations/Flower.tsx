export default function Flower({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stem */}
      <path d="M40 50 Q40 64 40 72" stroke="#16A34A" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Leaves */}
      <ellipse cx="32" cy="60" rx="10" ry="5" fill="#4ADE80" transform="rotate(-30 32 60)" />
      <ellipse cx="48" cy="64" rx="10" ry="5" fill="#22C55E" transform="rotate(30 48 64)" />
      {/* Petals */}
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#F472B6" />
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#EC4899" transform="rotate(45 40 36)" />
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#F472B6" transform="rotate(90 40 36)" />
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#EC4899" transform="rotate(135 40 36)" />
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#F472B6" transform="rotate(180 40 36)" />
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#EC4899" transform="rotate(225 40 36)" />
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#F472B6" transform="rotate(270 40 36)" />
      <ellipse cx="40" cy="22" rx="8" ry="14" fill="#EC4899" transform="rotate(315 40 36)" />
      {/* Center */}
      <circle cx="40" cy="36" r="10" fill="#FCD34D" />
      <circle cx="40" cy="36" r="7" fill="#F59E0B" />
      {/* Center dots */}
      <circle cx="38" cy="34" r="1.5" fill="#92400E" />
      <circle cx="42" cy="34" r="1.5" fill="#92400E" />
      <circle cx="40" cy="38" r="1.5" fill="#92400E" />
      <circle cx="36" cy="37" r="1" fill="#92400E" />
      <circle cx="44" cy="37" r="1" fill="#92400E" />
    </svg>
  );
}
