export default function Tail({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cat body (partial, showing tail) */}
      <ellipse cx="30" cy="56" rx="20" ry="16" fill="#F59E0B" />
      {/* Cat head */}
      <circle cx="22" cy="36" r="14" fill="#F59E0B" />
      {/* Ears */}
      <polygon points="12,26 8,16 20,22" fill="#F59E0B" />
      <polygon points="13,25 10,18 19,23" fill="#FCA5A5" />
      <polygon points="28,24 32,14 38,22" fill="#F59E0B" />
      <polygon points="29,24 32,17 37,23" fill="#FCA5A5" />
      {/* Eyes */}
      <ellipse cx="17" cy="34" rx="3.5" ry="4" fill="#1E293B" />
      <ellipse cx="27" cy="34" rx="3.5" ry="4" fill="#1E293B" />
      <circle cx="18" cy="33" r="1.5" fill="white" />
      <circle cx="28" cy="33" r="1.5" fill="white" />
      {/* Nose */}
      <polygon points="22,38 20,40 24,40" fill="#FCA5A5" />
      {/* The TAIL - big curly tail */}
      <path d="M48 56 Q64 48 70 36 Q76 24 66 18 Q58 12 54 22 Q50 30 58 34 Q64 36 62 44 Q60 50 52 52" 
        stroke="#D97706" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M48 56 Q64 48 70 36 Q76 24 66 18 Q58 12 54 22 Q50 30 58 34 Q64 36 62 44 Q60 50 52 52" 
        stroke="#F59E0B" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Tail tip */}
      <circle cx="52" cy="52" r="5" fill="#D97706" />
    </svg>
  );
}
