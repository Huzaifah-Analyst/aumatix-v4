import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Work from './components/Work'
import Process from './components/Process'
import Contact from './components/Contact'

export default function App() {
  const cursorRef = useRef(null)
  const [cursorBig, setCursorBig] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y

    const onMouseMove = (e) => {
      tx = e.clientX
      ty = e.clientY
    }

    window.addEventListener('mousemove', onMouseMove)

    let animId
    const tick = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      if (cursor) {
        cursor.style.left = `${x}px`
        cursor.style.top = `${y}px`
      }
      animId = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  useEffect(() => {
    const handleMouseEnter = (e) => {
      const target = e.target.closest('a, button, .magnetic-target, [role="button"]')
      if (target) {
        setCursorBig(true)
        const label = target.getAttribute('data-cursor-label') || 
                      (target.classList.contains('drag-blob') ? 'drag' : 
                      (target.tagName === 'A' || target.tagName === 'BUTTON' ? 'click' : 'view'))
        setCursorLabel(label)
      }
    }

    const handleMouseLeave = (e) => {
      const target = e.target.closest('a, button, .magnetic-target, [role="button"]')
      if (target) {
        setCursorBig(false)
        setCursorLabel('')
      }
    }

    document.addEventListener('mouseover', handleMouseEnter)
    document.addEventListener('mouseout', handleMouseLeave)

    return () => {
      document.removeEventListener('mouseover', handleMouseEnter)
      document.removeEventListener('mouseout', handleMouseLeave)
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-paper text-ink overflow-hidden pb-10 selection:bg-lime selection:text-ink">
      {/* Custom Cursor */}
      <div 
        ref={cursorRef}
        className={`custom-cursor hidden lg:block ${cursorBig ? 'big' : ''}`}
        data-label={cursorLabel}
      />

      {/* Fixed Navigation */}
      <Header />

      {/* Main Layout Container */}
      <main className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8 space-y-24 md:space-y-32">
        <Hero />
        <Services />
        <Work />
        <Process />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="w-full mt-24 border-t border-rule bg-ink text-paper py-8 px-4 md:px-8 text-center text-xs tracking-widest font-mono uppercase select-none">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span>© Aumatix Solutions 2026 · Pakistan</span>
          <span>Made in Pakistan with Electric Personality · v2.4</span>
        </div>
      </footer>
    </div>
  )
}
