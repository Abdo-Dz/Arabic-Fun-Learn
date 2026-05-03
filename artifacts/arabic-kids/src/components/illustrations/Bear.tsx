export default function Bear({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="40" cy="54" rx="22" ry="20" fill="#92400E" />
      {/* Head */}
      <circle cx="40" cy="30" r="18" fill="#92400E" />
      {/* Ears */}
      <circle cx="24" cy="16" r="8" fill="#92400E" />
      <circle cx="56" cy="16" r="8" fill="#92400E" />
      <circle cx="24" cy="16" r="5" fill="#A16207" />
      <circle cx="56" cy="16" r="5" fill="#A16207" />
      {/* Face */}
      <ellipse cx="40" cy="34" rx="10" ry="8" fill="#D97706" />
      {/* Eyes */}
      <circle cx="34" cy="26" r="4" fill="#1E293B" />
      <circle cx="46" cy="26" r="4" fill="#1E293B" />
      <circle cx="35" cy="25" r="1.5" fill="white" />
      <circle cx="47" cy="25" r="1.5" fill="white" />
      {/* Nose */}
      <ellipse cx="40" cy="32" rx="5" ry="3.5" fill="#1E293B" />
      <ellipse cx="40" cy="31" rx="2" ry="1.5" fill="#374151" />
      {/* Mouth */}
      <path d="M36 36 Q40 40 44 36" stroke="#78350F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Arms */}
      <ellipse cx="18" cy="52" rx="7" ry="14" fill="#92400E" transform="rotate(-15 18 52)" />
      <ellipse cx="62" cy="52" rx="7" ry="14" fill="#92400E" transform="rotate(15 62 52)" />
      {/* Paws */}
      <ellipse cx="15" cy="63" rx="7" ry="5" fill="#78350F" />
      <ellipse cx="65" cy="63" rx="7" ry="5" fill="#78350F" />
    </svg>
  );
}
