import React, { useState, useEffect, useCallback } from 'react';
import heroImage from '../assets/construction-hero.png';
import heroImage2 from '../assets/construction-Image2.png';
import heroImage3 from '../assets/construction-image3.png';

/* ─── Inline CSS Injection ───────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Barlow:wght@400;500;600&display=swap');

  
  /* ── Slide Background ─────────────────────────────────── */
  .hero-slide {
    position: absolute; inset: 0; z-index: 0;
    transition: opacity 1.4s cubic-bezier(.4,0,.2,1);
    will-change: opacity;
  }
  .hero-slide img {
    width: 100%; height: 100%; object-fit: cover; object-position: center 30%;
    display: block;
  }
  .hero-slide.active { opacity: 1; }
  .hero-slide.inactive { opacity: 0; pointer-events: none; }

  /* Ken-Burns only on active slide */
  .hero-slide.active img {
    animation: kenBurns 10s ease-in-out forwards;
  }
  @keyframes kenBurns {
    from { transform: scale(1.06) translateX(0); }
    to   { transform: scale(1.00) translateX(-1%); }
  }

  /* ── Overlays ─────────────────────────────────────────── */
  .hero-overlay-gradient {
    position: absolute; inset: 0; z-index: 1;
    background: linear-gradient(
      100deg,
      rgba(10,10,10,0.97) 0%,
      rgba(10,10,10,0.82) 42%,
      rgba(10,10,10,0.38) 72%,
      rgba(10,10,10,0.18) 100%
    );
  }
  .hero-overlay-bottom {
    position: absolute; inset-x: 0; bottom: 0; z-index: 1;
    height: 180px;
    background: linear-gradient(to top, var(--dark) 0%, transparent 100%);
  }
  .hero-overlay-top {
    position: absolute; inset-x: 0; top: 0; z-index: 1;
    height: 120px;
    background: linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%);
  }

  /* ── Hero Wrapper ─────────────────────────────────────── */
  .hero-section {
    position: relative;
    min-height: 100vh;
    height: 100vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    background: var(--dark);
  }

  /* ── Navbar ───────────────────────────────────────────── */
  .hero-nav {
    position: relative; z-index: 10;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 48px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    background: rgba(10,10,10,0.55);
    backdrop-filter: blur(14px);
  }
  .hero-nav-logo {
    display: flex; align-items: center; gap: 12px;
    text-decoration: none;
  }
  .hero-nav-logo-icon {
    width: 40px; height: 40px;
    background: var(--gold);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900; font-size: 20px;
    color: #000; flex-shrink: 0;
  }
  .hero-nav-logo-name {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 700; font-size: 1.25rem;
    letter-spacing: 0.04em; color: #fff;
  }
  .hero-nav-logo-name span { color: var(--gold); }
  .hero-nav-links {
    display: flex; align-items: center; gap: 6px; list-style: none;
  }
  .hero-nav-links a {
    color: rgba(255,255,255,0.72); text-decoration: none;
    font-size: 0.875rem; font-weight: 500; letter-spacing: 0.04em;
    padding: 8px 16px; border-radius: 6px;
    transition: color .2s, background .2s;
  }
  .hero-nav-links a:hover { color: #fff; background: rgba(255,255,255,0.07); }
  .hero-nav-cta {
    display: flex; align-items: center; gap: 8px;
    padding: 11px 26px; border-radius: 8px;
    background: var(--gold); color: #0a0a0a;
    font-weight: 700; font-size: 0.875rem; letter-spacing: 0.04em;
    border: none; cursor: pointer; text-decoration: none;
    transition: background .2s, transform .2s, box-shadow .2s;
    box-shadow: 0 12px 36px rgba(212,150,26,0.28);
  }
  .hero-nav-cta:hover { background: var(--gold-light); transform: translateY(-2px); }

  /* ── Content Grid ─────────────────────────────────────── */
  .hero-content {
    position: relative; z-index: 5;
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 420px;
    gap: 40px;
    align-items: center;
    max-width: 1360px;
    margin: 0 auto;
    padding: 0 48px 72px;
    width: 100%;
  }

  /* ── Left Column ─────────────────────────────────────── */
  .hero-left { display: flex; flex-direction: column; align-items: flex-start; gap: 0; }

  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    border: 1px solid rgba(212,150,26,0.38);
    background: rgba(212,150,26,0.10);
    border-radius: 6px;
    padding: 7px 16px;
    font-size: 0.7rem; font-weight: 700;
    letter-spacing: 0.22em; text-transform: uppercase;
    color: var(--gold-light);
    margin-bottom: 28px;
    margin-left: 38px;
    animation: fadeUp 0.7s ease both;
  }
  .hero-badge-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--gold-light);
    animation: pulse 2s ease infinite;
  }
  @keyframes pulse {
    0%,100% { opacity:1; transform:scale(1); }
    50%      { opacity:.55; transform:scale(1.3); }
  }

  .hero-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900;
    font-size: clamp(3.4rem, 7vw, 6.4rem);
    line-height: 0.92;
    letter-spacing: -0.01em;
    color: #fff;
    margin-bottom: 28px;
    margin-left: 38px;
    animation: fadeUp 0.7s 0.12s ease both;
    text-transform: uppercase;
  }
  .hero-title-accent { color: var(--gold-light); }

  .hero-desc {
    max-width: 520px;
    font-size: clamp(0.95rem, 1.4vw, 1.05rem);
    line-height: 1.78;
    color: rgba(255,255,255,0.65);
    margin-bottom: 45px;
    margin-left: 38px;
    animation: fadeUp 0.7s 0.24s ease both;
  }

  .hero-actions {
    display: flex; flex-wrap: wrap; gap: 14px;
    margin-bottom: 56px;
    animation: fadeUp 0.7s 0.34s ease both;
  }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 15px 32px; border-radius: 8px;
    background: var(--gold); color: #0a0a0a;
    font-weight: 700; font-size: 0.9rem; letter-spacing: 0.04em;
    border: none; cursor: pointer; text-decoration: none;
    transition: background .2s, transform .2s, box-shadow .2s;
    box-shadow: 0 16px 48px rgba(212,150,26,0.30);
  }
  .btn-primary:hover { background: var(--gold-light); transform: translateY(-3px); box-shadow: 0 20px 56px rgba(212,150,26,0.4); }
  .btn-secondary {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 32px; border-radius: 8px;
    border: 1px solid rgba(255,255,255,0.18);
    background: rgba(255,255,255,0.07);
    color: #fff; font-weight: 700; font-size: 0.9rem;
    cursor: pointer; text-decoration: none; letter-spacing: 0.04em;
    backdrop-filter: blur(8px);
    transition: border-color .2s, color .2s, transform .2s, background .2s;
  }
  .btn-secondary:hover {
    border-color: rgba(240,184,74,0.6); color: var(--gold-light);
    background: rgba(212,150,26,0.09); transform: translateY(-3px);
  }

  /* ── Stats ───────────────────────────────────────────── */
  .hero-stats {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 14px; width: 100%;
    animation: fadeUp 0.7s 0.44s ease both;
  }
  .hero-stat {
    border: 1px solid rgba(255,255,255,0.09);
    background: rgba(255,255,255,0.05);
    border-radius: 10px; padding: 20px 18px;
    backdrop-filter: blur(10px);
    transition: border-color .25s, background .25s, transform .25s;
  }
  .hero-stat:hover {
    border-color: rgba(212,150,26,0.35);
    background: rgba(212,150,26,0.07);
    transform: translateY(-3px);
  }
  .hero-stat-value {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900; font-size: 2.6rem; line-height: 1;
    color: var(--gold-light);
  }
  .hero-stat-label {
    margin-top: 6px; font-size: 0.67rem; font-weight: 600;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.48);
  }

  /* ── Right Column: Cards ─────────────────────────────── */
  .hero-right { display: flex; flex-direction: column; gap: 16px; }

  .hero-card {
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(14,14,14,0.82);
    border-radius: 12px; padding: 24px 26px;
    backdrop-filter: blur(18px);
    box-shadow: 0 24px 72px rgba(0,0,0,0.42);
    animation: fadeRight 0.7s ease both;
  }
  .hero-card:nth-child(2) { animation-delay: 0.15s; }
  .hero-card-label {
    font-size: 0.65rem; font-weight: 700; letter-spacing: 0.24em;
    text-transform: uppercase; color: var(--gold); margin-bottom: 14px;
  }
  .hero-card-main {
    display: flex; align-items: flex-end; gap: 12px; margin-bottom: 14px;
  }
  .hero-card-num {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900; font-size: 5rem; line-height: 1; color: #fff;
  }
  .hero-card-unit {
    font-size: 0.85rem; font-weight: 600; color: rgba(255,255,255,0.55);
    padding-bottom: 10px;
  }
  .hero-card-bar {
    height: 6px; border-radius: 99px; background: rgba(255,255,255,0.10); overflow: hidden;
    margin-bottom: 14px;
  }
  .hero-card-bar-fill {
    height: 100%; border-radius: 99px; background: var(--gold);
    transition: width 1.2s cubic-bezier(.4,0,.2,1);
    animation: barGrow 1.4s 0.5s cubic-bezier(.4,0,.2,1) both;
  }
  @keyframes barGrow { from { width: 0; } }
  .hero-card-desc {
    font-size: 0.85rem; line-height: 1.65; color: rgba(255,255,255,0.54);
  }

  /* Slide Indicators */
  .hero-slide-dots {
    position: absolute; bottom: 32px; right: 48px; z-index: 10;
    display: flex; gap: 8px; align-items: center;
  }
  .hero-dot {
    width: 8px; height: 8px; border-radius: 99px;
    background: rgba(255,255,255,0.28); cursor: pointer;
    transition: background .3s, width .3s;
    border: none;
  }
  .hero-dot.active { background: var(--gold); width: 26px; }

  /* Slide Counter */
  .hero-slide-counter {
    position: absolute; bottom: 32px; left: 48px; z-index: 10;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.8rem; font-weight: 700; letter-spacing: 0.15em;
    color: rgba(255,255,255,0.42);
   
    margin-left: 38px;
  }
  .hero-slide-counter span { color: var(--gold-light); font-size: 1.1rem; }

  /* Slide Nav Arrows */
  .hero-arrow {
    position: absolute; top: 50%; z-index: 10;
    transform: translateY(-50%);
    width: 46px; height: 46px; border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.16);
    background: rgba(14,14,14,0.55);
    backdrop-filter: blur(10px);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: border-color .2s, background .2s;
    color: rgba(255,255,255,0.7);
  }
  .hero-arrow:hover { border-color: var(--gold); color: var(--gold); background: rgba(212,150,26,0.12); }
  .hero-arrow-prev { left: 24px; }
  .hero-arrow-next { right: 24px; }

  /* ── Animations ───────────────────────────────────────── */
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(24px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes fadeRight {
    from { opacity:0; transform:translateX(24px); }
    to   { opacity:1; transform:translateX(0); }
  }

  /* ── Responsive ───────────────────────────────────────── */
  @media (max-width: 1100px) {
    .hero-content { grid-template-columns: 1fr; padding: 0 32px 80px; }
    .hero-right { display: grid; grid-template-columns: 1fr 1fr; }
    .hero-stats { grid-template-columns: repeat(3,1fr); }
    .hero-nav { padding: 18px 32px; }
    .hero-nav-links { display: none; }
  }
  @media (max-width: 680px) {
    .hero-nav { padding: 16px 20px; }
    .hero-content { padding: 0 20px 90px; gap: 28px; }
    .hero-right { grid-template-columns: 1fr; }
    .hero-stats { grid-template-columns: 1fr 1fr; gap: 10px; }
    .hero-title { font-size: clamp(2.8rem,13vw,4rem); }
    .hero-actions { flex-direction: column; }
    .btn-primary, .btn-secondary { justify-content: center; }
    .hero-slide-counter { display: none; }
    .hero-slide-dots { right: 20px; bottom: 20px; }
    .hero-arrow { display: none; }
  }
`;

/* ─── Slide Data ─────────────────────────────────────────── */
const SLIDES = [
  {
    id: 0,
    // Construction workers reviewing blueprints at a building site
    url: heroImage,
    alt: 'Construction workers reviewing blueprints',
  },
  {
    id: 1,
    // Modern high-rise building under construction
    url: heroImage2,
    alt: 'High-rise building under construction at sunset',
  },
   {
    id: 1,
    // Modern high-rise building under construction
    url: heroImage3,
    alt: 'High-rise building under construction at sunset',
  },
];

const STATS = [
  { value: '250+', label: 'Projects Delivered' },
  { value: '12+',  label: 'Years in Construction' },
  { value: '98%',  label: 'Client Satisfaction' },
];

/* ─── Component ──────────────────────────────────────────── */
export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => setCurrent(c => (c === 0 ? SLIDES.length - 1 : c - 1)), []);
  const next = useCallback(() => setCurrent(c => (c === SLIDES.length - 1 ? 0 : c + 1)), []);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <>
      <style>{css}</style>

      <section className="hero-section">

        {/* ── Background Slides ── */}
        {SLIDES.map((slide, i) => (
          <div key={slide.id} className={`hero-slide ${i === current ? 'active' : 'inactive'}`}>
            <img src={slide.url} alt={slide.alt} />
          </div>
        ))}

        {/* ── Overlays ── */}
        <div className="hero-overlay-gradient" />
        <div className="hero-overlay-top" />
        <div className="hero-overlay-bottom" />

        {/* ── Navbar ── */}
        <nav className="hero-nav">
          <a href="/" className="hero-nav-logo">
            <div className="hero-nav-logo-icon">B</div>
            <span className="hero-nav-logo-name">Build<span>Master</span></span>
          </a>
          <ul className="hero-nav-links">
            {['Home', 'Services', 'Projects', 'About', 'Contact'].map(l => (
              <li key={l}><a href={`/${l.toLowerCase()}`}>{l}</a></li>
            ))}
          </ul>
          <a href="/contact" className="hero-nav-cta">
            Get a Quote <ArrowRight />
          </a>
        </nav>

        {/* ── Main Content ── */}
        <div className="hero-content">

          {/* Left */}
          <div className="hero-left">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Trusted Construction Company
            </div>

            <h1 className="hero-title">
              Building<br />
              <span className="hero-title-accent">Better</span><br />
              Spaces
            </h1>

            <p className="hero-desc">
              Civil construction, renovation, interiors, and project management
              handled by one accountable team — from plan approval to final handover.
            </p>

            <div className="hero-actions">
              <a href="/projects" className="btn-primary">
                View Projects <ArrowRight />
              </a>
              <a href="/contact" className="btn-secondary">
                Book Consultation
              </a>
            </div>

            {/* <div className="hero-stats">
              {STATS.map(s => (
                <div key={s.label} className="hero-stat">
                  <div className="hero-stat-value">{s.value}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div> */}
          </div>

          {/* Right */}
          {/* <div className="hero-right"> */}
            {/* Card 1 */}
            {/* <div className="hero-card">
              <div className="hero-card-label">Currently Building</div>
              <div className="hero-card-main">
                <span className="hero-card-num">18</span>
                <span className="hero-card-unit">active sites</span>
              </div>
              <div className="hero-card-bar">
                <div className="hero-card-bar-fill" style={{ width: '72%' }} />
              </div>
              <p className="hero-card-desc">
                Weekly milestone tracking, vendor coordination, and site safety reporting.
              </p>
            </div> */}

            {/* Card 2 */}
            {/* <div className="hero-card">
              <div className="hero-card-label">On-Time Delivery</div>
              <div className="hero-card-main">
                <span className="hero-card-num">96</span>
                <span className="hero-card-unit">% on schedule</span>
              </div>
              <div className="hero-card-bar">
                <div className="hero-card-bar-fill" style={{ width: '96%' }} />
              </div>
              <p className="hero-card-desc">
                Strict project timelines with daily progress updates to every stakeholder.
              </p>
            </div> */}
          {/* </div> */}
        </div>

        {/* ── Slide Arrows ── */}
        <button className="hero-arrow hero-arrow-prev" onClick={prev} aria-label="Previous slide">
          <ArrowLeft />
        </button>
        <button className="hero-arrow hero-arrow-next" onClick={next} aria-label="Next slide">
          <ArrowRight />
        </button>

        {/* ── Slide Counter ── */}
        <div className="hero-slide-counter">
          <span>{String(current + 1).padStart(2,'0')}</span> / {String(SLIDES.length).padStart(2,'0')}
        </div>

        {/* ── Dot Indicators ── */}
        <div className="hero-slide-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </section>
    </>
  );
}

/* ─── Icon helpers ───────────────────────────────────────── */
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 5l7 7-7 7"/>
  </svg>
);

const ArrowLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M11 19l-7-7 7-7"/>
  </svg>
);