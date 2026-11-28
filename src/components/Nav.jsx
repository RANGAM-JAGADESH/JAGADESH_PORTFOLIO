import { useEffect, useRef, useState } from 'react'
import { gsap, goTo } from '../lib/motion'
import { profile } from '../data'

const links = [['About', '#about'], ['Work', '#work'], ['Explore Me', '#explore'], ['Journey', '#journey'], ['Toolbox', '#skills'], ['Milestones', '#milestones']]
const sections = links.map(([, h]) => h.slice(1)).concat('contact')

/**
 * The bar follows you down the page: it tucks away while you scroll down,
 * slides back when you scroll up, turns to frosted glass once you leave the
 * top, and a coral line slides under the section you are reading.
 */
export default function Nav({ ready }) {
  const ref = useRef(null)
  const strip = useRef(null)
  const ink = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const openRef = useRef(false)
  openRef.current = open

  // entrance
  useEffect(() => { if (ready) gsap.from(ref.current, { y: -90, opacity: 0, duration: 1.1, delay: 0.3 }) }, [ready])

  // scroll behaviour: hide on the way down, show on the way up, track the active section
  useEffect(() => {
    let last = scrollY
    let hidden = false
    const onScroll = () => {
      const y = scrollY
      setScrolled(y > 40)
      if (!openRef.current) {
        if (y > last + 6 && y > 180 && !hidden) { hidden = true; gsap.to(ref.current, { yPercent: -150, duration: 0.55, ease: 'power3.inOut', overwrite: 'auto' }) }
        else if ((y < last - 6 || y < 120) && hidden) { hidden = false; gsap.to(ref.current, { yPercent: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' }) }
      }
      last = y
      let cur = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) cur = id
      }
      setActive((a) => (a === cur ? a : cur))
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // slide the coral line to the active link
  useEffect(() => {
    const a = strip.current?.querySelector(`a[href="#${active}"]`)
    if (!a) { gsap.to(ink.current, { opacity: 0, duration: 0.3 }); return }
    gsap.to(ink.current, { x: a.offsetLeft, width: a.offsetWidth, opacity: 1, duration: 0.55, ease: 'power3.out' })
  }, [active])

  const go = (e, h) => { e.preventDefault(); setOpen(false); goTo(h) }
  return (
    <header className={`nav ${open ? 'is-open' : ''} ${scrolled ? 'is-scrolled' : ''}`} ref={ref}>
      <a href="#top" className="nav-brand" onClick={(e) => go(e, '#top')}>
        <span>{profile.brand}<em>.</em></span>
      </a>
      <nav className="nav-links" aria-label="Primary" ref={strip}>
        {links.map(([l, h]) => <a key={h} href={h} className={active === h.slice(1) ? 'is-active' : ''} onClick={(e) => go(e, h)}>{l}</a>)}
        <i className="nav-ink" ref={ink} aria-hidden="true" />
      </nav>
      <a href="#contact" className="btn btn-coral nav-cta" onClick={(e) => go(e, '#contact')}>Let’s chat</a>
      <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu"><i /><i /></button>
      <div className="nav-sheet">
        {links.concat([['Contact', '#contact']]).map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>)}
      </div>
    </header>
  )
}
