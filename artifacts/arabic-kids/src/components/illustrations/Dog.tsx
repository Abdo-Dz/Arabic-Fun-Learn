export default function Dog({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="40" cy="52" rx="22" ry="18" fill="#D97706" />
      <ellipse cx="40" cy="54" rx="16" ry="12" fill="#FEF3C7" />
      {/* Neck */}
      <rect x="32" y="38" width="16" height="10" rx="5" fill="#D97706" />
      {/* Head */}
      <circle cx="40" cy="30" r="16" fill="#D97706" />
      {/* Floppy ears */}
      <ellipse cx="24" cy="32" rx="7" ry="14" fill="#B45309" transform="rotate(-10 24 32)" />
      <ellipse cx="56" cy="32" rx="7" ry="14" fill="#B45309" transform="rotate(10 56 32)" />
      {/* Face */}
      <ellipse cx="40" cy="34" rx="10" ry="8" fill="#FEF3C7" />
      {/* Eyes */}
      <circle cx="34" cy="26" r="4.5" fill="#1E293B" />
      <circle cx="46" cy="26" r="4.5" fill="#1E293B" />
      <circle cx="35" cy="25" r="1.8" fill="white" />
      <circle cx="47" cy="25" r="1.8" fill="white" />
      {/* Nose */}
      <ellipse cx="40" cy="32" rx="5" ry="3.5" fill="#1E293B" />
      <ellipse cx="40" cy="31" rx="2" ry="1.5" fill="#374151" />
      {/* Mouth */}
      <path d="M36 36 Q40 40 44 36" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Tongue */}
      <ellipse cx="40" cy="40" rx="4" ry="5" fill="#F472B6" />
      <line x1="40" y1="38" x2="40" y2="44" stroke="#EC4899" strokeWidth="1" />
      {/* Legs */}
      <rect x="22" y="64" width="8" height="14" rx="4" fill="#D97706" />
      <rect x="34" y="64" width="8" height="14" rx="4" fill="#B45309" />
      <rect x="46" y="64" width="8" height="14" rx="4" fill="#D97706" />
      <rect x="58" y="64" width="8" height="14" rx="4" fill="#B45309" />
      {/* Tail */}
      <path d="M62 52 Q72 40 68 30" stroke="#D97706" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
