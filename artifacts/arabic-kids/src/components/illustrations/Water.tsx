export default function Water({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Water droplet large */}
      <path d="M40 8 Q52 24 52 38 Q52 52 40 56 Q28 52 28 38 Q28 24 40 8Z" fill="#60A5FA" />
      <path d="M40 8 Q50 22 50 38 Q50 50 40 54 Q32 50 32 38 Q32 24 40 8Z" fill="#93C5FD" />
      {/* Inner highlight */}
      <path d="M36 18 Q34 28 34 36 Q34 40 36 42" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
      <circle cx="38" cy="22" r="3" fill="white" opacity="0.4" />
      {/* Small droplets */}
      <path d="M18 30 Q22 20 26 30 Q26 38 22 38 Q18 38 18 30Z" fill="#BAE6FD" />
      <path d="M54 38 Q58 28 62 38 Q62 46 58 46 Q54 46 54 38Z" fill="#7DD3FC" />
      <path d="M20 54 Q23 46 26 54 Q26 60 23 60 Q20 60 20 54Z" fill="#BAE6FD" />
      <path d="M56 60 Q59 52 62 60 Q62 66 59 66 Q56 66 56 60Z" fill="#7DD3FC" />
      {/* Splash waves */}
      <path d="M12 68 Q22 62 32 68 Q42 74 52 68 Q62 62 72 68" stroke="#60A5FA" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M16 74 Q26 68 36 74 Q46 80 56 74 Q66 68 76 74" stroke="#93C5FD" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}
