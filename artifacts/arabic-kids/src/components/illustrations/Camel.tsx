export default function Camel({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="42" cy="52" rx="22" ry="16" fill="#D97706" />
      {/* Hump */}
      <ellipse cx="42" cy="36" rx="12" ry="10" fill="#B45309" />
      {/* Neck */}
      <path d="M28 44 Q22 36 24 26" stroke="#D97706" strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="22" cy="22" rx="9" ry="7" fill="#D97706" />
      {/* Snout */}
      <ellipse cx="16" cy="24" rx="5" ry="4" fill="#B45309" />
      {/* Eye */}
      <circle cx="24" cy="20" r="2.5" fill="#1E293B" />
      <circle cx="24.8" cy="19.2" r="1" fill="white" />
      {/* Ear */}
      <ellipse cx="28" cy="16" rx="3" ry="4" fill="#D97706" />
      <ellipse cx="28" cy="16" rx="1.5" ry="2.5" fill="#FCA5A5" />
      {/* Nostrils */}
      <ellipse cx="13" cy="25" rx="1.5" ry="1" fill="#92400E" />
      <ellipse cx="17" cy="26" rx="1.5" ry="1" fill="#92400E" />
      {/* Legs */}
      <rect x="24" y="64" width="6" height="14" rx="3" fill="#D97706" />
      <rect x="34" y="64" width="6" height="14" rx="3" fill="#B45309" />
      <rect x="46" y="64" width="6" height="14" rx="3" fill="#D97706" />
      <rect x="56" y="64" width="6" height="14" rx="3" fill="#B45309" />
      {/* Tail */}
      <path d="M64 52 Q72 50 70 58" stroke="#B45309" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="70" cy="60" r="3" fill="#92400E" />
    </svg>
  );
}
