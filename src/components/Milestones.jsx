import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { certifications } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'
import Brand from './Brand'

/** Certificate wall: internships, certifications and workshops. */
export default function Milestones() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.utils.toArray('.squiggle path', root.current).forEach((p) =>
      gsap.to(p, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: p, start: 'top 85%' } }))
    gsap.from('.cert-frame', { y: 50, rotate: (i) => (i % 2 ? 8 : -8), opacity: 0, stagger: 0.06, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.ms-wall', start: 'top 85%' } })
  }, { scope: root })

  return (
    <section className="milestones section" id="milestones" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="sec-head center">
          <span className="pill">Milestones</span>
          <h2 className="h2">Certificate <span className="hl">wall<Squiggle /></span></h2>
        </div>
        <div className="ms-wall">
          {certifications.map(([t, by, brand], i) => (
            <figure className="cert-frame" key={t} style={{ '--r': `${[-2, 1.5, -1, 2][i % 4]}deg` }}>
              <span className="cert-border">
                <span className="cert-logo">{brand ? <Brand name={brand} size={30} /> : <span className="cert-glyph" aria-hidden="true">✦</span>}</span>
                <b>{t}</b>
                <span className="cert-by">{by}</span>
                <span className="cert-seal">✓</span>
              </span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
