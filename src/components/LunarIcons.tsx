import React from 'react';

interface MoonPhaseIconProps {
  /** Normalized phase index 0..7 */
  phaseIndex: number;
  size?: number;
  className?: string;
}

/**
 * Clean geometric inline SVG illustration for the 8 lunar phases.
 * Uses Midnight Indigo shadow disk and warm Moonlight Gold (#FBBF24) lit region.
 */
export const MoonPhaseIcon: React.FC<MoonPhaseIconProps> = ({
  phaseIndex,
  size = 48,
  className = '',
}) => {
  const idx = ((phaseIndex % 8) + 8) % 8;
  const uid = React.useId().replace(/:/g, '');
  const glowId = `moon-glow-${uid}`;

  // Build crisp SVG lit path inside a circle centered at (24,24) radius 18
  const renderLitPath = () => {
    switch (idx) {
      case 0: // New Moon
        return null;
      case 1: // Waxing Crescent (right sliver)
        return (
          <path
            d="M 24 6 A 18 18 0 0 1 24 42 A 10 18 0 0 0 24 6 Z"
            fill="#FBBF24"
          />
        );
      case 2: // First Quarter (right half)
        return (
          <path
            d="M 24 6 A 18 18 0 0 1 24 42 Z"
            fill="#FBBF24"
          />
        );
      case 3: // Waxing Gibbous (right + partial left)
        return (
          <path
            d="M 24 6 A 18 18 0 0 1 24 42 A 9 18 0 0 1 24 6 Z"
            fill="#FBBF24"
          />
        );
      case 4: // Full Moon
        return <circle cx="24" cy="24" r="18" fill="#FBBF24" />;
      case 5: // Waning Gibbous (left + partial right)
        return (
          <path
            d="M 24 6 A 18 18 0 0 0 24 42 A 9 18 0 0 0 24 6 Z"
            fill="#FBBF24"
          />
        );
      case 6: // Last Quarter (left half)
        return (
          <path
            d="M 24 6 A 18 18 0 0 0 24 42 Z"
            fill="#FBBF24"
          />
        );
      case 7: // Waning Crescent (left sliver)
        return (
          <path
            d="M 24 6 A 18 18 0 0 0 24 42 A 10 18 0 0 1 24 6 Z"
            fill="#FBBF24"
          />
        );
      default:
        return null;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity={idx === 4 ? '0.32' : idx === 0 ? '0.08' : '0.18'} />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="24" fill={`url(#${glowId})`} />
      <circle cx="24" cy="24" r="18" fill="#0B1222" stroke="#FBBF24" strokeOpacity={idx === 0 ? '0.45' : '0.28'} strokeWidth="1" />
      {renderLitPath()}
      {/* Subtle surface sheen on lit faces */}
      {idx === 4 && (
        <g opacity="0.16" fill="#0F172A">
          <circle cx="19" cy="20" r="3" />
          <circle cx="30" cy="27" r="2.2" />
          <circle cx="25" cy="14" r="1.6" />
        </g>
      )}
    </svg>
  );
};

interface MoodGlyphProps {
  value: 1 | 2 | 3 | 4 | 5;
  active?: boolean;
  size?: number;
}

/**
 * Calm line-art facial/moon mood glyphs (1–5) replacing garish emojis.
 */
export const MoodGlyph: React.FC<MoodGlyphProps> = ({value, active = false, size = 22}) => {
  const stroke = active ? '#0F172A' : '#CBD5E1';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" stroke={stroke} strokeWidth="1.5" strokeOpacity={active ? 1 : 0.72} />
      <circle cx="8.8" cy="10" r="1.1" fill={stroke} />
      <circle cx="15.2" cy="10" r="1.1" fill={stroke} />
      {value === 1 && <path d="M8.5 16c1-1.6 2.2-2.2 3.5-2.2s2.5.6 3.5 2.2" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />}
      {value === 2 && <path d="M9 15.6c.9-.7 1.9-1 3-1s2.1.3 3 1" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />}
      {value === 3 && <line x1="8.7" y1="15" x2="15.3" y2="15" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />}
      {value === 4 && <path d="M8.8 14.3c.9 1.2 2 1.8 3.2 1.8s2.3-.6 3.2-1.8" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />}
      {value === 5 && <path d="M8.2 13.7c1 2 2.3 3 3.8 3s2.8-1 3.8-3" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />}
    </svg>
  );
};
