import React, {useEffect, useRef} from 'react';

interface MoonPhaseIconProps {
  /** Normalized phase index 0..7 */
  phaseIndex: number;
  /** Exact synodic fraction 0..1 (0 New, 0.25 First Quarter, 0.5 Full, 0.75 Last Quarter) */
  phase?: number;
  size?: number;
  glow?: boolean;
  /** Force photorealistic 3D procedural Canvas moon rendering */
  detailed?: boolean;
  className?: string;
}

/** Deterministic PRNG (Mulberry32) so craters & texture stay 100% consistent offline */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2D(ix: number, iy: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    val += smoothNoise(x * freq, y * freq) * amp;
    norm += amp;
    freq *= 2.04;
    amp *= 0.5;
  }
  return val / norm;
}

/** Iconic near-side lunar maria (basalt plains) in normalized disk coordinates [-1..1] */
const LUNAR_MARIA: Array<{x: number; y: number; rx: number; ry: number; rot: number; depth: number}> = [
  {x: -0.22, y: -0.26, rx: 0.34, ry: 0.28, rot: -0.2, depth: 0.38}, // Mare Imbrium
  {x: 0.2, y: -0.22, rx: 0.22, ry: 0.2, rot: 0.15, depth: 0.36}, // Mare Serenitatis
  {x: 0.32, y: 0.06, rx: 0.25, ry: 0.18, rot: -0.35, depth: 0.39}, // Mare Tranquillitatis
  {x: 0.58, y: -0.14, rx: 0.14, ry: 0.1, rot: 0.3, depth: 0.37}, // Mare Crisium
  {x: 0.44, y: 0.24, rx: 0.18, ry: 0.15, rot: 0.4, depth: 0.31}, // Mare Fecunditatis
  {x: -0.49, y: -0.02, rx: 0.26, ry: 0.35, rot: 0.12, depth: 0.33}, // Oceanus Procellarum
  {x: -0.18, y: 0.26, rx: 0.21, ry: 0.16, rot: -0.1, depth: 0.28}, // Mare Nubium
  {x: -0.36, y: 0.34, rx: 0.14, ry: 0.12, rot: 0.25, depth: 0.27}, // Mare Humorum
  {x: -0.02, y: -0.49, rx: 0.25, ry: 0.08, rot: -0.05, depth: 0.26}, // Mare Frigoris
];

interface Crater {
  x: number;
  y: number;
  r: number;
  strength: number;
}

const TEX_SIZE = 260;
let cachedAlbedo: Float32Array | null = null;
let cachedRelief: Float32Array | null = null;

/** Generate & cache procedural lunar regolith albedo + micro-relief once in memory */
function getLunarSurfaceMaps(): {albedo: Float32Array; relief: Float32Array} {
  if (cachedAlbedo && cachedRelief) {
    return {albedo: cachedAlbedo, relief: cachedRelief};
  }

  const albedo = new Float32Array(TEX_SIZE * TEX_SIZE);
  const relief = new Float32Array(TEX_SIZE * TEX_SIZE);

  // Deterministic crater catalog (including larger basins & tiny pockmarks)
  const rng = mulberry32(20261228);
  const craters: Crater[] = [
    // Tycho-like bright southern crater & Copernicus-like central crater
    {x: -0.1, y: 0.61, r: 0.068, strength: 0.85},
    {x: -0.25, y: 0.05, r: 0.058, strength: 0.72},
    {x: -0.48, y: -0.08, r: 0.044, strength: 0.6},
    {x: 0.18, y: 0.34, r: 0.052, strength: 0.56},
  ];
  for (let i = 0; i < 64; i++) {
    const angle = rng() * Math.PI * 2;
    const dist = Math.sqrt(rng()) * 0.9;
    craters.push({
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      r: 0.015 + Math.pow(rng(), 2.4) * 0.056,
      strength: 0.28 + rng() * 0.5,
    });
  }

  for (let py = 0; py < TEX_SIZE; py++) {
    const ny = (py / (TEX_SIZE - 1)) * 2 - 1;
    for (let px = 0; px < TEX_SIZE; px++) {
      const nx = (px / (TEX_SIZE - 1)) * 2 - 1;
      const idx = py * TEX_SIZE + px;
      const r2 = nx * nx + ny * ny;
      if (r2 > 1.04) {
        albedo[idx] = 0;
        relief[idx] = 0;
        continue;
      }

      // Project gently onto spherical coordinates so surface wraps naturally near limb
      const nz = Math.sqrt(Math.max(0.0001, 1 - Math.min(1, r2)));
      const sx = nx * (1 - 0.12 * (1 - nz));
      const sy = ny * (1 - 0.12 * (1 - nz));

      // Multi-octave highland noise
      const macro = fbm(sx * 3.1 + 7.2, sy * 3.1 + 11.4, 4);
      const grain = fbm(sx * 14.5 + 3.1, sy * 14.5 + 29.7, 3);
      let base = 0.72 + (macro - 0.5) * 0.28 + (grain - 0.5) * 0.14;
      let h = (macro - 0.5) * 0.35 + (grain - 0.5) * 0.25;

      // Blend iconic dark basalt lunar maria
      for (const m of LUNAR_MARIA) {
        const dx = sx - m.x;
        const dy = sy - m.y;
        const cosR = Math.cos(m.rot);
        const sinR = Math.sin(m.rot);
        const rx = (dx * cosR + dy * sinR) / m.rx;
        const ry = (-dx * sinR + dy * cosR) / m.ry;
        const wobble = (fbm(sx * 5.2 + m.x * 9, sy * 5.2 + m.y * 9, 3) - 0.5) * 0.42;
        const d = Math.sqrt(rx * rx + ry * ry) + wobble;
        if (d < 1.18) {
          const edge = Math.max(0, Math.min(1, (1.18 - d) / 0.58));
          const smooth = edge * edge * (3 - 2 * edge);
          base -= smooth * m.depth;
          h -= smooth * 0.16;
        }
      }

      // Apply impact craters (darkened interior bowl + subtle sunlit raised rim)
      for (let i = 0; i < craters.length; i++) {
        const c = craters[i];
        const dx = nx - c.x;
        const dy = ny - c.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > c.r * 1.45) continue;

        const norm = d / c.r;
        if (norm < 1.0) {
          const bowl = Math.pow(norm, 2) - 1;
          h += bowl * 0.48 * c.strength;
          base -= (1 - norm * norm) * 0.095 * c.strength;
        } else {
          const rimT = 1 - (norm - 1.0) / 0.45;
          const rim = Math.max(0, rimT * rimT);
          h += rim * 0.24 * c.strength;
          base += rim * 0.055 * c.strength;
        }
      }

      // Subtle Tycho ejecta rays in the southern highlands
      const tychoDx = nx + 0.1;
      const tychoDy = ny - 0.61;
      const tychoDist = Math.sqrt(tychoDx * tychoDx + tychoDy * tychoDy);
      if (tychoDist > 0.04 && tychoDist < 0.68) {
        const theta = Math.atan2(tychoDy, tychoDx);
        const rays = Math.pow(Math.max(0, Math.sin(theta * 9 + 0.8) * Math.cos(theta * 5 - 0.3)), 4);
        const fade = Math.max(0, 1 - tychoDist / 0.68);
        base += rays * fade * 0.09;
      }

      albedo[idx] = Math.max(0.2, Math.min(1.0, base));
      relief[idx] = h;
    }
  }

  cachedAlbedo = albedo;
  cachedRelief = relief;
  return {albedo, relief};
}

interface RealisticMoonCanvasProps {
  phase: number; // 0..1 normalized synodic phase
  size: number;
  className?: string;
}

const RealisticMoonCanvas: React.FC<RealisticMoonCanvasProps> = ({phase, size, className = ''}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const renderPx = Math.round(TEX_SIZE * (size >= 110 ? Math.min(dpr, 1.35) : 1));
    canvas.width = renderPx;
    canvas.height = renderPx;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const {albedo, relief} = getLunarSurfaceMaps();
    const img = ctx.createImageData(renderPx, renderPx);
    const data = img.data;

    // Exact Sun direction vector from synodic phase p:
    // p=0 (New): sun behind (sz=-1); p=0.25 (1st Q): right (+x); p=0.5 (Full): front (+z); p=0.75 (Last Q): left (-x)
    const p = ((phase % 1) + 1) % 1;
    const angle = p * Math.PI * 2;
    const sx = Math.sin(angle);
    const sy = -0.06;
    const sz = -Math.cos(angle);
    const sLen = Math.hypot(sx, sy, sz) || 1;
    const lx = sx / sLen;
    const ly = sy / sLen;
    const lz = sz / sLen;

    const half = (renderPx - 1) / 2;
    const diskR = half * 0.94;
    const edgeFeather = 1.65 / diskR;

    for (let py = 0; py < renderPx; py++) {
      const ny = (py - half) / diskR;
      const ty = Math.min(
        TEX_SIZE - 2,
        Math.max(1, Math.round(((ny + 1) * 0.5) * (TEX_SIZE - 1)))
      );

      for (let px = 0; px < renderPx; px++) {
        const nx = (px - half) / diskR;
        const r = Math.hypot(nx, ny);
        if (r > 1 + edgeFeather) continue;

        const alphaEdge =
          r <= 1 - edgeFeather ? 1 : Math.max(0, Math.min(1, (1 + edgeFeather - r) / (edgeFeather * 2)));

        const tx = Math.min(
          TEX_SIZE - 2,
          Math.max(1, Math.round(((nx + 1) * 0.5) * (TEX_SIZE - 1)))
        );
        const tIdx = ty * TEX_SIZE + tx;
        const alb = albedo[tIdx];

        // Perturb sphere normal slightly with procedural crater/highland relief
        const hx = relief[tIdx + 1] - relief[tIdx - 1];
        const hy = relief[tIdx + TEX_SIZE] - relief[tIdx - TEX_SIZE];
        const nz = Math.sqrt(Math.max(0.001, 1 - Math.min(1, r * r)));
        const bumpScale = 0.72;
        let nnx = nx - hx * bumpScale;
        let nny = ny - hy * bumpScale;
        let nnz = nz;
        const nLen = Math.hypot(nnx, nny, nnz) || 1;
        nnx /= nLen;
        nny /= nLen;
        nnz /= nLen;

        // Soft curved penumbra shading blended with Lommel-Seeliger lunar scatter
        const ndotl = nnx * lx + nny * ly + nnz * lz;
        const penumbra = Math.max(0, Math.min(1, (ndotl + 0.095) / 0.24));
        const smoothPen = penumbra * penumbra * (3 - 2 * penumbra);

        const lambert = Math.max(0, ndotl);
        const lommel = lambert / Math.max(0.24, lambert + nnz * 0.58);
        const sunlit = smoothPen * (0.34 * lambert + 0.78 * lommel);

        // Subtle limb softening + slight atmospheric cool rim on bright edge
        const limbRim = Math.pow(1 - nz, 2.2) * (0.28 + 0.52 * smoothPen);

        // Earthshine (gentle bluish-silver bounce so shadow side reads unmistakably 3D)
        const earthshine = (0.08 + 0.09 * alb) * (0.62 + 0.38 * nz);

        // Color grading: warm ivory-champagne sunlit highlights + silver-slate shadow earthshine
        const litR = 252 * alb;
        const litG = 243 * alb;
        const litB = 219 * alb;

        const darkR = 26 * (0.65 + 0.9 * alb) + 18 * limbRim;
        const darkG = 35 * (0.65 + 0.9 * alb) + 24 * limbRim;
        const darkB = 56 * (0.72 + 0.9 * alb) + 38 * limbRim;

        const glowMix = Math.min(1, sunlit * 1.12);
        const cr = darkR * (1 - glowMix) + litR * glowMix + (1 - nz) * 18 * glowMix;
        const cg = darkG * (1 - glowMix) + litG * glowMix + (1 - nz) * 14 * glowMix;
        const cb = darkB * (1 - glowMix) + litB * glowMix + (1 - nz) * 6 * glowMix + earthshine * 42 * (1 - glowMix);

        const outIdx = (py * renderPx + px) * 4;
        data[outIdx] = Math.max(0, Math.min(255, Math.round(cr)));
        data[outIdx + 1] = Math.max(0, Math.min(255, Math.round(cg)));
        data[outIdx + 2] = Math.max(0, Math.min(255, Math.round(cb)));
        data[outIdx + 3] = Math.round(alphaEdge * 255);
      }
    }

    ctx.putImageData(img, 0, 0);
  }, [phase, size]);

  return (
    <canvas
      ref={canvasRef}
      style={{width: '100%', height: '100%'}}
      className={`block rounded-full ${className}`}
      aria-hidden="true"
    />
  );
};

/**
 * Photorealistic 3D-style Moon for hero display (`detailed` or `size >= 80`),
 * and refined textured SVG Moon for compact thumbnails across Calendar & Journal cards.
 */
export const MoonPhaseIcon: React.FC<MoonPhaseIconProps> = ({
  phaseIndex,
  phase,
  size = 48,
  glow = false,
  detailed,
  className = '',
}) => {
  const idx = ((phaseIndex % 8) + 8) % 8;
  const resolvedPhase = typeof phase === 'number' ? phase : idx / 8;
  const useDetailed = detailed ?? size >= 80;
  const uid = React.useId().replace(/:/g, '');
  const auraId = `moon-aura-${uid}`;
  const litId = `moon-lit-${uid}`;
  const darkId = `moon-dark-${uid}`;
  const clipId = `moon-clip-${uid}`;
  const blurId = `moon-blur-${uid}`;

  if (useDetailed) {
    const auraStrength = idx === 0 ? 0.22 : idx === 4 ? 0.62 : 0.44;
    return (
      <div
        className={`relative inline-flex items-center justify-center ${className}`}
        style={{width: size, height: size}}
        aria-hidden="true"
      >
        {/* Multi-layered Atmospheric Halo Glow */}
        <div
          className="animate-moon-breath pointer-events-none absolute -inset-[26%] rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(254, 243, 199, ${auraStrength * 0.55}) 0%, rgba(234, 179, 8, ${auraStrength * 0.22}) 38%, rgba(148, 163, 184, ${auraStrength * 0.14}) 58%, transparent 74%)`,
          }}
        />
        {/* Delicate Outer Astrolabe Hairline Ring */}
        {glow && (
          <div
            className="pointer-events-none absolute -inset-[10%] rounded-full border border-[#FDE68A]/[0.14]"
            style={{
              boxShadow: 'inset 0 0 18px rgba(253, 230, 138, 0.06)',
            }}
          />
        )}
        <div
          className="relative h-full w-full rounded-full"
          style={{
            boxShadow:
              idx === 0
                ? '0 0 24px rgba(148, 163, 184, 0.18), inset 0 0 8px rgba(253, 230, 138, 0.15)'
                : `0 0 ${Math.round(size * 0.28)}px rgba(254, 243, 199, ${auraStrength * 0.36}), 0 0 ${Math.round(size * 0.55)}px rgba(226, 232, 240, ${auraStrength * 0.18})`,
          }}
        >
          <RealisticMoonCanvas phase={resolvedPhase} size={size} />
        </div>
      </div>
    );
  }

  const renderLitPath = () => {
    switch (idx) {
      case 0:
        return null;
      case 1:
        return (
          <path d="M 32 10 A 22 22 0 0 1 32 54 A 11.5 22 0 0 0 32 10 Z" fill={`url(#${litId})`} />
        );
      case 2:
        return <path d="M 32 10 A 22 22 0 0 1 32 54 Z" fill={`url(#${litId})`} />;
      case 3:
        return (
          <path d="M 32 10 A 22 22 0 0 1 32 54 A 11 22 0 0 1 32 10 Z" fill={`url(#${litId})`} />
        );
      case 4:
        return <circle cx="32" cy="32" r="22" fill={`url(#${litId})`} />;
      case 5:
        return (
          <path d="M 32 10 A 22 22 0 0 0 32 54 A 11 22 0 0 0 32 10 Z" fill={`url(#${litId})`} />
        );
      case 6:
        return <path d="M 32 10 A 22 22 0 0 0 32 54 Z" fill={`url(#${litId})`} />;
      case 7:
        return (
          <path d="M 32 10 A 22 22 0 0 0 32 54 A 11.5 22 0 0 1 32 10 Z" fill={`url(#${litId})`} />
        );
      default:
        return null;
    }
  };

  const auraOpacity = idx === 0 ? 0.16 : idx === 4 ? 0.45 : 0.3;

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
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity={glow ? auraOpacity : auraOpacity * 0.55} />
          <stop offset="55%" stopColor="#EAB308" stopOpacity={glow ? auraOpacity * 0.25 : auraOpacity * 0.12} />
          <stop offset="100%" stopColor="#090D16" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={litId} cx="36%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="52%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#CA8A04" />
        </radialGradient>
        <radialGradient id={darkId} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#263149" />
          <stop offset="100%" stopColor="#0D1322" />
        </radialGradient>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="22" />
        </clipPath>
        <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.9" />
        </filter>
      </defs>

      <circle cx="32" cy="32" r="32" fill={`url(#${auraId})`} />

      {glow && (
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke="#FDE68A"
          strokeOpacity="0.14"
          strokeWidth="0.7"
          strokeDasharray="1.5 3.5"
        />
      )}

      <circle
        cx="32"
        cy="32"
        r="22"
        fill={`url(#${darkId})`}
        stroke="#FDE68A"
        strokeOpacity={idx === 0 ? '0.4' : '0.2'}
        strokeWidth="0.75"
      />

      <g clipPath={`url(#${clipId})`}>
        <g filter={`url(#${blurId})`}>{renderLitPath()}</g>
        {/* Subtle lunar maria texture over disk */}
        <g opacity={idx === 0 ? '0.16' : '0.18'} fill="#1E293B">
          <ellipse cx="26" cy="26" rx="5.2" ry="4.1" transform="rotate(-14 26 26)" />
          <ellipse cx="37" cy="25" rx="3.8" ry="3.2" />
          <ellipse cx="39" cy="35" rx="4.4" ry="3.3" transform="rotate(-18 39 35)" />
          <ellipse cx="22" cy="33" rx="3.6" ry="5.1" />
          <circle cx="29" cy="39" r="2.6" />
        </g>
      </g>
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
        <path
          d="M8.5 16c1-1.6 2.2-2.2 3.5-2.2s2.5.6 3.5 2.2"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
      {value === 2 && (
        <path
          d="M9 15.6c.9-.7 1.9-1 3-1s2.1.3 3 1"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
      {value === 3 && (
        <line x1="8.7" y1="15" x2="15.3" y2="15" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      )}
      {value === 4 && (
        <path
          d="M8.8 14.3c.9 1.2 2 1.8 3.2 1.8s2.3-.6 3.2-1.8"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
      {value === 5 && (
        <path
          d="M8.2 13.7c1 2 2.3 3 3.8 3s2.8-1 3.8-3"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};
