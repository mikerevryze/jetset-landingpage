// src/components/Hero.jsx  (Section 1)
import { PROSPECT } from '../data/jetset.js'
import { LINKS } from '../data/jetset.js'
import { useSectionView } from '../lib/useSectionView.js'
import VideoPlayer from './VideoPlayer.jsx'
import BookButton from './BookButton.jsx'

export default function Hero() {
  const ref = useSectionView('hero')

  return (
    <section
      id="hero"
      ref={ref}
      className="flex min-h-[100svh] w-full flex-col px-5 pb-14 pt-6 sm:px-6"
    >
      {/* Revryze wordmark top-left */}
      <div className="mx-auto w-full max-w-content">
        <span className="font-display text-lg font-bold tracking-tight text-paper">
          REVRYZE
        </span>
      </div>

      <div className="mx-auto flex w-full max-w-content flex-1 flex-col justify-center py-8">
        <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-mint">
          For {PROSPECT.ceoFullName.split(' ')[0]} Albertse. Built only for {PROSPECT.brand}.
        </p>

        <h1 className="mt-4 font-display text-3xl font-bold leading-[1.08] text-paper sm:text-5xl">
          You are opening 8 to 10 studios a month. Some of them open half full.
        </h1>

        <p className="mt-4 text-base text-paper/75 sm:text-lg">
          That is the number this page is about. Watch the video first. Ninety seconds.
        </p>

        <div className="mt-7">
          <VideoPlayer url={LINKS.videoUrl} poster={LINKS.videoThumb} />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-paper/70">
          Below: what we know about your system, the ramp math on your own FDD numbers, and the one
          thing we put in writing that nobody else will. Five minutes to read.
        </p>

        <div className="mt-6">
          <BookButton location="hero" className="w-full sm:w-auto">
            Book 30 minutes with Mike
          </BookButton>
        </div>
      </div>
    </section>
  )
}
