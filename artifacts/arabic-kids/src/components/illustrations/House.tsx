export default function House({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Roof */}
      <polygon points="10,40 40,10 70,40" fill="#EF4444" />
      <polygon points="15,40 40,14 65,40" fill="#DC2626" />
      {/* Chimney */}
      <rect x="52" y="18" width="8" height="16" fill="#9CA3AF" rx="1" />
      <rect x="50" y="16" width="12" height="4" fill="#6B7280" rx="1" />
      {/* House body */}
      <rect x="16" y="38" width="48" height="34" fill="#FEF3C7" rx="2" />
      <rect x="18" y="40" width="44" height="30" fill="#FDE68A" rx="1" />
      {/* Door */}
      <rect x="33" y="54" width="14" height="18" fill="#92400E" rx="2" />
      <circle cx="44" cy="63" r="1.5" fill="#F59E0B" />
      {/* Windows */}
      <rect x="20" y="46" width="12" height="10" fill="#BAE6FD" rx="2" />
      <line x1="26" y1="46" x2="26" y2="56" stroke="white" strokeWidth="1" />
      <line x1="20" y1="51" x2="32" y2="51" stroke="white" strokeWidth="1" />
      <rect x="48" y="46" width="12" height="10" fill="#BAE6FD" rx="2" />
      <line x1="54" y1="46" x2="54" y2="56" stroke="white" strokeWidth="1" />
      <line x1="48" y1="51" x2="60" y2="51" stroke="white" strokeWidth="1" />
      {/* Ground */}
      <rect x="10" y="70" width="60" height="6" fill="#86EFAC" rx="2" />
    </svg>
  );
}
