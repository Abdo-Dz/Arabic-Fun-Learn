export default function Head({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Neck */}
      <rect x="32" y="60" width="16" height="16" rx="4" fill="#FBBF24" />
      {/* Head shape */}
      <ellipse cx="40" cy="40" rx="26" ry="28" fill="#FBBF24" />
      {/* Hair */}
      <ellipse cx="40" cy="16" rx="26" ry="10" fill="#92400E" />
      <ellipse cx="16" cy="30" rx="5" ry="14" fill="#92400E" />
      <ellipse cx="64" cy="30" rx="5" ry="14" fill="#92400E" />
      {/* Ears */}
      <ellipse cx="14" cy="42" rx="5" ry="7" fill="#FBBF24" />
      <ellipse cx="66" cy="42" rx="5" ry="7" fill="#FBBF24" />
      <ellipse cx="14" cy="42" rx="2.5" ry="4" fill="#FCA5A5" />
      <ellipse cx="66" cy="42" rx="2.5" ry="4" fill="#FCA5A5" />
      {/* Eyes */}
      <ellipse cx="30" cy="38" rx="6" ry="6" fill="white" />
      <ellipse cx="50" cy="38" rx="6" ry="6" fill="white" />
      <circle cx="31" cy="38" r="4" fill="#1E293B" />
      <circle cx="51" cy="38" r="4" fill="#1E293B" />
      <circle cx="32" cy="37" r="1.5" fill="white" />
      <circle cx="52" cy="37" r="1.5" fill="white" />
      {/* Eyebrows */}
      <path d="M25 31 Q30 28 35 31" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M45 31 Q50 28 55 31" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="40" cy="46" rx="4" ry="3" fill="#F59E0B" />
      <circle cx="37.5" cy="47" r="1.5" fill="#D97706" />
      <circle cx="42.5" cy="47" r="1.5" fill="#D97706" />
      {/* Smile */}
      <path d="M32 54 Q40 60 48 54" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
