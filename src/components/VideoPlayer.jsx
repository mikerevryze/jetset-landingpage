// src/components/VideoPlayer.jsx
// Player-agnostic. Reads the source from LINKS.videoUrl (one constant).
// (a) mp4 URL      -> native <video controls preload="metadata" poster>
// (b) YouTube/Vimeo-> iframe built from an embed template
// (c) embed HTML   -> rendered via a container
// Click-to-play with the custom thumbnail overlay, not autoplay.
import { useEffect, useRef, useState } from 'react'
import { track } from '../lib/analytics.js'

function detectHost(url) {
  if (typeof url !== 'string' || url.length === 0 || url.startsWith('REPLACE_WITH')) {
    return { type: 'unset' }
  }
  const trimmed = url.trim()
  if (/^\s*<(iframe|div|video|script)/i.test(trimmed) || trimmed.startsWith('<')) {
    return { type: 'embed', html: trimmed }
  }
  const yt = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]+)/)
  if (yt) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`,
    }
  }
  const vim = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vim) {
    return { type: 'iframe', src: `https://player.vimeo.com/video/${vim[1]}?autoplay=1` }
  }
  if (/\.mp4($|\?)/i.test(trimmed) || /\.webm($|\?)/i.test(trimmed)) {
    return { type: 'mp4', src: trimmed }
  }
  // Default: treat as an embeddable iframe src.
  return { type: 'iframe', src: trimmed }
}

export default function VideoPlayer({ url, poster }) {
  const [playing, setPlaying] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)
  const videoRef = useRef(null)
  const firedProgress = useRef(new Set())
  const host = detectHost(url)

  function handleStart() {
    setPlaying(true)
    track('video_play', {})
  }

  // Native mp4: track 25/50/75/100 via timeupdate.
  useEffect(() => {
    if (!playing || host.type !== 'mp4') return
    const el = videoRef.current
    if (!el) return

    function onTime() {
      if (!el.duration) return
      const pct = (el.currentTime / el.duration) * 100
      ;[25, 50, 75].forEach((mark) => {
        if (pct >= mark && !firedProgress.current.has(mark)) {
          firedProgress.current.add(mark)
          track('video_progress', { percent: mark })
        }
      })
    }
    function onEnded() {
      if (!firedProgress.current.has(100)) {
        firedProgress.current.add(100)
        track('video_progress', { percent: 100 })
      }
    }

    el.addEventListener('timeupdate', onTime)
    el.addEventListener('ended', onEnded)
    el.play().catch(() => {})
    return () => {
      el.removeEventListener('timeupdate', onTime)
      el.removeEventListener('ended', onEnded)
    }
  }, [playing, host.type])

  const frameClasses =
    'relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black'

  // Poster / click-to-play overlay.
  if (!playing) {
    const showFallback = !poster || posterFailed
    return (
      <button
        type="button"
        onClick={host.type === 'unset' ? undefined : handleStart}
        aria-label="Play the video"
        className={`${frameClasses} group block cursor-pointer`}
      >
        {poster && !posterFailed ? (
          <img
            src={poster}
            alt="Mike Prince, holding the rugby jersey. Ninety seconds."
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setPosterFailed(true)}
          />
        ) : null}
        {showFallback ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0f0d] to-[#060807]">
            <span className="font-display text-lg font-bold text-paper">
              Bert. <span className="text-mint">Ninety seconds.</span>
            </span>
          </div>
        ) : null}
        <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/15" />
        <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-mint shadow-lg transition-transform group-hover:scale-105">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="#060807" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        {host.type === 'unset' ? (
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-[11px] text-paper/70">
            Set LINKS.videoUrl to enable playback
          </span>
        ) : null}
      </button>
    )
  }

  // Playing states.
  if (host.type === 'mp4') {
    return (
      <div className={frameClasses}>
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full"
          controls
          preload="metadata"
          poster={poster}
          playsInline
        >
          <source src={host.src} type="video/mp4" />
        </video>
      </div>
    )
  }

  if (host.type === 'iframe') {
    return (
      <div className={frameClasses}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={host.src}
          title="Video from Mike Prince"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  if (host.type === 'embed') {
    return <div className={frameClasses} dangerouslySetInnerHTML={{ __html: host.html }} />
  }

  return null
}
