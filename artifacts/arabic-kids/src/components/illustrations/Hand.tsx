export default function Hand({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Palm */}
      <ellipse cx="40" cy="54" rx="22" ry="18" fill="#FBBF24" />
      <ellipse cx="40" cy="56" rx="18" ry="14" fill="#FCD34D" />
      {/* Thumb */}
      <ellipse cx="18" cy="50" rx="7" ry="11" fill="#FBBF24" transform="rotate(-30 18 50)" />
      <ellipse cx="18" cy="50" rx="5" ry="9" fill="#FCD34D" transform="rotate(-30 18 50)" />
      {/* Index finger */}
      <rect x="26" y="18" width="10" height="30" rx="5" fill="#FBBF24" />
      <rect x="27" y="19" width="8" height="28" rx="4" fill="#FCD34D" />
      {/* Middle finger */}
      <rect x="36" y="14" width="10" height="34" rx="5" fill="#FBBF24" />
      <rect x="37" y="15" width="8" height="32" rx="4" fill="#FCD34D" />
      {/* Ring finger */}
      <rect x="46" y="16" width="10" height="32" rx="5" fill="#FBBF24" />
      <rect x="47" y="17" width="8" height="30" rx="4" fill="#FCD34D" />
      {/* Pinky */}
      <rect x="56" y="22" width="9" height="26" rx="4.5" fill="#FBBF24" />
      <rect x="57" y="23" width="7" height="24" rx="3.5" fill="#FCD34D" />
      {/* Knuckle lines */}
      <path d="M28 42 Q31 40 34 42" stroke="#D97706" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M38 42 Q41 40 44 42" stroke="#D97706" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M48 42 Q51 40 54 42" stroke="#D97706" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Wrist */}
      <rect x="24" y="66" width="32" height="10" rx="5" fill="#F59E0B" />
    </svg>
  );
}
