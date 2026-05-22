import { motion } from 'framer-motion'

export default function Process() {
  const steps = [
    {
      num: '01',
      tag: 'Wk 1',
      title: 'Listen first.',
      desc: 'We meet your team, your tools, and your blockers. You leave with a clear, concise one-pager detailing the roadmap, not a bloated deck.'
    },
    {
      num: '02',
      tag: 'Wk 2–3',
      title: 'Two routes.',
      desc: 'We explore direction in two completely different visual flavors. You commit to one in week three, and we save the other for a postcard.'
    },
    {
      num: '03',
      tag: 'Wk 3–7',
      title: 'Build out loud.',
      desc: 'Design and coding run together simultaneously. You see a fully working private staging URL by week four, not a static mockup by week ten.'
    },
    {
      num: '04',
      tag: 'Wk 7+',
      title: 'Tend the thing.',
      desc: 'Launch, followed by a comprehensive 30-day care window. Optional retainer agreements for the long haul. We support what we build.'
    }
  ]

  return (
    <section id="process" className="py-16 select-none overflow-visible">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 mb-12 border-b-2 border-ink">
        <div className="flex flex-col gap-2.5">
          <div className="font-mono text-[12px] uppercase tracking-[0.16em] text-ink-soft flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-lime-deep rounded-full animate-pulse" />
            How we work · 04 Acts
          </div>
          <h2 className="font-sans font-black text-[clamp(36px,6vw,84px)] leading-[0.9] tracking-[-0.05em] margin-0">
            Four <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--ink)' }}>acts.</span><br />
            One small studio.
          </h2>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft max-w-[280px] md:text-right">
          No mood boards. No 60-slide kickoffs. Just real work on a clear calendar.
        </div>
      </div>

      {/* Grid of Slots */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -6, x: -4, rotate: idx % 2 === 0 ? -0.5 : 0.5 }}
            transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            className="group relative p-6 sketchy-border rounded-[22px] bg-paper min-h-[300px] flex flex-col justify-between overflow-hidden cursor-pointer select-none hover:bg-lime transition-colors duration-300"
            data-cursor-label="view"
          >
            {/* Alternating large numerical header */}
            <div 
              className={`font-sans font-black text-[130px] leading-[0.8] tracking-[-0.06em] select-none transition-colors duration-300 group-hover:text-ink ${
                idx % 2 === 1 ? 'text-transparent' : 'text-ink'
              }`}
              style={{
                WebkitTextStroke: idx % 2 === 1 ? '2.5px var(--ink)' : '0px'
              }}
            >
              {step.num}
            </div>

            {/* Tag Overlay */}
            <div className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.14em] bg-ink text-paper px-3 py-1 rounded-full select-none transition-colors duration-300 group-hover:bg-paper group-hover:text-ink">
              {step.tag}
            </div>

            {/* Content Details */}
            <div className="mt-4 select-none">
              <h4 className="font-sans font-black text-[22px] md:text-[24px] leading-[1.05] tracking-[-0.025em] text-ink mb-2">
                {step.title}
              </h4>
              <p className="text-[13px] md:text-[14px] leading-[1.5] text-ink-soft opacity-85">
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
