export default function Map({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Map scroll */}
      <rect x="10" y="14" width="60" height="56" rx="4" fill="#FEF3C7" />
      <rect x="10" y="14" width="60" height="56" rx="4" stroke="#D97706" strokeWidth="2" />
      {/* Rolled edges */}
      <ellipse cx="10" cy="42" rx="4" ry="28" fill="#FDE68A" />
      <ellipse cx="70" cy="42" rx="4" ry="28" fill="#FDE68A" />
      {/* Map content - landmass */}
      <path d="M20 35 Q28 28 36 32 Q44 36 50 30 Q58 24 64 34 Q68 42 60 48 Q52 54 44 50 Q36 46 28 52 Q20 58 18 50 Q16 42 20 35Z" fill="#86EFAC" opacity="0.7" />
      {/* Water */}
      <path d="M20 35 Q16 42 18 50 Q20 58 28 52 Q36 46 44 50 Q52 54 60 48 Q68 42 64 34 Q62 44 56 50 Q50 56 40 54 Q30 52 24 56 Q18 60 16 52 Q14 44 20 35Z" fill="#BAE6FD" opacity="0.5" />
      {/* Location pin */}
      <circle cx="42" cy="36" r="5" fill="#EF4444" />
      <circle cx="42" cy="36" r="2.5" fill="white" />
      <path d="M42 41 L42 48" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
      {/* Compass rose */}
      <circle cx="24" cy="62" r="7" fill="white" stroke="#D97706" strokeWidth="1" />
      <path d="M24 56 L24 68 M18 62 L30 62" stroke="#94A3B8" strokeWidth="1" />
      <polygon points="24,56 22,62 24,60 26,62" fill="#EF4444" />
      <polygon points="24,68 22,62 24,64 26,62" fill="#94A3B8" />
    </svg>
  );
}
