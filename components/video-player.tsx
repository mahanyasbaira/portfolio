'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

// Shows a local still until someone presses play, so the page doesn't load YouTube's player up front.
export function VideoPlayer({ youtubeId, title, poster }: { youtubeId: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="card relative aspect-video w-full overflow-hidden bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image src={poster} alt="" fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          <span className="absolute inset-0 bg-black/10 transition-colors duration-150 group-hover:bg-black/20" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--green-strong)] text-white shadow-lg transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
            <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
