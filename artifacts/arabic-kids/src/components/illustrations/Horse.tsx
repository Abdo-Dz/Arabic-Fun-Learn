export default function Horse({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="44" cy="50" rx="22" ry="16" fill="#A16207" />
      {/* Neck */}
      <path d="M26 42 Q20 30 26 20" stroke="#A16207" strokeWidth="12" fill="none" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="28" cy="16" rx="10" ry="8" fill="#A16207" />
      {/* Snout */}
      <ellipse cx="20" cy="18" rx="6" ry="5" fill="#92400E" />
      {/* Eye */}
      <circle cx="30" cy="13" r="3" fill="#1E293B" />
      <circle cx="31" cy="12" r="1" fill="white" />
      {/* Nostril */}
      <ellipse cx="17" cy="19" rx="2" ry="1.5" fill="#78350F" />
      {/* Ear */}
      <polygon points="32,8 36,2 40,8" fill="#A16207" />
      <polygon points="33,8 36,4 39,8" fill="#FCA5A5" />
      {/* Mane */}
      <path d="M26 10 Q30 4 36 8" stroke="#78350F" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M24 16 Q22 10 26 6" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Legs */}
      <rect x="26" y="62" width="7" height="16" rx="3" fill="#A16207" />
      <rect x="36" y="62" width="7" height="16" rx="3" fill="#92400E" />
      <rect x="48" y="62" width="7" height="16" rx="3" fill="#A16207" />
      <rect x="58" y="62" width="7" height="16" rx="3" fill="#92400E" />
      {/* Tail */}
      <path d="M66 50 Q74 44 72 56 Q70 64 66 60" stroke="#78350F" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
