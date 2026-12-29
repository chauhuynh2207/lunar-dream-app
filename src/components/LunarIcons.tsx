import React from 'react';

interface MoonPhaseIconProps {
  /** Normalized phase index 0..7 */
  phaseIndex: number;
  size?: number;
  glow?: boolean;
  className?: string;
}

/**
 * Luminous minimalist SVG illustration for the 8 lunar phases.
 * Uses obsidian shadow disk with soft champagne gold (#FDE68A / #EAB308) shading and optional radial aura.
 */
export const MoonPhaseIcon: React.FC<MoonPhaseIconProps> = ({
  phaseIndex,
  size = 48,
  glow = false,
  className = '',
}) => {
  const idx = ((phaseIndex % 8) + 8) % 8;
  const uid = React.useId().replace(/:/g, '');
  const auraId = `moon-aura-${uid}`;
  const litId = `moon-lit-${uid}`;
  const darkId = `moon-dark-${uid}`;

  const renderLitPath = () => {
    switch (idx) {
      case 0: // New Moon — delicate faint rim glow
        return null;
      case 1: // Waxing Crescent
        return (
          <path
            d="M 32 10 A 22 22 0 0 1 32 54 A 11.5 22 0 0 0 32 10 Z"
            fill={`url(#${litId})`}
          />
        );
      case 2: // First Quarter
        return <path d="M 32 10 A 22 22 0 0 1 32 54 Z" fill={`url(#${litId})`} />;
      case 3: // Waxing Gibbous
        return (
          <path
            d="M 32 10 A 22 22 0 0 1 32 54 A 11 22 0 0 1 32 10 Z"
            fill={`url(#${litId})`}
          />
        );
      case 4: // Full Moon
        return <circle cx="32" cy="32" r="22" fill={`url(#${litId})`} />;
      case 5: // Waning Gibbous
        return (
          <path
            d="M 32 10 A 22 22 0 0 0 32 54 A 11 22 0 0 0 32 10 Z"
            fill={`url(#${litId})`}
          />
        );
      case 6: // Last Quarter
        return <path d="M 32 10 A 22 22 0 0 0 32 54 Z" fill={`url(#${litId})`} />;
      case 7: // Waning Crescent
        return (
          <path
            d="M 32 10 A 22 22 0 0 0 32 54 A 11.5 22 0 0 1 32 10 Z"
            fill={`url(#${litId})`}
          />
        );
      default:
        return null;
    }
  };

  const auraOpacity = idx === 0 ? 0.14 : idx === 4 ? 0.42 : 0.28;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity={glow ? auraOpacity : auraOpacity * 0.55} />
          <stop offset="55%" stopColor="#EAB308" stopOpacity={glow ? auraOpacity * 0.28 : auraOpacity * 0.12} />
          <stop offset="100%" stopColor="#090D16" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={litId} x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="55%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
        <radialGradient id={darkId} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#1B2234" />
          <stop offset="100%" stopColor="#0B101C" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="32" r="32" fill={`url(#${auraId})`} />

      {glow && (
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke="#FDE68A"
          strokeOpacity="0.12"
          strokeWidth="0.75"
          strokeDasharray="1.5 3.5"
        />
      )}

      <circle
        cx="32"
        cy="32"
        r="22"
        fill={`url(#${darkId})`}
        stroke="#FDE68A"
        strokeOpacity={idx === 0 ? '0.42' : '0.22'}
        strokeWidth="0.9"
      />

      {renderLitPath()}

      {/* Delicate lunar maria texture on fuller phases */}
      {(idx === 3 || idx === 4 || idx === 5) && (
        <g opacity={idx === 4 ? '0.11' : '0.08'} fill="#090D16">
          <circle cx="26" cy="27" r="3.6" />
          <circle cx="39" cy="36" r="2.8" />
          <circle cx="33" cy="20" r="2.1" />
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
 * Serene line-art mood glyphs (1–5) tuned for Dark Luxury surfaces.
 */
export const MoodGlyph: React.FC<MoodGlyphProps> = ({value, active = false, size = 20}) => {
  const stroke = active ? '#090D16' : '#CBD5E1';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9.25"
        stroke={stroke}
        strokeWidth="1.4"
        strokeOpacity={active ? 1 : 0.72}
      />
      <circle cx="8.8" cy="10" r="1.05" fill={stroke} />
      <circle cx="15.2" cy="10" r="1.05" fill={stroke} />
      {value === 1 && (
        <path d="M8.5 16c1-1.6 2.2-2.2 3.5-2.2s2.5.6 3.5 2.2" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      )}
      {value === 2 && (
        <path d="M9 15.6c.9-.7 1.9-1 3-1s2.1.3 3 1" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      )}
      {value === 3 && (
        <line x1="8.7" y1="15" x2="15.3" y2="15" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      )}
      {value === 4 && (
        <path d="M8.8 14.3c.9 1.2 2 1.8 3.2 1.8s2.3-.6 3.2-1.8" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      )}
      {value === 5 && (
        <path d="M8.2 13.7c1 2 2.3 3 3.8 3s2.8-1 3.8-3" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      )}
    </svg>
  );
};
