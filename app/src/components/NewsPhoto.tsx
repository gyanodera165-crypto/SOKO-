import { useState } from 'react';
import { NEWS_PHOTOS } from '@/data/images';

/** Photo shown at the top of a news card. Hides itself if the image can't load. */
export default function NewsPhoto({ id, className = '' }: { id: string; className?: string }) {
  const p = NEWS_PHOTOS[id];
  const [ok, setOk] = useState(true);
  if (!p || !ok) return null;
  return (
    <figure className={`relative m-0 overflow-hidden border-b hairline ${className}`}>
      <img
        src={p.src}
        alt={p.alt}
        loading="lazy"
        onError={() => setOk(false)}
        className="h-40 w-full object-cover md:h-44"
      />
      <figcaption className="absolute bottom-0 right-0 bg-black/55 px-2 py-0.5 text-[9px] tracking-wide text-white/80">
        Photo:{' '}
        <a href={p.page} target="_blank" rel="noreferrer" className="underline">{p.by}</a> / Unsplash
      </figcaption>
    </figure>
  );
}
