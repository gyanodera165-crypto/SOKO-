import { useId } from 'react';

interface BigChartProps {
  data: number[];
  positive: boolean;
}

/** Main dashboard chart: grid, gradient area, last-price marker (theme aware) */
export default function BigChart({ data, positive }: BigChartProps) {
  const uid = useId().replace(/:/g, '');
  const W = 720;
  const H = 260;
  const PAD_X = 8;
  const PAD_TOP = 14;
  const PAD_BOTTOM = 22;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_TOP - PAD_BOTTOM;
  const step = innerW / (data.length - 1);

  const pts = data.map((v, i) => ({
    x: PAD_X + i * step,
    y: PAD_TOP + innerH - ((v - min) / range) * innerH,
  }));
  const line = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${PAD_X},${PAD_TOP + innerH} ${line} ${PAD_X + innerW},${PAD_TOP + innerH}`;
  const color = positive ? 'var(--up)' : 'var(--down)';
  const last = pts[pts.length - 1];
  const gid = `big-${uid}`;
  const gridRows = 4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Price chart">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.26" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {Array.from({ length: gridRows + 1 }).map((_, i) => {
        const y = PAD_TOP + (innerH / gridRows) * i;
        const val = max - (range / gridRows) * i;
        return (
          <g key={i}>
            <line
              x1={PAD_X} y1={y} x2={W - PAD_X} y2={y}
              stroke="rgb(var(--c-line))" strokeWidth="1"
              strokeDasharray={i === gridRows ? '0' : '2 5'}
            />
            <text
              x={W - PAD_X} y={y - 4} textAnchor="end"
              fill="rgb(var(--c-faint))" fontSize="9.5"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            >
              {val.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </text>
          </g>
        );
      })}

      <polygon points={area} fill={`url(#${gid})`} />
      <polyline points={line} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

      <line x1={PAD_X} y1={last.y} x2={W - PAD_X} y2={last.y} stroke={color} strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />
      <circle cx={last.x} cy={last.y} r="3.5" fill={color} />
      <circle cx={last.x} cy={last.y} r="7" fill="none" stroke={color} strokeOpacity="0.4" />
    </svg>
  );
}
