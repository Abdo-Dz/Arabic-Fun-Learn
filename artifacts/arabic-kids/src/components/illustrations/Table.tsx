export default function Table({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tabletop */}
      <rect x="6" y="24" width="68" height="10" rx="4" fill="#D97706" />
      <rect x="8" y="26" width="64" height="6" rx="3" fill="#F59E0B" />
      {/* Legs */}
      <rect x="12" y="34" width="8" height="34" rx="3" fill="#B45309" />
      <rect x="14" y="36" width="4" height="30" rx="2" fill="#D97706" />
      <rect x="60" y="34" width="8" height="34" rx="3" fill="#B45309" />
      <rect x="62" y="36" width="4" height="30" rx="2" fill="#D97706" />
      {/* Cross beam */}
      <rect x="16" y="52" width="48" height="5" rx="2.5" fill="#92400E" />
      {/* Items on table */}
      {/* Book */}
      <rect x="20" y="15" width="14" height="10" rx="2" fill="#EF4444" />
      <rect x="21" y="16" width="12" height="8" rx="1" fill="#FCA5A5" />
      <line x1="27" y1="16" x2="27" y2="24" stroke="#EF4444" strokeWidth="1" />
      {/* Cup */}
      <path d="M46 22 L44 14 L54 14 L52 22 Z" fill="#60A5FA" />
      <ellipse cx="49" cy="14" rx="5" ry="2" fill="#93C5FD" />
      <rect x="52" y="16" width="5" height="4" rx="2" fill="#60A5FA" />
    </svg>
  );
}
