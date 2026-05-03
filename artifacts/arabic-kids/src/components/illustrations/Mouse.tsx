export default function Mouse({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="40" cy="52" rx="22" ry="18" fill="#94A3B8" />
      <ellipse cx="40" cy="54" rx="18" ry="14" fill="#CBD5E1" />
      {/* Head */}
      <circle cx="40" cy="30" r="16" fill="#94A3B8" />
      {/* Ears */}
      <circle cx="26" cy="18" r="9" fill="#94A3B8" />
      <circle cx="54" cy="18" r="9" fill="#94A3B8" />
      <circle cx="26" cy="18" r="6" fill="#FCA5A5" />
      <circle cx="54" cy="18" r="6" fill="#FCA5A5" />
      {/* Eyes */}
      <circle cx="34" cy="28" r="4" fill="#1E293B" />
      <circle cx="46" cy="28" r="4" fill="#1E293B" />
      <circle cx="35" cy="27" r="1.5" fill="white" />
      <circle cx="47" cy="27" r="1.5" fill="white" />
      {/* Nose */}
      <ellipse cx="40" cy="34" rx="3.5" ry="2.5" fill="#F472B6" />
      {/* Mouth */}
      <path d="M37 37 Q40 40 43 37" stroke="#64748B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="20" y1="32" x2="32" y2="34" stroke="#64748B" strokeWidth="1" />
      <line x1="20" y1="36" x2="32" y2="36" stroke="#64748B" strokeWidth="1" />
      <line x1="48" y1="34" x2="60" y2="32" stroke="#64748B" strokeWidth="1" />
      <line x1="48" y1="36" x2="60" y2="36" stroke="#64748B" strokeWidth="1" />
      {/* Tail */}
      <path d="M62 52 Q74 46 72 62 Q70 70 64 66" stroke="#94A3B8" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Feet */}
      <ellipse cx="28" cy="66" rx="8" ry="4" fill="#94A3B8" />
      <ellipse cx="52" cy="66" rx="8" ry="4" fill="#94A3B8" />
    </svg>
  );
}
