export default function Gift({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Box bottom */}
      <rect x="10" y="38" width="60" height="34" rx="4" fill="#8B5CF6" />
      <rect x="12" y="40" width="56" height="30" rx="3" fill="#A78BFA" />
      {/* Lid */}
      <rect x="8" y="28" width="64" height="14" rx="4" fill="#7C3AED" />
      <rect x="10" y="30" width="60" height="10" rx="3" fill="#8B5CF6" />
      {/* Ribbon vertical */}
      <rect x="36" y="28" width="8" height="44" fill="#F59E0B" rx="2" />
      {/* Ribbon horizontal on lid */}
      <rect x="8" y="32" width="64" height="6" fill="#F59E0B" rx="2" />
      {/* Bow left loop */}
      <ellipse cx="30" cy="24" rx="14" ry="9" fill="#FCD34D" transform="rotate(-20 30 24)" />
      <ellipse cx="30" cy="24" rx="10" ry="6" fill="#F59E0B" transform="rotate(-20 30 24)" />
      {/* Bow right loop */}
      <ellipse cx="50" cy="24" rx="14" ry="9" fill="#FCD34D" transform="rotate(20 50 24)" />
      <ellipse cx="50" cy="24" rx="10" ry="6" fill="#F59E0B" transform="rotate(20 50 24)" />
      {/* Bow center */}
      <circle cx="40" cy="28" r="6" fill="#FBBF24" />
      <circle cx="40" cy="28" r="3.5" fill="#F59E0B" />
      {/* Polka dots on box */}
      <circle cx="24" cy="52" r="3" fill="#C4B5FD" />
      <circle cx="56" cy="52" r="3" fill="#C4B5FD" />
      <circle cx="24" cy="64" r="3" fill="#C4B5FD" />
      <circle cx="56" cy="64" r="3" fill="#C4B5FD" />
    </svg>
  );
}
