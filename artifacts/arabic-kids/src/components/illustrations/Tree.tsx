export default function Tree({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Trunk */}
      <rect x="34" y="54" width="12" height="22" rx="3" fill="#92400E" />
      <rect x="36" y="58" width="4" height="18" rx="2" fill="#A16207" />
      {/* Roots */}
      <path d="M34 72 Q28 70 24 76" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M46 72 Q52 70 56 76" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Bottom foliage layer */}
      <ellipse cx="40" cy="52" rx="26" ry="14" fill="#16A34A" />
      {/* Middle foliage layer */}
      <ellipse cx="40" cy="40" rx="22" ry="14" fill="#22C55E" />
      {/* Top foliage layer */}
      <ellipse cx="40" cy="28" rx="16" ry="14" fill="#4ADE80" />
      {/* Top tip */}
      <ellipse cx="40" cy="16" rx="10" ry="10" fill="#86EFAC" />
      {/* Fruits */}
      <circle cx="28" cy="46" r="4" fill="#EF4444" />
      <circle cx="52" cy="44" r="4" fill="#EF4444" />
      <circle cx="34" cy="36" r="3.5" fill="#F97316" />
      <circle cx="50" cy="38" r="3.5" fill="#EF4444" />
      <circle cx="40" cy="24" r="3" fill="#F97316" />
      {/* Highlights */}
      <ellipse cx="38" cy="28" rx="4" ry="6" fill="white" opacity="0.15" />
    </svg>
  );
}
