export default function Lion({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Mane */}
      <circle cx="40" cy="40" r="30" fill="#F59E0B" opacity="0.4" />
      <circle cx="40" cy="38" r="22" fill="#FBBF24" />
      {/* Face */}
      <ellipse cx="40" cy="42" rx="16" ry="14" fill="#FCD34D" />
      {/* Ears */}
      <circle cx="26" cy="28" r="6" fill="#FBBF24" />
      <circle cx="54" cy="28" r="6" fill="#FBBF24" />
      <circle cx="26" cy="28" r="3" fill="#FCA5A5" />
      <circle cx="54" cy="28" r="3" fill="#FCA5A5" />
      {/* Eyes */}
      <ellipse cx="33" cy="38" rx="4" ry="4.5" fill="white" />
      <ellipse cx="47" cy="38" rx="4" ry="4.5" fill="white" />
      <circle cx="34" cy="39" r="2.5" fill="#1E293B" />
      <circle cx="48" cy="39" r="2.5" fill="#1E293B" />
      <circle cx="35" cy="38" r="1" fill="white" />
      <circle cx="49" cy="38" r="1" fill="white" />
      {/* Nose */}
      <ellipse cx="40" cy="46" rx="5" ry="3.5" fill="#F97316" />
      <ellipse cx="40" cy="46" rx="3" ry="2" fill="#EA580C" />
      {/* Mouth */}
      <path d="M36 50 Q40 54 44 50" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="20" y1="44" x2="30" y2="46" stroke="#92400E" strokeWidth="1" />
      <line x1="20" y1="48" x2="30" y2="48" stroke="#92400E" strokeWidth="1" />
      <line x1="50" y1="46" x2="60" y2="44" stroke="#92400E" strokeWidth="1" />
      <line x1="50" y1="48" x2="60" y2="48" stroke="#92400E" strokeWidth="1" />
    </svg>
  );
}
