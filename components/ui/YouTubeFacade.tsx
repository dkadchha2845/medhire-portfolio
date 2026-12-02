'use client'

import { useState } from 'react'
import { Icon } from './Icon'

/**
 * Lightweight YouTube embed: shows the thumbnail and a play button; the iframe (and all of
 * YouTube's scripts) only load after a click. Uses the privacy-enhanced nocookie domain.
 */
export function YouTubeFacade({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  const [play, setPlay] = useState(false)
  return (
    <div className={`relative aspect-video overflow-hidden rounded-[20px] bg-green-950 ${className}`}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full text-left" data-cursor="Play">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            width={480}
            height={360}
            className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-700 ease-[var(--ease-expo)] group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-green-950/10 to-transparent" />
          <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-green-900 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-110">
            <Icon name="play" size={22} />
          </span>
          <span className="absolute right-4 bottom-4 left-4 text-[0.95rem] leading-snug text-white">
            <span className="sr-only">Play video: </span>
            {title}
          </span>
        </button>
      )}
    </div>
  )
}
