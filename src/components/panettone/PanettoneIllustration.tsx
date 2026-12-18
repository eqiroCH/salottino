// Platzhalter-Illustration, bis echte Fotos vorhanden sind.
export default function PanettoneIllustration({ tint = '#C8892E', band = '#0EB4D5', className }: { tint?: string; band?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <ellipse cx="100" cy="172" rx="70" ry="8" fill="#552E0B" opacity="0.12" />
      {/* Dome */}
      <path d="M42 92 C42 40, 158 40, 158 92 Z" fill={tint} />
      <path d="M58 70 C70 52, 92 46, 104 48" stroke="#fff" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M100 52 l6 14 l-12 0 Z" fill="#552E0B" opacity="0.18" />
      {/* Paper wrap */}
      <path d="M44 88 H156 L150 168 H50 Z" fill="#FAF8F5" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${52 + i * 16} 88 L${55 + i * 14.3} 168`} stroke="#552E0B" strokeOpacity="0.12" strokeWidth="2" />
      ))}
      <rect x="44" y="112" width="112" height="16" fill={band} />
      <rect x="44" y="112" width="112" height="3" fill="#fff" opacity="0.4" />
    </svg>
  );
}
