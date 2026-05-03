export default function Star({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main star */}
      <polygon
        points="40,8 47,30 70,30 52,44 58,66 40,52 22,66 28,44 10,30 33,30"
        fill="#FCD34D"
      />
      <polygon
        points="40,10 46.5,30 68,30 51,43 57,64 40,51 23,64 29,43 12,30 33.5,30"
        fill="#F59E0B"
      />
      {/* Inner lighter star */}
      <polygon
        points="40,18 44,30 56,30 47,37 50,50 40,43 30,50 33,37 24,30 36,30"
        fill="#FDE68A"
      />
      {/* Shine dots */}
      <circle cx="40" cy="30" r="3" fill="white" opacity="0.5" />
      {/* Small surrounding stars */}
      <polygon points="66,14 68,20 74,20 69,24 71,30 66,26 61,30 63,24 58,20 64,20" fill="#FCD34D" opacity="0.7" />
      <polygon points="14,50 16,56 22,56 17,60 19,66 14,62 9,66 11,60 6,56 12,56" fill="#FCD34D" opacity="0.7" />
      <circle cx="68" cy="50" r="3" fill="#FDE68A" />
      <circle cx="12" cy="18" r="3" fill="#FDE68A" />
      <circle cx="70" cy="36" r="2" fill="#FCD34D" />
    </svg>
  );
}
