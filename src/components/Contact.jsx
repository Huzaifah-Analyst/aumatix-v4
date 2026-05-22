import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Inquiry submission failed')
      setSent(true)
      setForm({ name: '', email: '', service: '', message: '' })
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please write directly to huzaifahnaseer377@gmail.com')
    } finally {
      setLoading(false)
    }
  }

  const services = [
    "Website Design & Development",
    "AI Agent / Chatbot",
    "Business Automation",
    "Custom Bot Development",
    "ML / NLP Solution",
    "Lead Generation Tool",
    "Other"
  ]

  return (
    <section id="contact" className="relative bg-ink text-paper rounded-[36px] p-8 md:p-12 lg:p-16 border-2 border-ink overflow-hidden select-none">
      {/* Dynamic Floating Decorative Blob */}
      <div 
        className="absolute w-[340px] h-[340px] rounded-full bg-lime right-[-80px] bottom-[-80px] opacity-15 mix-blend-difference pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--lime) 0%, transparent 70%)',
        }}
      />

      {/* Massive Typo */}
      <h2 className="font-sans font-black text-[clamp(44px,8vw,120px)] leading-[0.84] tracking-[-0.05em] mb-12 select-none pointer-events-none">
        got a<br />
        <span className="text-lime">weird</span> idea?<br />
        <span className="text-transparent" style={{ WebkitTextStroke: '1.5px var(--paper)' }}>bring it.</span>
      </h2>

      {/* Direct email click */}
      <a 
        href="mailto:AumatixSolutions@gmail.com" 
        className="inline-flex items-center gap-4 bg-lime hover:bg-paper hover:text-ink text-ink px-8 py-5 rounded-full font-sans font-extrabold text-[20px] md:text-[24px] tracking-[-0.02em] transition-all duration-300 shadow-md hover:-translate-y-1 mb-16 select-none"
        data-cursor-label="click"
      >
        AumatixSolutions@gmail.com
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-7 h-7">
          <path d="M5 14h17M16 7l7 7-7 7"/>
        </svg>
      </a>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 pt-12 border-t border-paper/10 relative z-20">
        {/* Left column details */}
        <div className="lg:col-span-2 flex flex-col justify-between gap-8 select-none">
          <div className="space-y-6">
            <div>
              <b className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50 block mb-2">
                Studio
              </b>
              <p className="text-[14px] leading-[1.5] text-paper/80 font-mono">
                Aumatix Solutions Ltd.<br />
                Rawalpindi / Islamabad<br />
                Pakistan
              </p>
            </div>

            <div>
              <b className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50 block mb-2">
                Direct Channels
              </b>
              <div className="space-y-2">
                <a 
                  href="https://wa.me/923361510430" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="block text-[15px] font-sans font-bold text-paper hover:text-lime transition-colors"
                >
                  +92 336 151 0430 (WhatsApp)
                </a>
                <a 
                  href="https://www.fiverr.com/huzaifah273" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="block text-[15px] font-sans font-bold text-paper hover:text-lime transition-colors"
                >
                  fiverr.com/huzaifah273
                </a>
                <a 
                  href="https://www.upwork.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="block text-[15px] font-sans font-bold text-paper hover:text-lime transition-colors"
                >
                  upwork.com/aumatix
                </a>
              </div>
            </div>

            <div>
              <b className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50 block mb-2">
                Booking status
              </b>
              <p className="text-[14px] leading-[1.5] text-paper/80 font-mono">
                Booking Jul → Sep 2026<br />
                2 slots open, 1 for retainer.<br />
                Replies sent ≤ 24 hours.
              </p>
            </div>
          </div>

          {/* Core Trust checklist */}
          <div className="border border-paper/15 p-5 rounded-[18px] max-w-sm select-none">
            <h4 className="font-sans font-bold text-[16px] text-paper mb-3">Why Aumatix?</h4>
            <div className="space-y-2.5">
              {[
                "Zero obligations — free consultation",
                "Fully transparent upfront project quotes",
                "Verified Level 2 Fiverr agency credentials",
                "Pakistan-based, highly responsive globally",
                "Custom built in code — zero generic templates"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime mt-1.5 flex-shrink-0" />
                  <span className="text-[13px] text-paper/70 font-mono">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Interactive React Form */}
        <div className="lg:col-span-3">
          <div className="bg-[#12110e] border border-paper/15 p-6 md:p-8 rounded-[24px] shadow-lg">
            {sent ? (
              <div className="text-center py-12 select-none">
                <span className="text-5xl block mb-4">📬</span>
                <h3 className="font-sans font-black text-[26px] text-paper mb-2 tracking-tight">
                  Dispatch Filed!
                </h3>
                <p className="text-[14px] text-paper/70 font-mono">
                  Your project inquiry has been securely routed. We will reply within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60 mb-2">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Smith"
                      className="w-full px-4 py-3.5 rounded-[12px] text-sm bg-ink border border-paper/20 text-paper placeholder-paper/30 focus:border-lime focus:outline-none transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60 mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@company.com"
                      className="w-full px-4 py-3.5 rounded-[12px] text-sm bg-ink border border-paper/20 text-paper placeholder-paper/30 focus:border-lime focus:outline-none transition-colors font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60 mb-2">
                    Service Required
                  </label>
                  <select
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-[12px] text-sm bg-ink border border-paper/20 text-paper focus:border-lime focus:outline-none transition-colors font-mono cursor-pointer"
                  >
                    <option value="" className="text-paper/40 bg-ink">Select a service...</option>
                    {services.map((s, idx) => (
                      <option key={idx} value={s} className="text-paper bg-ink">{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60 mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="What do you want to build? Tell us your budget & timeline expectations."
                    className="w-full px-4 py-3.5 rounded-[12px] text-sm bg-ink border border-paper/20 text-paper placeholder-paper/30 focus:border-lime focus:outline-none transition-colors font-mono resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-[12px] bg-lime hover:bg-paper hover:text-ink text-ink font-sans font-black text-[16px] tracking-wider uppercase disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md flex items-center justify-center gap-2"
                >
                  {loading ? 'Routing Dispatch...' : 'Send Project Inquiry →'}
                </button>

                {error && (
                  <p className="text-xs text-center text-red-400 font-mono mt-2">{error}</p>
                )}

                <p className="text-[11px] text-center text-paper/40 font-mono leading-relaxed mt-2 select-none">
                  Fully verified routing · Free consultations · Zero commitments
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
