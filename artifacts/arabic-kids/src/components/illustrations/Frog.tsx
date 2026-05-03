export default function Frog({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="40" cy="52" rx="24" ry="20" fill="#4ADE80" />
      <ellipse cx="40" cy="54" rx="18" ry="14" fill="#86EFAC" />
      {/* Eyes on top of head */}
      <circle cx="28" cy="30" r="10" fill="#4ADE80" />
      <circle cx="52" cy="30" r="10" fill="#4ADE80" />
      <circle cx="28" cy="30" r="7" fill="white" />
      <circle cx="52" cy="30" r="7" fill="white" />
      <circle cx="28" cy="30" r="5" fill="#1E293B" />
      <circle cx="52" cy="30" r="5" fill="#1E293B" />
      <circle cx="29.5" cy="28.5" r="2" fill="white" />
      <circle cx="53.5" cy="28.5" r="2" fill="white" />
      {/* Mouth/head connector */}
      <rect x="22" y="38" width="36" height="10" rx="4" fill="#4ADE80" />
      {/* Mouth */}
      <path d="M24 44 Q40 50 56 44" stroke="#16A34A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Nostrils */}
      <circle cx="36" cy="40" r="2" fill="#16A34A" />
      <circle cx="44" cy="40" r="2" fill="#16A34A" />
      {/* Front legs */}
      <ellipse cx="18" cy="58" rx="7" ry="10" fill="#4ADE80" transform="rotate(-20 18 58)" />
      <ellipse cx="62" cy="58" rx="7" ry="10" fill="#4ADE80" transform="rotate(20 62 58)" />
      {/* Back legs */}
      <path d="M22 66 Q16 70 12 76" stroke="#4ADE80" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M58 66 Q64 70 68 76" stroke="#4ADE80" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Toe spots */}
      <circle cx="14" cy="74" r="4" fill="#22C55E" />
      <circle cx="66" cy="74" r="4" fill="#22C55E" />
      {/* Belly spots */}
      <circle cx="36" cy="56" r="3" fill="#22C55E" opacity="0.4" />
      <circle cx="44" cy="56" r="3" fill="#22C55E" opacity="0.4" />
      <circle cx="40" cy="62" r="3" fill="#22C55E" opacity="0.4" />
    </svg>
  );
}
