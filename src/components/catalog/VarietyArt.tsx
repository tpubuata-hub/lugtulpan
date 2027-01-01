import { useId } from 'react';

export interface ArtSpec {
  petal: string;
  /** edge / flame colour */
  accent?: string;
  /** 'edge' = fine rim, 'flame' = feathered flames, 'flush' = soft blush from the base */
  pattern?: 'edge' | 'flame' | 'flush';
}

/**
 * Botanical-plate illustration of a tulip, drawn in the variety's colours.
 * Used ONLY when no verified photograph of the cultivar is available,
 * and always labelled as an illustration in the UI.
 * Form follows the horticultural group: single cup, double (peony) or lily-flowered.
 */
export function VarietyArt({ spec, type, name, className = '' }: { spec: ArtSpec; type: string | null; name: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  const double = /махров|double/i.test(type ?? '');
  const lily = /лилие|lily/i.test(type ?? '');
  const acc = spec.accent ?? spec.petal;
  const pat = spec.pattern;

  const petalFill = `url(#g${id})`;
  const outerL = lily
    ? 'M200 300C168 282 150 236 158 186 164 150 176 116 168 82 196 112 214 160 214 206 214 250 210 282 200 300Z'
    : 'M200 300C160 296 134 264 132 220 130 178 146 140 176 112 186 150 196 196 200 300Z';
  const outerR = lily
    ? 'M200 300C232 282 250 236 242 186 236 150 224 116 232 82 204 112 186 160 186 206 186 250 190 282 200 300Z'
    : 'M200 300C240 296 266 264 268 220 270 178 254 140 224 112 214 150 204 196 200 300Z';
  const centre = lily
    ? 'M200 302C184 274 180 214 188 160 192 132 196 104 200 72 204 104 208 132 212 160 220 214 216 274 200 302Z'
    : 'M200 302C170 290 156 250 158 204 160 164 176 128 200 100 224 128 240 164 242 204 244 250 230 290 200 302Z';

  return (
    <svg viewBox="0 0 400 500" className={`vart ${className}`} role="img" aria-label={`Иллюстрация тюльпана ${name}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3f1ea" /><stop offset="1" stopColor="#e5e9df" />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={pat === 'flush' ? acc : spec.petal} />
          <stop offset={pat === 'flush' ? '0.55' : '0.3'} stopColor={spec.petal} />
          <stop offset="1" stopColor={spec.petal} stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" /><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <clipPath id={`c${id}`}><path d={centre} /></clipPath>
      </defs>
      <rect width="400" height="500" fill={`url(#bg${id})`} />
      {/* plate grid — botanical atlas reference lines */}
      <g stroke="#1e3a2b" strokeOpacity="0.08" strokeWidth="1">
        <path d="M40 40H360V460H40Z" fill="none" />
        <path d="M200 40V460M40 300H360" strokeDasharray="2 6" />
      </g>
      {/* stem & leaves */}
      <path d="M200 300C201 360 199 410 200 470" stroke="#4f7d4c" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M200 468C172 440 150 392 152 340 172 368 192 410 200 468Z" fill="#5a8656" />
      <path d="M201 470C232 446 262 404 270 356 246 380 214 420 201 470Z" fill="#4c7a4a" />
      <path d="M152 340C170 380 186 420 200 468" stroke="#8fae7c" strokeWidth="1.2" fill="none" opacity=".7" />

      {/* bloom */}
      <g>
        <path d={outerL} fill={petalFill} />
        <path d={outerR} fill={petalFill} />
        {double && (
          <>
            <path d="M200 290C150 286 118 252 122 206 150 214 178 236 200 290Z" fill={petalFill} opacity=".95" />
            <path d="M200 290C250 286 282 252 278 206 250 214 222 236 200 290Z" fill={petalFill} opacity=".95" />
            <path d="M200 240C176 214 168 170 180 130 196 156 204 196 200 240Z" fill={petalFill} />
            <path d="M200 240C224 214 232 170 220 130 204 156 196 196 200 240Z" fill={petalFill} />
          </>
        )}
        <path d={centre} fill={petalFill} />
        <path d={centre} fill={`url(#s${id})`} />
        {pat === 'flame' && (
          <g clipPath={`url(#c${id})`} fill={acc} opacity=".85">
            <path d="M200 110C192 160 186 210 194 300 182 240 170 180 200 110Z" />
            <path d="M176 140C172 190 170 240 180 300 160 250 156 190 176 140Z" />
            <path d="M226 140C232 190 232 240 222 300 244 250 246 190 226 140Z" />
          </g>
        )}
        {pat === 'edge' && (
          <>
            <path d={centre} fill="none" stroke={acc} strokeWidth="3.5" />
            <path d={outerL} fill="none" stroke={acc} strokeWidth="2.5" />
            <path d={outerR} fill="none" stroke={acc} strokeWidth="2.5" />
          </>
        )}
        <path d="M200 112V290" stroke="#000" strokeOpacity=".08" strokeWidth="1.5" />
      </g>
      <text x="48" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5" fill="#5c615a">ИЛЛЮСТРАЦИЯ · {name.toUpperCase()}</text>
    </svg>
  );
}
