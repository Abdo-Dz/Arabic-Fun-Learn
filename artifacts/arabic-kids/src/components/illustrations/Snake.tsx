export default function Snake({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Snake body - coiled */}
      <path d="M20 65 Q10 50 20 38 Q30 26 50 32 Q70 38 65 55 Q60 68 45 68 Q30 68 28 58 Q26 48 38 46 Q50 44 50 54" 
        stroke="#4ADE80" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M20 65 Q10 50 20 38 Q30 26 50 32 Q70 38 65 55 Q60 68 45 68 Q30 68 28 58 Q26 48 38 46 Q50 44 50 54" 
        stroke="#16A34A" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* Pattern dots */}
      <circle cx="40" cy="30" r="3" fill="#86EFAC" />
      <circle cx="55" cy="42" r="3" fill="#86EFAC" />
      <circle cx="48" cy="56" r="3" fill="#86EFAC" />
      {/* Head */}
      <ellipse cx="50" cy="54" rx="8" ry="6" fill="#4ADE80" />
      <ellipse cx="50" cy="54" rx="6" ry="4" fill="#22C55E" />
      {/* Eyes */}
      <circle cx="47" cy="52" r="2" fill="#1E293B" />
      <circle cx="53" cy="52" r="2" fill="#1E293B" />
      <circle cx="47.8" cy="51.2" r="0.8" fill="white" />
      <circle cx="53.8" cy="51.2" r="0.8" fill="white" />
      {/* Tongue */}
      <path d="M50 57 L50 62 M50 62 L47 65 M50 62 L53 65" stroke="#EF4444" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
