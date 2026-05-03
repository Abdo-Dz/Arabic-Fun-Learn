export default function Fish({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tail fin */}
      <polygon points="12,26 8,40 12,54" fill="#0EA5E9" opacity="0.7" />
      <polygon points="12,26 18,40 12,54" fill="#38BDF8" opacity="0.7" />
      {/* Body */}
      <ellipse cx="46" cy="40" rx="28" ry="18" fill="#38BDF8" />
      <ellipse cx="46" cy="40" rx="24" ry="14" fill="#7DD3FC" />
      {/* Scales */}
      <path d="M30 34 Q36 28 42 34" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
      <path d="M42 34 Q48 28 54 34" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
      <path d="M24 40 Q30 34 36 40" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
      <path d="M36 40 Q42 34 48 40" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
      <path d="M48 40 Q54 34 60 40" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
      <path d="M30 46 Q36 40 42 46" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
      <path d="M42 46 Q48 40 54 46" stroke="#0EA5E9" strokeWidth="1.5" fill="none" />
      {/* Dorsal fin */}
      <path d="M36 26 Q40 16 52 22 Q56 24 54 28" fill="#0EA5E9" />
      {/* Eye */}
      <circle cx="65" cy="36" r="6" fill="white" />
      <circle cx="65" cy="36" r="4" fill="#1E293B" />
      <circle cx="66.5" cy="34.5" r="1.5" fill="white" />
      {/* Mouth */}
      <path d="M72 40 Q74 42 72 44" stroke="#0284C7" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Bubbles */}
      <circle cx="72" cy="28" r="2.5" fill="none" stroke="#BAE6FD" strokeWidth="1.5" />
      <circle cx="76" cy="22" r="1.5" fill="none" stroke="#BAE6FD" strokeWidth="1.5" />
    </svg>
  );
}
