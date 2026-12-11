import React, { useEffect, useRef, useState } from 'react'
import {
  profile, photos, cvFile, reelUrl, about, services, cases, contentTypes,
  process, tools,
} from './data.js'
import { brandIcons } from './icons.jsx'

// Instagram reel embed — streams from Instagram, nothing downloaded.
function ReelEmbed({ url = reelUrl, className = '' }) {
  const src = url.replace(/\/?(\?.*)?$/, '/') + 'embed'
  return (
    <div className={`reel ${className}`}>
      <iframe
        src={src}
        title="Instagram reel"
        loading="lazy"
        scrolling="no"
        allow="encrypted-media; clipboard-write"
      />
      <a className="reel-fallback" href={url} target="_blank" rel="noreferrer">View reel on Instagram ↗</a>
    </div>
  )
}

function Slot({ k, h, ratio = 'r45', img, light, className = '' }) {
  return (
    <div className={`slot ${ratio} ${light ? 'light' : ''} ${className}`}>
      {img ? <img src={img} alt={k} /> : (
        <div className="meta">
          <div className="k">{k}</div>
          <div className="h">{h}</div>
        </div>
      )}
    </div>
  )
}

const NAV_LINKS = [
  ['About', '#about'], ['Services', '#services'], ['Work', '#work'],
  ['Process', '#process'], ['CV', '#cv'], ['Contact', '#contact'],
]

function Nav() {
  const [s, setS] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setS(window.scrollY > 40)
    window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc)
  }, [open])
  const first = profile.name.split(' ')[0]
  return (
    <>
      <nav className={`nav ${s ? 'scrolled' : ''}`}>
        <div className="rail nav-row">
          <div className="nav-mark">{first}</div>
          <div className="nav-links">
            {NAV_LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
          </div>
          <button
            className={`nav-toggle ${open ? 'open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`nav-overlay ${open ? 'show' : ''}`} onClick={() => setOpen(false)} aria-hidden={!open}>
        <nav className="nav-overlay-links" onClick={(e) => e.stopPropagation()}>
          {NAV_LINKS.map(([t, h], i) => (
            <a key={h} href={h} style={{ transitionDelay: `${0.05 + i * 0.05}s` }} onClick={() => setOpen(false)}>{t}</a>
          ))}
        </nav>
      </div>
    </>
  )
}

function Hero() {
  const [a, b] = [profile.name.split(' ')[0], profile.name.split(' ').slice(1).join(' ')]
  return (
    <header className="hero" id="top">
      <div className="rail hero-grid">
        <div>
          <p className="hero-id">Social media manager &amp; creative strategist — based in {profile.location.split('·').pop().trim()}</p>
          <h1>
            <span className="ln"><span>{a}</span></span>
            <span className="ln"><span>{b}</span></span>
          </h1>
          <p className="deck">
            I help beauty, fragrance and lifestyle brands say something worth
            stopping for — from <b>strategy</b> through to the <b>scroll</b>.
          </p>
          <div className="hero-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g,'')}`}>{profile.phone}</a>
          </div>
        </div>
        <div className="hero-portrait photo">
          <img src={photos.hero} alt="Favour" />
          <span className="stamp">Favour</span>
        </div>
      </div>
      <div className="rail"><span className="hero-scroll">Scroll ↓</span></div>
    </header>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="rail">
        <div className="about-top">
          <div>
            <span className="cue">about</span>
            <p className="lead about-lead" style={{ marginTop: 24 }}>
              I&rsquo;m Favour — a creative drawn to the place where <em>good ideas
              meet intentional execution</em>.
            </p>
          </div>
          <div className="about-body">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
        <figure className="quote">
          <div className="quote-text">
            <span className="mark">&ldquo;</span>
            <blockquote>{about.philosophy}</blockquote>
            <figcaption>Favour&rsquo;s philosophy</figcaption>
          </div>
          <div className="quote-photo photo"><img src={photos.about} alt="Favour" /></div>
        </figure>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services" id="services">
      <div className="rail">
        <div className="services-head">
          <div>
            <span className="cue">what I do</span>
            <h2 className="h-lg" style={{ marginTop: 18 }}>A full-service hand on social, end to end.</h2>
          </div>
          <p>Strategy and planning, creation and direction, community and growth — the whole content engine for a brand.</p>
        </div>
        <div className="svc-list">
          {services.map((s) => (
            <div className="row" key={s}>
              <span className="dot" />
              <h3>{s}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BrandShowcase({ active, setActive, focus }) {
  const tabs = useRef([])
  const touch = useRef(null)
  const go = (n) => setActive((n + cases.length) % cases.length)
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault(); const n = (active + 1) % cases.length; setActive(n); tabs.current[n]?.focus()
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault(); const n = (active - 1 + cases.length) % cases.length; setActive(n); tabs.current[n]?.focus()
    }
  }
  const onTouchStart = (e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY } }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x, dy = t.clientY - touch.current.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(active + (dx < 0 ? 1 : -1))
    touch.current = null
  }
  return (
    <section className="showcase" id="work">
      <div className="rail">
        <span className="cue">brands I&rsquo;ve worked with</span>

        <div className="sc-names" role="tablist" aria-label="Brands worked with" onKeyDown={onKey}>
          {cases.map((c, i) => (
            <button
              key={c.index}
              ref={(el) => (tabs.current[i] = el)}
              role="tab"
              id={`brand-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`brand-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              className={`tab ${i === 1 ? 'two' : ''} ${active === i ? 'on' : ''}`}
              onClick={() => setActive(i)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="sc-note">
          Two brands in beauty, fragrance and gifting, grown through content, campaigns and community.{' '}
          <span className="hint hint-desktop">Tap a name to switch.</span>
          <span className="hint hint-mobile">Tap a name or swipe to switch.</span>
        </p>

        <div className="sc-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {cases.map((c, i) => {
            const pos = i === active ? 'on' : (i < active ? 'left' : 'right')
            return (
              <div
                key={c.index}
                role="tabpanel"
                id={`brand-panel-${i}`}
                aria-labelledby={`brand-tab-${i}`}
                aria-hidden={active !== i}
                className={`sc-panel ${pos}`}
              >
                <div className="case-wrap">
                  <div>
                    <div className="case-kicker">Case study {c.index}</div>
                    <div className="case-name">{c.name}</div>
                    <div className="case-sector">{c.tag}</div>
                    <p className="case-brand">{c.brand}</p>
                  </div>
                  <div>
                    <div className="case-sub">What I did</div>
                    <ul className="case-contrib">
                      {c.contributions.map((x, k) => <li key={k}>{x}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="case-reels">
                  <div className="case-sub">Selected reels</div>
                  <div className="reel-grid">
                    {c.reels.map((r, k) => (
                      <figure
                        className={`reel-item ${focus && focus.brand === i && r.type.includes(focus.match) ? 'glow' : ''}`}
                        id={`reel-${i}-${k}`}
                        key={k}
                      >
                        <ReelEmbed url={r.url} />
                        <figcaption>{r.type}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
                <div className="case-reels">
                  <div className="case-sub">Graphics</div>
                  <div className="gfx-grid">
                    {(c.graphics.length ? c.graphics : [0, 1, 2, 3]).map((g, k) => (
                      <Slot key={k} k="Campaign graphic" h={`Add to public/work for ${c.name}`} ratio="r45" img={c.graphics.length ? g : ''} />
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Portfolio({ pick }) {
  return (
    <section className="portfolio">
      <div className="rail">
        <div className="pf-head">
          <div>
            <span className="cue">the range</span>
            <h2 className="h-lg" style={{ marginTop: 18 }}>Four kinds of content, one voice.</h2>
          </div>
          <p>Each format does a different job for the brand. Jump to where it shows up.</p>
        </div>
        <div className="pf-types">
          {contentTypes.map((c) => (
            <div className="pf-type" key={c.t}>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <div className="pf-links">
                {c.brands.map((i) => (
                  <button key={i} onClick={() => pick(i, c.m)}>See it in {cases[i].name}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="process" id="process">
      <div className="rail">
        <div className="proc-top">
          <div>
            <span className="cue">how I work</span>
            <h2 className="h-lg" style={{ marginTop: 18 }}>Six steps, every time.</h2>
          </div>
          <p className="q">&ldquo;Every piece of content should have a reason to exist. My process combines research, strategy and creativity so that what a brand puts out isn&rsquo;t just visually appealing, but intentional.&rdquo;</p>
        </div>
        <div className="proc-list">
          {process.map((p) => (
            <div className="proc-row" key={p.num}>
              <div className="num">{p.num}</div>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Tools() {
  return (
    <section className="tools">
      <div className="rail">
        <span className="cue" style={{ justifyContent: 'center' }}>my toolkit</span>
        <h2 className="h-lg">Everything I create with.</h2>
        <p className="sub">Editing, design and the platforms I build for.</p>
        <div className="bag-stage">
          {tools.map((t) => {
            const Ico = brandIcons[t.nm]
            return (
              <div className="app" key={t.nm}>
                <span className="ic">{Ico ? <Ico /> : t.nm}</span>
                <span className="nm">{t.nm}</span>
              </div>
            )
          })}
          <svg className="bag-svg" viewBox="0 0 520 440" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bask" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#e3c89a" /><stop offset="1" stopColor="#b2853f" />
              </linearGradient>
              <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f3ead9" /><stop offset="1" stopColor="#d8b985" />
              </linearGradient>
            </defs>
            <path d="M150 240 C150 150 370 150 370 240" stroke="#c7a368" strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.92"/>
            <path d="M118 258 h284 l-30 150 a20 20 0 0 1 -20 16 H168 a20 20 0 0 1 -20 -16 Z" fill="url(#bask)"/>
            <ellipse cx="260" cy="258" rx="146" ry="28" fill="url(#rim)"/>
            <ellipse cx="260" cy="258" rx="146" ry="28" fill="none" stroke="#9c6f3a" strokeWidth="2" opacity="0.5"/>
            {[300,332,364,396].map((y,i)=>(<path key={i} d={`M${140+i*5} ${y} q120 22 ${240-i*10} 0`} stroke="#90652f" strokeWidth="3" opacity="0.32" fill="none"/>))}
            {[175,218,261,304,347].map((x,i)=>(<line key={i} x1={x} y1="272" x2={x+(x-260)*0.2} y2="420" stroke="#90652f" strokeWidth="2" opacity="0.28"/>))}
          </svg>
        </div>
      </div>
    </section>
  )
}

function CV() {
  return (
    <section className="cv" id="cv">
      <div className="rail cv-grid">
        <div>
          <span className="cue">résumé</span>
          <h2 className="h-lg" style={{ marginTop: 18 }}>The full CV.</h2>
          <p className="cv-lead">Experience, skills and education on one page — view it here or take a copy.</p>
          <div className="cv-actions">
            <a className="btn" href={cvFile} target="_blank" rel="noreferrer">View CV</a>
            <a className="btn ghost" href={cvFile} download>Download PDF</a>
          </div>
        </div>
        <div className="cv-preview">
          <iframe title={`${profile.name} CV`} src={`${cvFile}#view=FitH&toolbar=0`} />
          <a className="cv-preview-tap" href={cvFile} target="_blank" rel="noreferrer">Tap to open the CV ↗</a>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="rail contact-grid">
        <div>
          <h2 className="big">Let&rsquo;s make something <em>memorable</em>.</h2>
          <p className="contact-lead">Open to social media management, content and creative-strategy roles and collaborations.</p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g,'')}`}>{profile.phone}</a>
          </div>
          <div className="socials">
            <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={profile.tiktok} target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
        <div className="contact-photo photo"><img src={photos.contact} alt="Favour" /></div>
      </div>
      <div className="rail">
        <div className="foot">
          <span className="m">{profile.name}</span>
          <span>Social media manager &amp; creative strategist, {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [brand, setBrand] = useState(0)
  const [focus, setFocus] = useState(null)
  const timer = useRef(null)
  // Jump to a brand's reels and light up the ones of a given type.
  const pick = (i, match) => {
    clearTimeout(timer.current)
    const switching = i !== brand
    setBrand(i)
    setFocus(null)
    const go = () => {
      const k = cases[i].reels.findIndex((r) => r.type.includes(match))
      const el = document.getElementById(`reel-${i}-${k}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setFocus({ brand: i, match })
      timer.current = setTimeout(() => setFocus(null), 6000)
    }
    setTimeout(go, switching ? 650 : 60)
  }
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services />
      <BrandShowcase active={brand} setActive={setBrand} focus={focus} />
      <Portfolio pick={pick} />
      <Process />
      <Tools />
      <CV />
      <Contact />
    </>
  )
}
