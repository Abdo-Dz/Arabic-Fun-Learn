export default function Cloud({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main cloud */}
      <ellipse cx="40" cy="38" rx="28" ry="18" fill="#E2E8F0" />
      <ellipse cx="40" cy="38" rx="26" ry="16" fill="#F1F5F9" />
      {/* Cloud bumps */}
      <circle cx="22" cy="36" r="12" fill="#F1F5F9" />
      <circle cx="36" cy="28" r="14" fill="#F1F5F9" />
      <circle cx="52" cy="32" r="12" fill="#F1F5F9" />
      <circle cx="62" cy="38" r="10" fill="#E2E8F0" />
      <circle cx="18" cy="40" r="10" fill="#E2E8F0" />
      {/* Redraw top bumps lighter */}
      <circle cx="36" cy="28" r="13" fill="white" />
      <circle cx="48" cy="30" r="12" fill="white" />
      <circle cx="24" cy="34" r="11" fill="white" />
      {/* Base fill */}
      <rect x="14" y="40" width="52" height="14" fill="white" />
      <ellipse cx="40" cy="54" rx="26" ry="6" fill="white" />
      {/* Rain drops */}
      <path d="M26 58 Q28 52 30 58 Q30 62 28 62 Q26 62 26 58Z" fill="#93C5FD" />
      <path d="M38 62 Q40 56 42 62 Q42 66 40 66 Q38 66 38 62Z" fill="#60A5FA" />
      <path d="M50 58 Q52 52 54 58 Q54 62 52 62 Q50 62 50 58Z" fill="#93C5FD" />
      <path d="M32 68 Q34 62 36 68 Q36 72 34 72 Q32 72 32 68Z" fill="#BAE6FD" />
      <path d="M44 64 Q46 58 48 64 Q48 68 46 68 Q44 68 44 64Z" fill="#60A5FA" />
    </svg>
  );
}
