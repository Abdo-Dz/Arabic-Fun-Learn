export default function Moon({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stars */}
      <polygon points="12,14 13.5,18 17.5,18 14.5,20.5 15.5,24.5 12,22 8.5,24.5 9.5,20.5 6.5,18 10.5,18" fill="#FCD34D" />
      <polygon points="64,8 65,11 68,11 65.5,13 66.5,16 64,14.5 61.5,16 62.5,13 60,11 63,11" fill="#FCD34D" />
      <polygon points="70,36 71,39 74,39 71.5,41 72.5,44 70,42.5 67.5,44 68.5,41 66,39 69,39" fill="#FCD34D" opacity="0.7" />
      <circle cx="58" cy="22" r="2" fill="#FCD34D" opacity="0.8" />
      <circle cx="16" cy="48" r="1.5" fill="#FCD34D" opacity="0.6" />
      {/* Moon crescent */}
      <circle cx="40" cy="42" r="28" fill="#FCD34D" />
      <circle cx="52" cy="36" r="24" fill="#1E293B" />
      {/* Moon glow */}
      <circle cx="40" cy="42" r="28" fill="none" stroke="#FDE68A" strokeWidth="3" opacity="0.4" />
      {/* Moon face */}
      <circle cx="30" cy="46" r="3.5" fill="#F59E0B" />
      <circle cx="30" cy="46" r="2" fill="#D97706" />
      <circle cx="22" cy="38" r="3" fill="#F59E0B" />
      <circle cx="22" cy="38" r="1.8" fill="#D97706" />
      <path d="M20 54 Q28 60 36 54" stroke="#D97706" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
