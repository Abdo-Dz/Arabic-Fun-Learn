export default function Rose({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stem */}
      <path d="M40 52 Q38 62 40 72" stroke="#16A34A" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Leaves */}
      <ellipse cx="30" cy="62" rx="12" ry="5" fill="#4ADE80" transform="rotate(-30 30 62)" />
      <ellipse cx="50" cy="66" rx="12" ry="5" fill="#22C55E" transform="rotate(30 50 66)" />
      {/* Rose petals - outer */}
      <ellipse cx="40" cy="32" rx="10" ry="14" fill="#F43F5E" />
      <ellipse cx="40" cy="32" rx="10" ry="14" fill="#FB7185" transform="rotate(60 40 40)" />
      <ellipse cx="40" cy="32" rx="10" ry="14" fill="#F43F5E" transform="rotate(120 40 40)" />
      <ellipse cx="40" cy="32" rx="10" ry="14" fill="#FB7185" transform="rotate(180 40 40)" />
      <ellipse cx="40" cy="32" rx="10" ry="14" fill="#F43F5E" transform="rotate(240 40 40)" />
      <ellipse cx="40" cy="32" rx="10" ry="14" fill="#FB7185" transform="rotate(300 40 40)" />
      {/* Inner petals */}
      <ellipse cx="40" cy="34" rx="7" ry="10" fill="#E11D48" />
      <ellipse cx="40" cy="34" rx="7" ry="10" fill="#FB7185" transform="rotate(60 40 40)" />
      <ellipse cx="40" cy="34" rx="7" ry="10" fill="#E11D48" transform="rotate(120 40 40)" />
      {/* Center */}
      <circle cx="40" cy="40" r="7" fill="#BE123C" />
      <circle cx="40" cy="40" r="5" fill="#E11D48" />
      <circle cx="40" cy="40" r="3" fill="#F43F5E" />
      <circle cx="39" cy="39" r="1.5" fill="#FB7185" />
    </svg>
  );
}
