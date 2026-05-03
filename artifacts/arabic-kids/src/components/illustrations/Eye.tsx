export default function Eye({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Eye outline / eyelid shape */}
      <path d="M8 40 Q20 14 40 14 Q60 14 72 40 Q60 66 40 66 Q20 66 8 40Z" fill="#FEF3C7" />
      <path d="M8 40 Q20 16 40 16 Q60 16 72 40" stroke="#92400E" strokeWidth="2.5" fill="none" />
      <path d="M8 40 Q20 64 40 64 Q60 64 72 40" stroke="#92400E" strokeWidth="2.5" fill="none" />
      {/* Iris */}
      <circle cx="40" cy="40" r="16" fill="#60A5FA" />
      <circle cx="40" cy="40" r="16" fill="url(#iris)" />
      <defs>
        <radialGradient id="iris" cx="40%" cy="40%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </radialGradient>
      </defs>
      {/* Pupil */}
      <circle cx="40" cy="40" r="9" fill="#1E293B" />
      <circle cx="40" cy="40" r="6" fill="#0F172A" />
      {/* Highlight */}
      <circle cx="36" cy="36" r="3.5" fill="white" />
      <circle cx="44" cy="43" r="1.5" fill="white" opacity="0.6" />
      {/* Eyelashes top */}
      <line x1="24" y1="22" x2="22" y2="16" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
      <line x1="32" y1="17" x2="31" y2="11" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
      <line x1="40" y1="15" x2="40" y2="9" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
      <line x1="48" y1="17" x2="49" y2="11" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
      <line x1="56" y1="22" x2="58" y2="16" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
