export default function Soap({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Soap bar */}
      <rect x="16" y="38" width="48" height="28" rx="10" fill="#C4B5FD" />
      <rect x="18" y="40" width="44" height="24" rx="8" fill="#DDD6FE" />
      {/* Soap brand lines */}
      <rect x="26" y="48" width="28" height="3" rx="1.5" fill="#A78BFA" />
      <rect x="30" y="54" width="20" height="2.5" rx="1.25" fill="#A78BFA" />
      {/* Shine */}
      <ellipse cx="30" cy="44" rx="8" ry="4" fill="white" opacity="0.4" />
      {/* Bubbles */}
      <circle cx="30" cy="32" r="7" fill="none" stroke="#C4B5FD" strokeWidth="2" />
      <circle cx="30" cy="32" r="4" fill="white" opacity="0.3" />
      <circle cx="29" cy="31" r="1.5" fill="white" opacity="0.5" />
      <circle cx="44" cy="26" r="9" fill="none" stroke="#A78BFA" strokeWidth="2" />
      <circle cx="44" cy="26" r="5.5" fill="white" opacity="0.2" />
      <circle cx="43" cy="25" r="2" fill="white" opacity="0.5" />
      <circle cx="58" cy="30" r="6" fill="none" stroke="#C4B5FD" strokeWidth="2" />
      <circle cx="58" cy="30" r="3.5" fill="white" opacity="0.2" />
      <circle cx="20" cy="24" r="4" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
      <circle cx="62" cy="20" r="3" fill="none" stroke="#C4B5FD" strokeWidth="1.5" />
      {/* Water drops */}
      <path d="M54 16 Q56 10 58 16 Q58 20 56 20 Q54 20 54 16Z" fill="#BAE6FD" />
      <path d="M22 18 Q24 12 26 18 Q26 22 24 22 Q22 22 22 18Z" fill="#BAE6FD" />
    </svg>
  );
}
