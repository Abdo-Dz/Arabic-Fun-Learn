export default function Toy({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Toy car body */}
      <rect x="8" y="44" width="56" height="18" rx="6" fill="#EF4444" />
      <rect x="10" y="46" width="52" height="14" rx="5" fill="#F87171" />
      {/* Car roof */}
      <path d="M18 44 L22 28 L50 28 L56 44 Z" fill="#DC2626" />
      <path d="M20 44 L24 30 L48 30 L54 44 Z" fill="#FCA5A5" opacity="0.4" />
      {/* Windows */}
      <rect x="24" y="30" width="12" height="12" rx="2" fill="#BAE6FD" />
      <rect x="38" y="30" width="12" height="12" rx="2" fill="#BAE6FD" />
      <line x1="36" y1="30" x2="36" y2="42" stroke="#7DD3FC" strokeWidth="1" />
      <line x1="50" y1="30" x2="50" y2="42" stroke="#7DD3FC" strokeWidth="1" />
      {/* Wheels */}
      <circle cx="20" cy="62" r="10" fill="#1E293B" />
      <circle cx="20" cy="62" r="6" fill="#374151" />
      <circle cx="20" cy="62" r="3" fill="#9CA3AF" />
      <circle cx="56" cy="62" r="10" fill="#1E293B" />
      <circle cx="56" cy="62" r="6" fill="#374151" />
      <circle cx="56" cy="62" r="3" fill="#9CA3AF" />
      {/* Headlights */}
      <ellipse cx="63" cy="50" rx="3.5" ry="3" fill="#FCD34D" />
      <ellipse cx="9" cy="50" rx="3.5" ry="3" fill="#FCD34D" />
      {/* Stars on car */}
      <circle cx="38" cy="50" r="2" fill="#FCD34D" />
      <circle cx="30" cy="50" r="1.5" fill="#FCD34D" />
      <circle cx="46" cy="50" r="1.5" fill="#FCD34D" />
    </svg>
  );
}
