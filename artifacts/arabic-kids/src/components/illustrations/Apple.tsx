export default function Apple({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Leaf */}
      <ellipse cx="44" cy="16" rx="10" ry="5" fill="#4ADE80" transform="rotate(-20 44 16)" />
      <path d="M40 22 Q46 14 50 10" stroke="#16A34A" strokeWidth="1.5" fill="none" />
      {/* Stem */}
      <path d="M40 22 Q38 14 40 10" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Apple body */}
      <ellipse cx="40" cy="48" rx="24" ry="26" fill="#EF4444" />
      {/* Highlight */}
      <ellipse cx="32" cy="36" rx="6" ry="8" fill="#FCA5A5" opacity="0.5" />
      {/* Indent top */}
      <ellipse cx="40" cy="24" rx="4" ry="3" fill="#DC2626" />
      {/* Shine */}
      <ellipse cx="30" cy="34" rx="4" ry="6" fill="white" opacity="0.3" />
    </svg>
  );
}
