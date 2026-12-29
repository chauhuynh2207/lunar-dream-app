import React from 'react';

/**
 * 100% Offline Illustrated SVG Background:
 * "Deep Milky Way Sanctuary" — rich violet, sapphire, and amber-gold galactic band,
 * multi-sized starfield with sparkling hero stars, and tranquil mountain silhouettes.
 */
export const MilkyWaySanctuarySvg: React.FC<{className?: string}> = ({className = ''}) => {
  const uid = React.useId().replace(/:/g, '');
  const skyId = `mw-sky-${uid}`;
  const nebVioletId = `mw-violet-${uid}`;
  const nebBlueId = `mw-blue-${uid}`;
  const nebAmberId = `mw-amber-${uid}`;
  const horizonGlowId = `mw-hglow-${uid}`;
  const blurLgId = `mw-blur-lg-${uid}`;
  const blurSmId = `mw-blur-sm-${uid}`;

  // Deterministic bright & dust stars across the sky
  const dustStars: Array<[number, number, number, string, number]> = [
    [28, 42, 1.0, '#F8FAFC', 0.72],
    [64, 96, 1.2, '#FDE68A', 0.8],
    [112, 34, 0.9, '#E0E7FF', 0.65],
    [148, 128, 1.1, '#F8FAFC', 0.75],
    [192, 68, 1.3, '#DDD6FE', 0.82],
    [238, 114, 0.9, '#FDE68A', 0.7],
    [286, 48, 1.2, '#F8FAFC', 0.78],
    [334, 88, 1.0, '#BAE6FD', 0.72],
    [372, 146, 1.3, '#FDE68A', 0.84],
    [48, 196, 1.1, '#E0E7FF', 0.7],
    [98, 224, 1.4, '#F8FAFC', 0.88],
    [164, 248, 1.0, '#FDE68A', 0.74],
    [214, 186, 1.2, '#DDD6FE', 0.82],
    [262, 232, 0.9, '#F8FAFC', 0.68],
    [318, 206, 1.3, '#FEF3C7', 0.85],
    [364, 268, 1.0, '#BAE6FD', 0.76],
    [42, 326, 1.2, '#F8FAFC', 0.74],
    [88, 368, 0.9, '#DDD6FE', 0.62],
    [136, 312, 1.1, '#FDE68A', 0.78],
    [188, 354, 1.0, '#F8FAFC', 0.7],
    [244, 336, 1.4, '#FEF3C7', 0.86],
    [294, 378, 1.0, '#BAE6FD', 0.68],
    [348, 344, 1.1, '#F8FAFC', 0.72],
    [72, 448, 1.2, '#E0E7FF', 0.7],
    [154, 424, 1.0, '#FDE68A', 0.68],
    [228, 466, 1.2, '#F8FAFC', 0.76],
    [306, 442, 0.9, '#DDD6FE', 0.66],
    [362, 496, 1.1, '#FDE68A', 0.74],
    [36, 536, 1.0, '#BAE6FD', 0.65],
    [118, 564, 1.1, '#F8FAFC', 0.7],
    [206, 532, 1.3, '#FEF3C7', 0.78],
    [284, 578, 1.0, '#DDD6FE', 0.64],
    [344, 612, 1.2, '#F8FAFC', 0.72],
    [62, 646, 0.9, '#FDE68A', 0.6],
    [176, 658, 1.0, '#E0E7FF', 0.65],
    [268, 668, 1.1, '#F8FAFC', 0.66],
    // Milky way diagonal dense core dust
    [322, 128, 0.8, '#FEF3C7', 0.9],
    [298, 168, 1.0, '#FFFFFF', 0.92],
    [274, 212, 0.85, '#FDE68A', 0.88],
    [248, 256, 1.0, '#FFFFFF', 0.9],
    [222, 294, 0.9, '#DDD6FE', 0.85],
    [194, 342, 1.0, '#FEF3C7', 0.92],
    [168, 386, 0.8, '#FFFFFF', 0.88],
    [142, 434, 1.0, '#FDE68A', 0.86],
    [112, 482, 0.85, '#BAE6FD', 0.82],
    [88, 524, 0.9, '#FFFFFF', 0.8],
    [342, 96, 1.1, '#FFFFFF', 0.92],
    [256, 194, 0.75, '#FEF3C7', 0.85],
    [202, 272, 0.75, '#FFFFFF', 0.9],
    [152, 362, 0.8, '#E0E7FF', 0.84],
    [104, 456, 0.75, '#FDE68A', 0.82],
    [232, 224, 0.85, '#FFFFFF', 0.88],
    [178, 318, 0.85, '#FEF3C7', 0.86],
    [126, 408, 0.8, '#DDD6FE', 0.84],
  ];

  // Larger 4-point sparkle stars
  const heroStars: Array<[number, number, number, string]> = [
    [312, 146, 8, '#FEF3C7'],
    [124, 178, 7, '#E0F2FE'],
    [236, 266, 9, '#FFFBEB'],
    [72, 304, 6.5, '#DDD6FE'],
    [168, 412, 7.5, '#FEF3C7'],
    [346, 392, 6.5, '#E0F2FE'],
    [292, 514, 6, '#FDE68A'],
    [68, 82, 6, '#FFFFFF'],
  ];

  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      viewBox="0 0 400 860"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={skyId} x1="0%" y1="0%" x2="25%" y2="100%">
          <stop offset="0%" stopColor="#050714" />
          <stop offset="32%" stopColor="#0D1433" />
          <stop offset="68%" stopColor="#1A1D47" />
          <stop offset="100%" stopColor="#26204E" />
        </linearGradient>

        <radialGradient id={nebVioletId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#6D28D9" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={nebBlueId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.48" />
          <stop offset="46%" stopColor="#2563EB" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={nebAmberId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.52" />
          <stop offset="38%" stopColor="#F59E0B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={horizonGlowId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
          <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.28" />
          <stop offset="82%" stopColor="#F59E0B" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.45" />
        </linearGradient>

        <filter id={blurLgId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id={blurSmId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Deep Cosmos Base */}
      <rect width="400" height="860" fill={`url(#${skyId})`} />

      {/* Sweeping Diagonal Milky Way Nebula Band */}
      <g filter={`url(#${blurLgId})`}>
        <ellipse cx="322" cy="120" rx="135" ry="205" transform="rotate(32 322 120)" fill={`url(#${nebVioletId})`} />
        <ellipse cx="222" cy="295" rx="125" ry="240" transform="rotate(32 222 295)" fill={`url(#${nebBlueId})`} />
        <ellipse cx="136" cy="462" rx="140" ry="210" transform="rotate(32 136 462)" fill={`url(#${nebVioletId})`} />
        {/* Warm amber-gold galactic core pockets */}
        <ellipse cx="272" cy="212" rx="88" ry="118" transform="rotate(30 272 212)" fill={`url(#${nebAmberId})`} />
        <ellipse cx="176" cy="396" rx="76" ry="102" transform="rotate(34 176 396)" fill={`url(#${nebAmberId})`} />
        <ellipse cx="78" cy="112" rx="110" ry="85" fill={`url(#${nebBlueId})`} opacity="0.65" />
        <ellipse cx="348" cy="520" rx="118" ry="95" fill={`url(#${nebVioletId})`} opacity="0.55" />
      </g>

      {/* Luminous Galactic Dust Streak */}
      <path
        d="M 380 -20 C 315 110, 245 225, 185 335 C 125 445, 78 555, 18 690"
        stroke="#FEF3C7"
        strokeWidth="36"
        strokeLinecap="round"
        opacity="0.11"
        filter={`url(#${blurLgId})`}
        fill="none"
      />

      {/* Starfield */}
      <g>
        {dustStars.map(([cx, cy, r, fill, opacity], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} opacity={opacity} />
        ))}
      </g>

      {/* Bright Sparkling 4-Point Hero Stars */}
      <g>
        {heroStars.map(([cx, cy, s, color], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={s * 0.55} fill={color} opacity="0.32" filter={`url(#${blurSmId})`} />
            <path
              d={`M ${cx} ${cy - s} Q ${cx + s * 0.14} ${cy - s * 0.14} ${cx + s} ${cy} Q ${cx + s * 0.14} ${cy + s * 0.14} ${cx} ${cy + s} Q ${cx - s * 0.14} ${cy + s * 0.14} ${cx - s} ${cy} Q ${cx - s * 0.14} ${cy - s * 0.14} ${cx} ${cy - s} Z`}
              fill={color}
              opacity="0.95"
            />
          </g>
        ))}
      </g>

      {/* Distant Horizon Mist Glow */}
      <rect x="0" y="560" width="400" height="220" fill={`url(#${horizonGlowId})`} />

      {/* Quiet Layered Mountain Silhouettes */}
      <path
        d="M 0 704 Q 44 654 96 680 T 192 664 Q 254 624 316 668 T 400 656 L 400 860 L 0 860 Z"
        fill="#191B3D"
        opacity="0.88"
      />
      <path
        d="M 0 742 Q 66 692 136 728 T 274 708 Q 338 678 400 724 L 400 860 L 0 860 Z"
        fill="#10132B"
        opacity="0.95"
      />
      {/* Foremost Dark Rolling Ridge with soft rim highlight */}
      <path
        d="M 0 784 Q 88 738 176 774 T 356 756 Q 382 752 400 768"
        stroke="#A78BFA"
        strokeOpacity="0.22"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M 0 784 Q 88 738 176 774 T 356 756 Q 382 752 400 768 L 400 860 L 0 860 Z"
        fill="#060814"
      />
    </svg>
  );
};

/**
 * 100% Offline Illustrated SVG Background:
 * "East Asian Moonlit Lake & Celestial Orbits" — tranquil reflective lake with shimmering
 * moonpath ripples, layered ink-wash mountains, drooping bamboo silhouette at upper corner,
 * luminous full moon, and crisp antique-brass concentric astronomical orbital rings.
 */
export const EastAsianMoonLakeSvg: React.FC<{className?: string}> = ({className = ''}) => {
  const uid = React.useId().replace(/:/g, '');
  const skyId = `ea-sky-${uid}`;
  const waterId = `ea-water-${uid}`;
  const moonGlowId = `ea-mglow-${uid}`;
  const mistId = `ea-mist-${uid}`;
  const reflectId = `ea-refl-${uid}`;
  const blurId = `ea-blur-${uid}`;

  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      viewBox="0 0 400 860"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={skyId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#051319" />
          <stop offset="38%" stopColor="#0C2A32" />
          <stop offset="66%" stopColor="#143D44" />
          <stop offset="100%" stopColor="#0A2227" />
        </linearGradient>

        <linearGradient id={waterId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#12363C" />
          <stop offset="45%" stopColor="#0A2126" />
          <stop offset="100%" stopColor="#040D11" />
        </linearGradient>

        <radialGradient id={moonGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.88" />
          <stop offset="28%" stopColor="#FDE68A" stopOpacity="0.38" />
          <stop offset="64%" stopColor="#2DD4BF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#051319" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={mistId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#99F6E4" stopOpacity="0" />
          <stop offset="50%" stopColor="#CCFBF1" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#99F6E4" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={reflectId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
        </linearGradient>

        <filter id={blurId} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* Deep Jade-Teal Night Sky */}
      <rect width="400" height="860" fill={`url(#${skyId})`} />

      {/* Subtle Crisp Sky Stars */}
      <g fill="#FEF3C7">
        <circle cx="48" cy="76" r="1.2" opacity="0.8" />
        <circle cx="96" cy="48" r="0.9" opacity="0.62" />
        <circle cx="152" cy="92" r="1.1" opacity="0.7" />
        <circle cx="62" cy="178" r="0.95" opacity="0.58" />
        <circle cx="118" cy="144" r="1.3" opacity="0.76" />
        <circle cx="212" cy="64" r="1.0" opacity="0.68" />
        <circle cx="288" cy="72" r="0.9" opacity="0.55" />
        <circle cx="348" cy="112" r="1.2" opacity="0.72" />
        <circle cx="38" cy="268" r="1.0" opacity="0.5" />
        <circle cx="182" cy="196" r="0.9" opacity="0.48" />
        <circle cx="364" cy="242" r="1.0" opacity="0.55" />
      </g>

      {/* Clearly Visible Antique-Brass Celestial Orbital Rings & 24 Solar Term Astrolabe */}
      <g opacity="0.3" transform="translate(200 315)">
        <circle r="186" stroke="#FDE68A" strokeWidth="1" strokeDasharray="3 6" fill="none" />
        <circle r="158" stroke="#EAB308" strokeWidth="1.15" fill="none" />
        <circle r="126" stroke="#FDE68A" strokeWidth="0.8" strokeDasharray="7 5" fill="none" />
        <circle r="92" stroke="#EAB308" strokeWidth="0.9" fill="none" />
        <ellipse rx="178" ry="68" stroke="#FDE68A" strokeWidth="0.85" transform="rotate(-22)" fill="none" />
        <ellipse rx="154" ry="54" stroke="#EAB308" strokeWidth="0.7" transform="rotate(28)" fill="none" />
        {Array.from({length: 24}).map((_, i) => {
          const rad = (i * 15 * Math.PI) / 180;
          const inner = i % 6 === 0 ? 140 : 150;
          const outer = i % 6 === 0 ? 170 : 164;
          return (
            <line
              key={i}
              x1={Math.cos(rad) * inner}
              y1={Math.sin(rad) * inner}
              x2={Math.cos(rad) * outer}
              y2={Math.sin(rad) * outer}
              stroke="#FDE68A"
              strokeWidth={i % 6 === 0 ? 1.5 : 0.8}
            />
          );
        })}
        {/* 4 cardinal equinox/solstice markers */}
        <polygon points="0,-189 4,-185 0,-181 -4,-185" fill="#FEF3C7" />
        <polygon points="0,181 4,185 0,189 -4,185" fill="#FEF3C7" />
        <polygon points="-189,0 -185,-4 -181,0 -185,4" fill="#FEF3C7" />
        <polygon points="181,0 185,-4 189,0 185,4" fill="#FEF3C7" />
      </g>

      {/* Luminous East Asian Full Moon + Soft Aura */}
      <circle cx="294" cy="176" r="108" fill={`url(#${moonGlowId})`} />
      <circle cx="294" cy="176" r="34" fill="#FFFBEB" opacity="0.92" />
      <circle cx="286" cy="170" r="6" fill="#E2E8F0" opacity="0.22" />
      <circle cx="303" cy="184" r="5" fill="#CBD5E1" opacity="0.2" />

      {/* Layered Ink-Wash Distant Mountains */}
      <path
        d="M 0 534 Q 58 468 122 504 T 248 486 Q 318 446 400 508 L 400 620 L 0 620 Z"
        fill="#133A42"
        opacity="0.72"
      />
      {/* Drifting Valley Mist Ribbon */}
      <ellipse cx="180" cy="544" rx="230" ry="38" fill={`url(#${mistId})`} filter={`url(#${blurId})`} />
      <path
        d="M 0 568 Q 74 510 156 548 T 308 526 Q 360 510 400 546 L 400 630 L 0 630 Z"
        fill="#0D2C33"
        opacity="0.88"
      />
      <path
        d="M 0 598 Q 92 548 188 584 T 400 572 L 400 636 L 0 636 Z"
        fill="#071E24"
      />

      {/* Tranquil Reflective Lake */}
      <rect x="0" y="616" width="400" height="244" fill={`url(#${waterId})`} />
      <line x1="0" y1="616" x2="400" y2="616" stroke="#99F6E4" strokeOpacity="0.22" strokeWidth="1" />

      {/* Shimmering Golden Moon Reflection Ripples on Water */}
      <g>
        <ellipse cx="294" cy="642" rx="44" ry="8" fill={`url(#${reflectId})`} filter={`url(#${blurId})`} />
        <rect x="260" y="632" width="68" height="2.4" rx="1.2" fill="#FEF3C7" opacity="0.68" />
        <rect x="270" y="644" width="48" height="2" rx="1" fill="#FDE68A" opacity="0.55" />
        <rect x="254" y="658" width="80" height="2.2" rx="1.1" fill="#FEF3C7" opacity="0.45" />
        <rect x="266" y="674" width="56" height="1.8" rx="0.9" fill="#FDE68A" opacity="0.38" />
        <rect x="248" y="692" width="90" height="1.8" rx="0.9" fill="#FDE68A" opacity="0.3" />
        <rect x="264" y="712" width="62" height="1.5" rx="0.75" fill="#FEF3C7" opacity="0.24" />
        <rect x="258" y="736" width="72" height="1.5" rx="0.75" fill="#99F6E4" opacity="0.18" />
        <rect x="274" y="762" width="44" height="1.2" rx="0.6" fill="#FDE68A" opacity="0.15" />
      </g>

      {/* Delicate Lake Horizon Ripples */}
      <g stroke="#5EEAD4" strokeOpacity="0.14" strokeWidth="0.9" strokeLinecap="round">
        <line x1="22" y1="648" x2="112" y2="648" />
        <line x1="68" y1="676" x2="168" y2="676" />
        <line x1="16" y1="716" x2="96" y2="716" />
        <line x1="94" y1="748" x2="188" y2="748" />
      </g>

      {/* Graceful Bamboo Stalks & Drooping Leaves at Upper Corners */}
      <g fill="#040E12" opacity="0.92">
        {/* Drooping upper-left bamboo stem & leaves */}
        <path d="M -8 -10 Q 24 68 58 134 T 112 222" stroke="#040E12" strokeWidth="4.2" fill="none" strokeLinecap="round" />
        <path d="M 38 96 Q 82 108 122 142" stroke="#040E12" strokeWidth="2.1" fill="none" strokeLinecap="round" />
        <path d="M 28 76 Q 68 60 104 66 Q 74 82 28 76 Z" />
        <path d="M 52 118 Q 92 98 134 106 Q 94 128 52 118 Z" />
        <path d="M 78 158 Q 112 152 146 178 Q 108 178 78 158 Z" />
        <path d="M 102 198 Q 134 198 164 232 Q 126 220 102 198 Z" />
        <path d="M 16 122 Q -2 156 12 192 Q 30 156 16 122 Z" />
        <path d="M 46 138 Q 22 178 28 214 Q 54 176 46 138 Z" />

        {/* Subtle tall bamboo framing right edge */}
        <path d="M 384 -12 Q 372 132 362 288" stroke="#040E12" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 374 96 Q 332 102 302 128" stroke="#040E12" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M 358 98 Q 326 84 294 94 Q 326 108 358 98 Z" />
        <path d="M 342 110 Q 306 112 282 136 Q 318 130 342 110 Z" />
        <path d="M 366 196 Q 336 212 318 242 Q 350 226 366 196 Z" />
      </g>

      {/* Subtle foreground shoreline grass/rocks at bottom edge */}
      <path d="M 0 822 Q 48 796 102 826 T 206 838 L 206 860 L 0 860 Z" fill="#03090C" />
      <path d="M 294 860 Q 338 812 400 806 L 400 860 Z" fill="#03090C" />
    </svg>
  );
};

/**
 * 100% Offline Illustrated SVG Background:
 * "Mystic Midnight Forest & Subconscious Sanctuary" — indigo-to-violet night sky,
 * soft rolling hills, ancient forest tree silhouettes, distant canopy mist, pinpoint stars,
 * and glowing warm-gold floating fireflies (#FDE68A).
 */
export const MysticForestSvg: React.FC<{className?: string}> = ({className = ''}) => {
  const uid = React.useId().replace(/:/g, '');
  const skyId = `mf-sky-${uid}`;
  const mistId = `mf-mist-${uid}`;
  const glowId = `mf-glow-${uid}`;
  const fireflyGlowId = `mf-ff-${uid}`;
  const blurLgId = `mf-blurlg-${uid}`;
  const blurSmId = `mf-blursm-${uid}`;

  const stars: Array<[number, number, number, string, number]> = [
    [32, 48, 1.1, '#F8FAFC', 0.78],
    [84, 34, 0.85, '#DDD6FE', 0.65],
    [138, 76, 1.2, '#FEF3C7', 0.82],
    [196, 44, 0.9, '#F8FAFC', 0.68],
    [254, 62, 1.1, '#E0E7FF', 0.76],
    [312, 38, 1.3, '#FDE68A', 0.85],
    [366, 78, 0.95, '#F8FAFC', 0.7],
    [54, 134, 1.0, '#E0E7FF', 0.66],
    [116, 152, 0.9, '#F8FAFC', 0.62],
    [176, 122, 1.25, '#FEF3C7', 0.8],
    [228, 148, 0.85, '#DDD6FE', 0.64],
    [292, 118, 1.0, '#F8FAFC', 0.72],
    [348, 162, 1.1, '#FDE68A', 0.74],
    [42, 214, 0.9, '#F8FAFC', 0.58],
    [154, 206, 1.0, '#E0E7FF', 0.6],
    [264, 218, 0.95, '#FEF3C7', 0.64],
    [372, 232, 0.9, '#DDD6FE', 0.56],
    [94, 268, 0.85, '#F8FAFC', 0.5],
    [322, 274, 0.9, '#F8FAFC', 0.54],
  ];

  // Glowing warm champagne fireflies drifting across forest clearing & upper branches
  const fireflies: Array<[number, number, number, number]> = [
    [68, 668, 2.3, 0.92],
    [118, 612, 1.8, 0.82],
    [164, 688, 2.6, 0.95],
    [214, 594, 2.1, 0.88],
    [252, 656, 2.4, 0.9],
    [308, 608, 1.9, 0.84],
    [342, 678, 2.2, 0.88],
    [92, 514, 1.9, 0.78],
    [146, 468, 1.6, 0.72],
    [198, 526, 2.2, 0.86],
    [276, 488, 1.8, 0.8],
    [332, 438, 1.6, 0.7],
    [54, 412, 1.5, 0.68],
    [224, 384, 1.6, 0.66],
    [114, 344, 1.4, 0.62],
    [296, 336, 1.5, 0.64],
    [182, 742, 2.0, 0.85],
    [282, 756, 1.8, 0.78],
    [48, 748, 1.6, 0.74],
  ];

  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      viewBox="0 0 400 860"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={skyId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#090D1A" />
          <stop offset="48%" stopColor="#141830" />
          <stop offset="78%" stopColor="#1D2142" />
          <stop offset="100%" stopColor="#0E1226" />
        </linearGradient>

        <radialGradient id={glowId} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.2" />
          <stop offset="42%" stopColor="#6366F1" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#090D1A" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={mistId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0" />
          <stop offset="48%" stopColor="#818CF8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#141830" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={fireflyGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#FDE68A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </radialGradient>

        <filter id={blurLgId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id={blurSmId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>

      {/* Indigo-to-Midnight-Violet Sky */}
      <rect width="400" height="860" fill={`url(#${skyId})`} />

      {/* Warm Atmospheric Clearing Glow behind the Forest */}
      <ellipse cx="200" cy="540" rx="220" ry="210" fill={`url(#${glowId})`} />

      {/* Subtle Upper Canopy Nebula Puff */}
      <g filter={`url(#${blurLgId})`}>
        <ellipse cx="96" cy="180" rx="120" ry="90" fill="#4F46E5" opacity="0.2" />
        <ellipse cx="316" cy="240" rx="115" ry="95" fill="#7C3AED" opacity="0.18" />
      </g>

      {/* Delicate Sky Stars */}
      <g>
        {stars.map(([cx, cy, r, fill, opacity], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} opacity={opacity} />
        ))}
      </g>

      {/* Soft Distant Rolling Hills & Mist Layers */}
      <path
        d="M 0 584 Q 76 522 162 562 T 326 534 Q 368 524 400 554 L 400 860 L 0 860 Z"
        fill="#1E2247"
        opacity="0.72"
      />
      <ellipse cx="200" cy="596" rx="240" ry="52" fill={`url(#${mistId})`} filter={`url(#${blurLgId})`} />

      {/* Mid-distance Pine Ridge Silhouettes */}
      <g fill="#121633" opacity="0.9">
        <path d="M 0 648 Q 88 594 188 632 T 400 606 L 400 860 L 0 860 Z" />
        {/* Stylized layered distant evergreens */}
        <polygon points="48,548 64,616 32,616" />
        <polygon points="48,522 60,578 36,578" />
        <polygon points="88,568 102,626 74,626" />
        <polygon points="132,584 144,634 120,634" />
        <polygon points="272,566 286,626 258,626" />
        <polygon points="316,544 334,616 298,616" />
        <polygon points="316,518 328,576 304,576" />
        <polygon points="362,554 378,618 346,618" />
      </g>

      {/* Ancient Majestic Trees Framing Left & Right */}
      <g fill="#0A0D1E">
        {/* Left ancient oak/banyan silhouette */}
        <path d="M 0 432 Q 36 424 62 456 Q 94 468 104 510 Q 112 544 82 564 Q 76 626 90 718 L 0 718 Z" opacity="0.95" />
        <path d="M 38 698 Q 44 612 36 534 Q 32 496 62 468" stroke="#0A0D1E" strokeWidth="14" fill="none" strokeLinecap="round" />
        <ellipse cx="32" cy="492" rx="64" ry="44" />
        <ellipse cx="78" cy="526" rx="48" ry="34" />
        <ellipse cx="18" cy="442" rx="52" ry="36" />
        <ellipse cx="64" cy="462" rx="42" ry="28" />

        {/* Right ancient curving forest tree */}
        <path d="M 400 412 Q 354 416 332 452 Q 294 468 292 518 Q 294 556 326 574 Q 332 634 318 724 L 400 724 Z" opacity="0.95" />
        <ellipse cx="364" cy="476" rx="66" ry="46" />
        <ellipse cx="318" cy="518" rx="48" ry="36" />
        <ellipse cx="378" cy="422" rx="54" ry="38" />
        <ellipse cx="332" cy="448" rx="42" ry="28" />
      </g>

      {/* Low Subtle Canopy Mist Ribbon */}
      <ellipse cx="200" cy="692" rx="235" ry="44" fill={`url(#${mistId})`} filter={`url(#${blurLgId})`} />

      {/* Soft Foreground Rolling Forest Floor Hills */}
      <path
        d="M 0 722 Q 96 668 206 716 T 400 694 L 400 860 L 0 860 Z"
        fill="#080B19"
      />
      <path
        d="M 0 778 Q 112 732 234 768 T 400 748 L 400 860 L 0 860 Z"
        fill="#04060F"
      />

      {/* Luminous Floating Warm-Gold Fireflies (#FDE68A) */}
      <g>
        {fireflies.map(([cx, cy, r, op], idx) => (
          <g key={idx} opacity={op}>
            <circle cx={cx} cy={cy} r={r * 4.8} fill={`url(#${fireflyGlowId})`} />
            <circle cx={cx} cy={cy} r={r * 1.45} fill="#FDE68A" opacity="0.55" filter={`url(#${blurSmId})`} />
            <circle cx={cx} cy={cy} r={r * 0.72} fill="#FFFBEB" />
          </g>
        ))}
      </g>
    </svg>
  );
};
