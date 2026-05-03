export default function Shadow({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Sun */}
      <circle cx="20" cy="18" r="10" fill="#FCD34D" />
      <circle cx="20" cy="18" r="7" fill="#F59E0B" />
      {/* Sun rays */}
      <line x1="20" y1="4" x2="20" y2="8" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="28" x2="20" y2="32" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="18" x2="10" y2="18" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      <line x1="30" y1="18" x2="34" y2="18" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      <line x1="10" y1="8" x2="13" y2="11" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      <line x1="27" y1="25" x2="30" y2="28" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" />
      {/* Person */}
      <circle cx="50" cy="20" r="7" fill="#F59E0B" />
      <rect x="45" y="27" width="10" height="16" rx="4" fill="#3B82F6" />
      <rect x="38" y="28" width="8" height="4" rx="2" fill="#3B82F6" />
      <rect x="54" y="28" width="8" height="4" rx="2" fill="#3B82F6" />
      <rect x="45" y="42" width="4" height="14" rx="2" fill="#1D4ED8" />
      <rect x="51" y="42" width="4" height="14" rx="2" fill="#1D4ED8" />
      {/* Shadow on ground (elongated, darker) */}
      <ellipse cx="60" cy="72" rx="18" ry="4" fill="#94A3B8" opacity="0.5" />
      <path d="M46 43 Q55 58 68 70 Q72 72 78 72 Q72 74 68 72 Q54 66 44 50 Q42 46 44 43 Z" fill="#94A3B8" opacity="0.6" />
      {/* Ground line */}
      <line x1="6" y1="72" x2="74" y2="72" stroke="#D1D5DB" strokeWidth="2" />
    </svg>
  );
}
