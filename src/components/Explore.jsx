import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { explore } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'

/** "Explore me": a page that sends visitors to the deployed Digital Me site. */
export default function Explore() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.ex-photo', { y: 80, rotate: 0, opacity: 0, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: root.current, start: 'top 72%' } })
    gsap.from('.ex-copy > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1.1, scrollTrigger: { trigger: '.ex-copy', start: 'top 80%' } })
    gsap.to('.ex-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.ex-title', start: 'top 80%' } })
  }, { scope: root })

  return (
    <section className="explore section tint" id="explore" ref={root}>
      <Wave />
      <div className="wrap ex-grid">
        <figure className="ex-photo">
          <img src={explore.photo} alt={explore.photoAlt} loading="lazy" />
          <figcaption className="hand">{explore.caption}</figcaption>
        </figure>
        <div className="ex-copy">
          <span className="pill">{explore.kicker}</span>
          <h2 className="h2 ex-title">Explore <span className="hl">me<Squiggle /></span></h2>
          <p className="lead">{explore.text}</p>
          <div className="ex-actions">
            <a className="btn btn-red" href={explore.url} target="_blank" rel="noopener noreferrer">{explore.button} <span>↗</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
