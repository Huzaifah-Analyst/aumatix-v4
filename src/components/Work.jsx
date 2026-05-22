import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

export default function Work() {
  const projects = [
    {
      title: 'Bennett Motor Werks',
      tag: 'Website Redesign',
      client: 'Dallas, USA',
      yr: "'26",
      desc: 'Complete premium homepage redesign for a European luxury auto shop in Dallas, Texas. Dark theme, AI chatbot, animated hero, free estimate form.',
      link: 'https://bennett-motor-werks.vercel.app',
      spanClass: 'col-span-12 lg:col-span-6',
      phStyle: {
        background: 'linear-gradient(135deg, #0e0d0a 0%, #1e293b 60%, #1e3a5f 100%)',
        backgroundImage: 'linear-gradient(rgba(200,255,42,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(200,255,42,0.08) 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }
    },
    {
      title: 'Node Graph Editor — AliceNumbers',
      tag: 'Research Tool',
      client: 'Australia',
      yr: "'25",
      desc: 'Visual node graph editor for mathematical Collatz k-formula research. Features infinite canvas, subgraph collapsing, and JSON exporting.',
      link: 'https://node-graph-ten.vercel.app/',
      spanClass: 'col-span-12 lg:col-span-6',
      phStyle: {
        background: 'repeating-linear-gradient(45deg, var(--berry) 0 10px, transparent 10px 22px), var(--lime)'
      }
    },
    {
      title: 'Certificate Automation',
      tag: 'Automation System',
      client: 'Turkey',
      yr: "'25",
      desc: 'Automated certificate generation and distribution system. Handles bulk PDF generation, custom templates, and automated email delivery.',
      link: '#',
      spanClass: 'col-span-12 lg:col-span-4',
      phStyle: {
        background: 'repeating-linear-gradient(90deg, var(--ink) 0 4px, transparent 4px 14px), var(--paper-2)'
      }
    },
    {
      title: 'USPS Tracking Bot',
      tag: 'Tracking Bot',
      client: 'Spain',
      yr: "'24",
      desc: 'Automated USPS tracking scraper. Handles bulk tracking inputs, real-time status updates, and automated notifications.',
      link: '#',
      spanClass: 'col-span-12 lg:col-span-8',
      phStyle: {
        background: 'radial-gradient(circle at 30% 30%, var(--lime) 0 32%, transparent 33%), radial-gradient(circle at 70% 70%, var(--berry) 0 28%, transparent 29%), var(--paper-2)'
      }
    },
    {
      title: 'Aluminum Zemer v2',
      tag: 'E-Commerce App',
      client: 'Israel',
      yr: "'25",
      desc: 'Bilingual (Hebrew/Arabic) e-commerce catalog and automated ordering system via Resend API. Instant language switching.',
      link: 'https://alumyj.com',
      spanClass: 'col-span-12 lg:col-span-5',
      phStyle: {
        background: 'repeating-linear-gradient(0deg, var(--ink) 0 2px, transparent 2px 12px), var(--paper-2)'
      }
    },
    {
      title: 'LeadGen Pro',
      tag: 'Lead Generation',
      client: 'USA',
      yr: "'24",
      desc: 'AI-powered lead scraping pipeline using Google Gemini API. Collects verified emails/phones and exports one-click CSV lists.',
      link: '#',
      spanClass: 'col-span-12 lg:col-span-7',
      phStyle: {
        background: 'linear-gradient(135deg, var(--lime), var(--berry))'
      }
    }
  ]

  return (
    <section id="work" className="py-16 select-none bg-paper-2 rounded-[36px] px-6 md:px-8 border-2 border-ink sketchy-shadow-lg overflow-visible">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 mb-12 border-b-2 border-ink">
        <div className="flex flex-col gap-2.5">
          <div className="font-mono text-[12px] uppercase tracking-[0.16em] text-ink-soft flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-lime-deep rounded-full animate-pulse" />
            Selected Work · 06 Real Projects
          </div>
          <h2 className="font-sans font-black text-[clamp(36px,6vw,84px)] leading-[0.9] tracking-[-0.05em] margin-0">
            The <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--ink)' }}>recent</span><br />
            shelf.
          </h2>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft max-w-[280px] md:text-right">
          Tilt-on-hover. Click any card to explore the project.
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-12 gap-6">
        {projects.map((proj, idx) => (
          <motion.a
            key={idx}
            href={proj.link}
            target={proj.link !== '#' ? '_blank' : undefined}
            rel={proj.link !== '#' ? 'noopener noreferrer' : undefined}
            whileHover={{ y: -6, x: -4, rotate: -0.8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 15 }}
            className={`${proj.spanClass} group block relative cursor-pointer`}
            data-cursor-label={proj.link !== '#' ? 'click' : 'view'}
          >
            {/* Sketchy Frame wrapper */}
            <div className="sketchy-border rounded-[18px] p-3.5 bg-paper transition-all duration-300 group-hover:shadow-[8px_8px_0px_var(--ink)]">
              {/* Picture Placeholder */}
              <div 
                className="w-full aspect-[16/10] rounded-[10px] relative overflow-hidden border border-ink/20"
                style={proj.phStyle}
              >
                {/* Overlay details */}
                <div className="absolute left-3.5 top-3.5 bg-paper border border-ink px-3 py-1.5 rounded-full font-mono text-[9px] uppercase tracking-[0.14em] text-ink font-semibold">
                  {proj.tag} · {proj.yr}
                </div>

                {proj.link !== '#' && (
                  <div className="absolute right-3.5 top-3.5 w-8 h-8 bg-paper border border-ink rounded-full flex justify-center items-center font-bold text-sm shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <ExternalLink size={12} className="text-ink" />
                  </div>
                )}
              </div>

              {/* Meta details */}
              <div className="flex justify-between items-end mt-4 px-1 select-none">
                <h3 className="font-sans font-black text-[22px] md:text-[26px] tracking-[-0.035em] leading-none text-ink group-hover:text-lime-deep transition-colors duration-300">
                  {proj.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft select-none">
                  {proj.client}
                </span>
              </div>

              {/* Description */}
              <p className="mt-2.5 px-1 text-[13px] md:text-[14px] leading-[1.5] text-ink-soft opacity-85 select-none">
                {proj.desc}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
