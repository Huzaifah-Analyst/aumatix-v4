import { motion } from 'framer-motion'

export default function Services() {
  const tiles = [
    {
      num: 'A — Websites',
      title: 'Sites that act alive.',
      desc: 'Brand systems, marketing pages, headless commerce, editorial platforms. Hand-built in the browser, not exported from a deck.',
      sizeClass: 'col-span-2 lg:col-span-4 row-span-2 bg-lime text-ink',
      customHover: { backgroundColor: 'var(--ink)', color: 'var(--paper)' }
    },
    {
      num: 'B — Agents',
      title: 'AI that does a job.',
      desc: 'Smart chatbots, voice assistants, and booking workflows that handle customers 24/7 so you don\'t have to.',
      sizeClass: 'col-span-2 row-span-2 bg-ink text-paper',
      numColor: 'text-lime',
      customHover: { backgroundColor: 'var(--berry)', color: 'var(--ink)' }
    },
    {
      num: 'C — Automation',
      title: 'The boring work, run quietly.',
      desc: 'We connect your tools so the small stuff stops eating Wednesdays. Python, n8n workflows, custom APIs, fully documented.',
      sizeClass: 'col-span-2 lg:col-span-3 bg-paper text-ink border border-ink',
      customHover: { backgroundColor: 'var(--ink)', color: 'var(--paper)' }
    },
    {
      num: '+ Design audit',
      title: '1 wk',
      desc: 'High-speed audit of your existing platform.',
      sizeClass: 'col-span-1 bg-paper text-ink border border-ink',
      customHover: { backgroundColor: 'var(--ink)', color: 'var(--paper)' }
    },
    {
      num: '+ Retainer',
      title: 'Mo.',
      desc: 'Ongoing support, design, and growth optimization.',
      sizeClass: 'col-span-1 bg-paper text-ink border border-ink',
      customHover: { backgroundColor: 'var(--ink)', color: 'var(--paper)' }
    },
    {
      num: 'D — Aumatix Labs',
      title: 'Things we build for fun.',
      desc: 'Side experiments, math visualizers, and open-source tools that sometimes become products, sometimes postcards.',
      sizeClass: 'col-span-2 row-span-2 bg-berry text-ink',
      customHover: { backgroundColor: 'var(--ink)', color: 'var(--paper)' }
    }
  ]

  return (
    <section id="services" className="py-16 select-none overflow-visible">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 mb-12 border-b-2 border-ink">
        <div className="flex flex-col gap-2.5">
          <div className="font-mono text-[12px] uppercase tracking-[0.16em] text-ink-soft flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-lime-deep rounded-full animate-pulse" />
            What we do · 03 Capabilities
          </div>
          <h2 className="font-sans font-black text-[clamp(36px,6vw,84px)] leading-[0.9] tracking-[-0.05em] margin-0">
            Three <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--ink)' }}>things</span><br />
            we do well.
          </h2>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft max-w-[280px] md:text-right">
          Each engagement is custom. Hover a tile to feel it lift.
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 auto-rows-[180px] lg:auto-rows-[160px] gap-3.5">
        {tiles.map((tile, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -6, x: -4, rotate: -0.5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className={`tile ${tile.sizeClass} relative p-6 border-2 border-ink rounded-[24px] flex flex-col justify-between overflow-hidden cursor-pointer select-none group`}
            data-cursor-label="open"
          >
            {/* Num & Details */}
            <div className="flex justify-between items-start">
              <span className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${tile.numColor || 'text-ink-soft'} group-hover:text-lime`}>
                {tile.num}
              </span>
            </div>

            {/* Title & Desc */}
            <div className="z-10">
              <h3 className="font-sans font-black leading-[0.95] tracking-[-0.035em] text-[28px] lg:text-[34px] group-hover:text-paper group-hover:dark:text-ink">
                {tile.title}
              </h3>
              {tile.desc && (
                <p className="text-[13px] lg:text-[14px] leading-[1.45] opacity-80 mt-2.5 max-w-[32ch]">
                  {tile.desc}
                </p>
              )}
            </div>

            {/* Arrow */}
            <div className="absolute right-5 bottom-5 w-9 h-9 rounded-full border-2 border-current flex justify-center items-center font-bold text-lg transition-transform duration-300 group-hover:rotate-[-45deg] group-hover:scale-105">
              ↗
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
