import { EMBLEM_PATH } from './emblemPath';

/**
 * Official Soko IQ emblem — gold ornament on a green disc, traced from the
 * brand artwork. The disc gets a thin gold ring so it stays crisp on the
 * dark theme as well as the light one.
 */
export function LogoMark({
  size = 40,
  ring = true,
  className = '',
  title = 'Soko IQ',
}: {
  size?: number;
  ring?: boolean;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="-520 -520 1040 1040"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      {ring && <circle r="512" fill="none" stroke="#c6a366" strokeWidth="10" opacity="0.9" />}
      <circle r="500" fill="#004225" />
      <path d={EMBLEM_PATH} fill="#c6a366" fillRule="evenodd" />
    </svg>
  );
}

/** Emblem + "Soko IQ" wordmark lock-up */
export function Logo({
  size = 40,
  showWord = true,
  className = '',
}: {
  size?: number;
  showWord?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={size} />
      {showWord && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display font-medium tracking-tight text-ink"
            style={{ fontSize: size * 0.58 }}
          >
            Soko<span className="text-gold"> IQ</span>
          </span>
          <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.28em] text-faint">
            Kenya Market Intelligence
          </span>
        </span>
      )}
    </span>
  );
}

/** The gold ornament from the logo on its own (no disc). Used as the hero artwork. */
export function LogoSymbol({ className = '', color = '#c6a366' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="-330 -372 660 817" className={className} role="img" aria-label="Soko IQ symbol">
      <path d={EMBLEM_PATH} fill={color} fillRule="evenodd" />
    </svg>
  );
}
