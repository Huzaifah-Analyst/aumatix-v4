import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const wiggleY = (idx) => {
    return Math.sin((scrollY + idx * 80) / 120) * 8
  }

  const marqueeItems = [
    'Open studio', '✺', 'Web', '/', 'AI', '/', 'Automation', '✺', 
    'Booking Jul → Sep 2026', '✺', 'Karachi → Everywhere'
  ]

  return (
    <section className="min-h-screen relative pt-32 pb-16 md:pt-40 flex flex-col justify-center select-none overflow-visible">
      {/* Eyebrow */}
      <div className="font-mono text-[12px] uppercase tracking-[0.18em] flex flex-wrap gap-3.5 items-center text-ink-soft mb-8">
        <span className="bg-ink text-paper px-3 py-1 rounded-full text-[11px] tracking-[0.12em]">
          Studio · Est. 2021
        </span>
        <span>Web · AI Agents · Automation</span>
      </div>

      {/* Main Big Typo */}
      <h1 className="font-sans font-black text-[clamp(48px,12vw,180px)] leading-[0.82] tracking-[-0.05em] margin-0 pointer-events-none">
        <motion.span 
          style={{ y: wiggleY(0) }} 
          className="inline-block transition-transform duration-300 pointer-events-auto hover:rotate-[-3deg] hover:scale-105 hover:text-lime-deep"
        >
          software
        </motion.span>
        <br />
        <motion.span 
          className="inline-block transition-transform duration-300 outline-text text-transparent pointer-events-auto hover:rotate-[2deg] hover:scale-105"
          style={{ WebkitTextStroke: '2px var(--ink)', color: 'transparent', y: wiggleY(1) }}
        >
          that
        </motion.span>{' '}
        <motion.span 
          style={{ y: wiggleY(2) }} 
          className="inline-block transition-transform duration-300 pointer-events-auto hover:rotate-[-2deg] hover:scale-105 hover:text-lime-deep"
        >
          misbehaves
        </motion.span>
        <br />
        <motion.span 
          style={{ y: wiggleY(3) }} 
          className="inline-block italic text-lime-deep transition-transform duration-300 pointer-events-auto hover:rotate-[3deg] hover:scale-105"
        >
          brilliantly.
        </motion.span>
        <span className="inline-block text-lime-deep origin-center animate-spin-slow ml-2">✺</span>
      </h1>

      {/* Lower Row */}
      <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-end relative z-20">
        <p className="text-[18px] md:text-[20px] leading-[1.45] text-ink-soft max-w-[34ch]">
          <strong className="text-ink font-semibold">Aumatix</strong> is a small, loud studio building web experiences, AI agents, and automation systems for teams who want their software to have a little personality. We design with our hands and ship with the lights on.
        </p>

        {/* Stats */}
        <div className="font-sans font-bold select-none">
          <span className="text-[64px] leading-[0.9] tracking-[-0.04em] block text-ink">
            62
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft font-normal">
            Projects shipped<br />since 2021
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 flex-wrap">
          <a href="#contact" className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-lime hover:bg-ink hover:text-lime border border-ink hover:border-lime rounded-full font-sans font-bold text-[16px] transition-all duration-300 hover:-translate-y-1">
            Start a project ↗
          </a>
          <a href="#work" className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-transparent hover:bg-ink hover:text-paper border border-ink rounded-full font-sans font-bold text-[16px] transition-all duration-300 hover:-translate-y-1">
            See the work
          </a>
        </div>
      </div>

      {/* Framer Motion Draggable Blobs */}
      <motion.div 
        drag
        dragMomentum={true}
        dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
        whileTap={{ scale: 1.05 }}
        className="drag-blob absolute hidden lg:flex w-[240px] h-[240px] bg-lime rounded-full cursor-grab active:cursor-grabbing justify-center items-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink draggable-blob z-30 select-none pointer-events-auto"
        style={{ right: '8vw', top: '15vh' }}
        data-cursor-label="drag"
      >
        <span>drag me</span>
      </motion.div>

      <motion.div 
        drag
        dragMomentum={true}
        dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
        whileTap={{ scale: 1.05 }}
        className="drag-blob absolute hidden lg:flex w-[120px] h-[120px] bg-berry rounded-full cursor-grab active:cursor-grabbing justify-center items-center font-mono text-[12px] uppercase tracking-[0.14em] text-ink draggable-blob z-30 select-none pointer-events-auto"
        style={{ left: '42vw', top: '56vh' }}
        data-cursor-label="drag"
      >
        <span>↻</span>
      </motion.div>

      {/* Loop announcements ticker at the bottom */}
      <div className="absolute left-0 right-0 bottom-0 translate-y-16 border-t-2 border-b-2 border-ink bg-lime overflow-hidden py-5 select-none w-screen ml-[calc(-50vw+50%)]">
        <div className="flex gap-[60px] whitespace-nowrap animate-marquee-loop font-sans font-bold text-[64px] leading-[1] tracking-[-0.04em] text-ink uppercase">
          {/* Render duplicated list for infinite loop */}
          {Array(4).fill(marqueeItems).flat().map((item, idx) => (
            <span key={idx} className="flex items-center gap-[60px]">
              {item === '✺' ? (
                <span className="text-[54px] text-ink origin-center animate-spin-slow">✺</span>
              ) : item === '/' ? (
                <span className="text-ink-soft opacity-40">/</span>
              ) : (
                <span>{item}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
