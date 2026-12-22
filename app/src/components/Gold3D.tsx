import { useEffect, useId, useRef } from 'react';
import { EMBLEM_PATH } from './emblemPath';

const LAYERS = 30; // extrusion depth
const DX = 0.75; // each layer shifts right…
const DY = 1.0; // …and down, so the object reads as lit from top-left

const lerp = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);
function depthColour(t: number) {
  // near side face (warm gold) -> far (deep bronze)
  const from = [176, 138, 70];
  const to = [74, 52, 22];
  return `rgb(${lerp(from[0], to[0], t)} ${lerp(from[1], to[1], t)} ${lerp(from[2], to[2], t)})`;
}

/**
 * The logo symbol rendered as a polished gold 3D object: stacked extrusion layers,
 * a metallic front face, an edge highlight, a slow light sweep and a gentle tilt that
 * follows the pointer.
 */
export default function Gold3D({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tiltRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        el.style.transform = `perspective(1100px) rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 9).toFixed(2)}deg)`;
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const face = `${uid}-face`;
  const sheen = `${uid}-sheen`;
  const clip = `${uid}-clip`;
  const shape = `${uid}-shape`;

  return (
    <div
      ref={tiltRef}
      className={className}
      style={{ transition: 'transform 0.25s ease-out', transformStyle: 'preserve-3d' }}
    >
      <svg viewBox="-350 -385 720 860" className="h-full w-full overflow-visible" role="img" aria-label="Soko IQ gold symbol">
        <defs>
          <path id={shape} d={EMBLEM_PATH} fillRule="evenodd" />
          <clipPath id={clip}>
            <use href={`#${shape}`} />
          </clipPath>
          {/* polished-gold front face */}
          <linearGradient id={face} x1="-300" y1="-360" x2="320" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fbf0c8" />
            <stop offset="0.22" stopColor="#e8cd8f" />
            <stop offset="0.5" stopColor="#c6a366" />
            <stop offset="0.78" stopColor="#a98443" />
            <stop offset="1" stopColor="#d9b873" />
          </linearGradient>
          {/* moving highlight */}
          <linearGradient id={sheen} x1="-420" y1="0" x2="-220" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="rotate(18)">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="0 0; 760 0; 760 0"
              keyTimes="0; 0.45; 1"
              dur="7s"
              repeatCount="indefinite"
              additive="sum"
            />
          </linearGradient>
        </defs>

        {/* ground shadow */}
        <ellipse cx="20" cy="455" rx="200" ry="16" fill="#000" opacity="0.4" style={{ filter: 'blur(10px)' }} />

        {/* extrusion: far layers first so the nearest sits on top */}
        {Array.from({ length: LAYERS }).map((_, i) => {
          const k = LAYERS - i; // k = LAYERS (far) … 1 (near)
          return (
            <use
              key={k}
              href={`#${shape}`}
              transform={`translate(${(k * DX).toFixed(2)} ${(k * DY).toFixed(2)})`}
              fill={depthColour(k / LAYERS)}
            />
          );
        })}

        {/* front face */}
        <use href={`#${shape}`} fill={`url(#${face})`} />
        {/* bevel: thin bright edge, then a soft inner shade */}
        <use href={`#${shape}`} fill="none" stroke="#fff6d6" strokeOpacity="0.55" strokeWidth="2.4" />
        <g clipPath={`url(#${clip})`}>
          <use href={`#${shape}`} fill="none" stroke="#6b4f1c" strokeOpacity="0.45" strokeWidth="9" />
          <rect x="-420" y="-420" width="840" height="900" fill={`url(#${sheen})`} />
        </g>
      </svg>
    </div>
  );
}
