import { useEffect, useState } from 'react'

export default function Header() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const d = new Date()
      const hh = String(d.getUTCHours()).padStart(2, '0')
      const mm = String(d.getUTCMinutes()).padStart(2, '0')
      setTime(`${hh}:${mm} UTC`)
    }
    updateTime()
    const interval = setInterval(updateTime, 1000 * 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <nav className="fixed top-5 left-4 right-4 md:left-8 md:right-8 z-50 flex justify-between items-center font-mono text-[11px] uppercase tracking-[0.14em] text-paper mix-blend-difference select-none">
      {/* Logo */}
      <a href="#" className="font-sans font-extrabold text-[20px] tracking-[-0.04em] text-paper normal-case">
        aumatix<span className="text-lime">.</span>
      </a>

      {/* Nav Links */}
      <div className="hidden sm:flex items-center gap-4">
        {[
          ['Services', '#services'],
          ['Work', '#work'],
          ['Process', '#process'],
          ['Talk', '#contact']
        ].map(([label, href]) => (
          <a 
            key={label}
            href={href}
            className="px-3.5 py-1.5 rounded-full border border-transparent hover:border-lime hover:bg-lime hover:text-ink hover:mix-blend-normal transition-all duration-300"
          >
            {label}
          </a>
        ))}
      </div>

      {/* Clock */}
      <div className="flex items-center gap-3.5 text-paper">
        <span className="w-2 h-2 rounded-full bg-lime animate-ping" />
        <span>{time || '--:-- UTC'}</span>
        <span className="hidden md:inline text-ink-soft">·</span>
        <span className="hidden md:inline">KHI</span>
      </div>
    </nav>
  )
}
