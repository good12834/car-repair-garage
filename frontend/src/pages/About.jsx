import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const team = [
  {
    name: 'Mike Johnson',
    role: 'Master Technician',
    exp: '12 years',
    spec: 'Engine & Transmission',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    cert: 'ASE Master',
  },
  {
    name: 'Sarah Davis',
    role: 'Brake Specialist',
    exp: '8 years',
    spec: 'Brake & Safety Systems',
    img: 'https://plus.unsplash.com/premium_photo-1683140869229-0fff71b52d00?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8',
    cert: 'ASE Certified',
  },
  {
    name: 'Tom Wilson',
    role: 'Service Manager',
    exp: '10 years',
    spec: 'Operations & Quality',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    cert: 'BBB Accredited',
  },
]

const values = [
  {
    title: 'Quality First',
    body: 'We never compromise on parts or workmanship. Every repair meets our strict internal standards before your keys are returned.',
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    title: 'Transparency',
    body: 'Honest pricing, clear timelines, and no hidden fees. You approve every job before we start — always.',
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
      </svg>
    ),
  },
  {
    title: 'Customer Care',
    body: 'Your safety and satisfaction drive every decision we make — from the service bay to the billing counter.',
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    ),
  },
  {
    title: 'Excellence',
    body: 'We invest in ongoing training and the latest diagnostic technology to stay ahead of the industry.',
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
  },
]

const certs = [
  { label: 'ASE', sub: 'Certified' },
  { label: 'BBB', sub: 'Accredited' },
  { label: '15+', sub: 'Years' },
  { label: '12K+', sub: 'Repairs' },
]

const About = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--abt-black)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

        :root {
          --abt-black: #0a0a0b;
          --abt-charcoal: #141416;
          --abt-iron: #1e1e22;
          --abt-muted: #3a3a42;
          --abt-silver: #8a8a9a;
          --abt-light: #c8c8d4;
          --abt-white: #f4f4f6;
          --abt-amber: #e8810a;
          --abt-amber-hot: #f59e0b;
          --abt-red: #c0392b;
          --abt-border: rgba(255,255,255,0.07);
          --abt-glow: rgba(232,129,10,0.1);
        }

        .abt-page { font-family: 'DM Sans', sans-serif; }
        .abt-syne { font-family: 'Syne', sans-serif; }

        /* ── HERO ── */
        .abt-hero {
          background: var(--abt-charcoal);
          border-bottom: 1px solid var(--abt-border);
          padding: 100px 0 80px;
          position: relative; overflow: hidden;
        }
        .abt-hero::before {
          content: '';
          position: absolute;
          top: -40%; right: -10%;
          width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232,129,10,0.07) 0%, transparent 70%);
          pointer-events: none;
        }
        .abt-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: center;
        }
        .abt-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--abt-amber); margin-bottom: 20px;
          display: flex; align-items: center; gap: 12px;
        }
        .abt-eyebrow::before { content: ''; width: 24px; height: 1px; background: var(--abt-amber); }
        .abt-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(44px, 6vw, 72px);
          font-weight: 800; letter-spacing: -0.03em;
          color: var(--abt-white); line-height: 1.0;
          margin-bottom: 24px;
        }
        .abt-hero-title span { color: var(--abt-amber); }
        .abt-hero-body {
          font-size: 15px; font-weight: 300;
          color: var(--abt-silver); line-height: 1.8;
          margin-bottom: 32px;
        }
        .abt-hero-imgs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto auto;
          gap: 8px;
        }
        .abt-hero-img {
          border-radius: 4px; overflow: hidden;
          position: relative;
        }
        .abt-hero-img img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          filter: brightness(0.75) saturate(0.85);
          transition: filter 0.3s ease;
        }
        .abt-hero-img:hover img { filter: brightness(0.9) saturate(1); }
        .abt-hero-img-tall { grid-row: span 2; }
        .abt-hero-img-tall img { height: 100%; min-height: 360px; }
        .abt-hero-img-short img { height: 200px; }

        /* Cert badges */
        .abt-certs {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 1px; border: 1px solid var(--abt-border); border-radius: 4px;
          overflow: hidden; background: var(--abt-border);
          margin-top: 40px;
        }
        .abt-cert {
          background: var(--abt-iron);
          padding: 20px 0; text-align: center;
        }
        .abt-cert-val {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 800;
          color: var(--abt-amber); letter-spacing: -0.02em;
        }
        .abt-cert-sub {
          font-size: 10px; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--abt-muted);
          margin-top: 3px;
          font-family: 'Syne', sans-serif; font-weight: 600;
        }

        /* Section wrapper */
        .abt-wrap {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
        }
        .abt-section-label {
          font-family: 'Syne', sans-serif;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--abt-amber); margin-bottom: 14px;
          display: flex; align-items: center; gap: 12px;
        }
        .abt-section-label::before { content: ''; width: 24px; height: 1px; background: var(--abt-amber); }
        .abt-section-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(30px, 4vw, 48px);
          font-weight: 800; letter-spacing: -0.03em;
          color: var(--abt-white); line-height: 1.05;
        }
        .abt-section-heading span { color: var(--abt-amber); }

        /* ── STORY ── */
        .abt-story {
          padding: 100px 0;
          background: var(--abt-black);
          border-bottom: 1px solid var(--abt-border);
        }
        .abt-story-layout {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: start;
        }
        .abt-story-body {
          font-size: 14px; line-height: 1.9; color: var(--abt-silver);
          margin-top: 8px;
        }
        .abt-story-body + .abt-story-body { margin-top: 18px; }
        .abt-timeline {
          display: flex; flex-direction: column; gap: 0;
          margin-top: 48px;
        }
        .abt-timeline-item {
          display: grid;
          grid-template-columns: 56px 1fr;
          gap: 20px;
          padding: 24px 0;
          border-bottom: 1px solid var(--abt-border);
          position: relative;
        }
        .abt-timeline-item:last-child { border-bottom: none; }
        .abt-timeline-year {
          font-family: 'Syne', sans-serif;
          font-size: 12px; font-weight: 800;
          color: var(--abt-amber); letter-spacing: 0.04em;
          padding-top: 2px;
        }
        .abt-timeline-label {
          font-family: 'Syne', sans-serif;
          font-size: 13px; font-weight: 700;
          color: var(--abt-white); margin-bottom: 4px;
        }
        .abt-timeline-desc {
          font-size: 13px; color: var(--abt-silver); line-height: 1.6;
        }
        .abt-story-img-stack {
          position: relative;
        }
        .abt-story-img-main {
          width: 100%; border-radius: 4px; overflow: hidden;
          aspect-ratio: 4/3;
        }
        .abt-story-img-main img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          filter: brightness(0.75) saturate(0.85);
        }
        .abt-story-img-inset {
          position: absolute;
          bottom: -24px; right: -24px;
          width: 55%; border-radius: 4px; overflow: hidden;
          border: 3px solid var(--abt-black);
          aspect-ratio: 4/3;
        }
        .abt-story-img-inset img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          filter: brightness(0.75) saturate(0.85);
        }
        .abt-story-img-caption {
          margin-top: 48px;
          background: var(--abt-iron);
          border: 1px solid var(--abt-border);
          border-radius: 4px; padding: 20px 24px;
          display: flex; align-items: center; gap: 14px;
        }
        .abt-caption-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #22c55e; flex-shrink: 0;
          box-shadow: 0 0 8px rgba(34,197,94,0.5);
          animation: abtPulse 2s infinite;
        }
        @keyframes abtPulse {
          0%,100% { opacity: 1; } 50% { opacity: 0.4; }
        }
        .abt-caption-text {
          font-family: 'Syne', sans-serif;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.06em; color: var(--abt-light);
        }
        .abt-caption-sub {
          font-size: 11px; color: var(--abt-muted); margin-top: 2px;
        }

        /* ── TEAM ── */
        .abt-team {
          padding: 100px 0;
          background: var(--abt-charcoal);
          border-bottom: 1px solid var(--abt-border);
        }
        .abt-team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          border: 1px solid var(--abt-border); border-radius: 6px;
          overflow: hidden; background: var(--abt-border);
          margin-top: 48px;
        }
        .abt-team-card {
          background: var(--abt-iron);
          padding: 0;
          position: relative; overflow: hidden;
          transition: background 0.2s ease;
        }
        .abt-team-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--abt-amber), var(--abt-red));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease;
        }
        .abt-team-card:hover { background: var(--abt-charcoal); }
        .abt-team-card:hover::before { transform: scaleX(1); }
        .abt-team-photo {
          width: 100%; aspect-ratio: 3/2; overflow: hidden;
          position: relative;
        }
        .abt-team-photo img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          object-position: top;
          filter: brightness(0.7) saturate(0.8);
          transition: filter 0.3s ease, transform 0.4s ease;
        }
        .abt-team-card:hover .abt-team-photo img {
          filter: brightness(0.8) saturate(1);
          transform: scale(1.03);
        }
        .abt-team-photo-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, var(--abt-iron) 0%, transparent 60%);
        }
        .abt-team-body { padding: 28px 28px 32px; }
        .abt-team-cert {
          display: inline-block;
          font-family: 'Syne', sans-serif;
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--abt-amber); background: var(--abt-glow);
          border: 1px solid rgba(232,129,10,0.25);
          border-radius: 2px; padding: 3px 8px;
          margin-bottom: 10px;
        }
        .abt-team-name {
          font-family: 'Syne', sans-serif;
          font-size: 17px; font-weight: 800;
          color: var(--abt-white); letter-spacing: -0.01em;
          margin-bottom: 3px;
        }
        .abt-team-role {
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--abt-amber); margin-bottom: 14px;
        }
        .abt-team-meta {
          display: flex; gap: 16px; flex-wrap: wrap;
        }
        .abt-team-meta-item {
          font-size: 12px; color: var(--abt-silver);
          display: flex; align-items: center; gap: 6px;
        }
        .abt-team-meta-dot {
          width: 4px; height: 4px; border-radius: 50%;
          background: var(--abt-muted); flex-shrink: 0;
        }

        /* ── VALUES ── */
        .abt-values {
          padding: 100px 0;
          background: var(--abt-black);
          border-bottom: 1px solid var(--abt-border);
        }
        .abt-values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          border: 1px solid var(--abt-border); border-radius: 6px;
          overflow: hidden; background: var(--abt-border);
          margin-top: 48px;
        }
        .abt-value-card {
          background: var(--abt-charcoal);
          padding: 36px 28px;
          position: relative; overflow: hidden;
          transition: background 0.2s ease;
        }
        .abt-value-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--abt-amber), var(--abt-red));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease;
        }
        .abt-value-card:hover { background: var(--abt-iron); }
        .abt-value-card:hover::before { transform: scaleX(1); }
        .abt-value-icon {
          width: 44px; height: 44px;
          border: 1px solid var(--abt-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--abt-amber); margin-bottom: 20px;
          transition: all 0.2s ease;
        }
        .abt-value-card:hover .abt-value-icon {
          border-color: var(--abt-amber); background: var(--abt-glow);
        }
        .abt-value-title {
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 700;
          color: var(--abt-white); margin-bottom: 10px;
        }
        .abt-value-body {
          font-size: 13px; line-height: 1.7; color: var(--abt-silver);
        }

        /* ── CTA ── */
        .abt-cta {
          padding: 100px 0;
          background: var(--abt-iron);
          position: relative; overflow: hidden;
        }
        .abt-cta::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(232,129,10,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .abt-cta-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr auto;
          align-items: center; gap: 60px;
        }
        .abt-cta-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(30px, 4vw, 48px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--abt-white); line-height: 1.05;
          margin-bottom: 14px;
        }
        .abt-cta-heading span { color: var(--abt-amber); }
        .abt-cta-sub {
          font-size: 15px; color: var(--abt-silver); font-weight: 300; line-height: 1.7;
        }
        .abt-cta-actions { display: flex; gap: 12px; flex-wrap: wrap; flex-shrink: 0; }
        .abt-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--abt-black); text-decoration: none;
          background: linear-gradient(135deg, var(--abt-amber-hot), var(--abt-amber));
          border: none; padding: 14px 26px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.25s ease; box-shadow: 0 0 20px rgba(232,129,10,0.2);
          white-space: nowrap;
        }
        .abt-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(232,129,10,0.35); }
        .abt-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--abt-light); text-decoration: none;
          background: none; border: 1px solid var(--abt-muted); padding: 14px 26px;
          border-radius: 3px; cursor: pointer; white-space: nowrap;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.2s ease;
        }
        .abt-btn-ghost:hover { border-color: var(--abt-light); color: var(--abt-white); background: rgba(255,255,255,0.04); }

        /* Responsive */
        @media (max-width: 1024px) {
          .abt-hero-inner { grid-template-columns: 1fr; gap: 48px; }
          .abt-story-layout { grid-template-columns: 1fr; gap: 48px; }
          .abt-story-img-inset { display: none; }
          .abt-team-grid { grid-template-columns: 1fr 1fr; }
          .abt-values-grid { grid-template-columns: 1fr 1fr; }
          .abt-cta-inner { grid-template-columns: 1fr; gap: 32px; }
        }
        @media (max-width: 640px) {
          .abt-hero { padding: 72px 0 56px; }
          .abt-hero-inner, .abt-wrap, .abt-cta-inner { padding: 0 24px; }
          .abt-team-grid { grid-template-columns: 1fr; }
          .abt-values-grid { grid-template-columns: 1fr; }
          .abt-certs { grid-template-columns: repeat(2, 1fr); }
          .abt-hero-imgs { grid-template-columns: 1fr; }
          .abt-hero-img-tall { grid-row: auto; }
          .abt-hero-img-tall img { min-height: 220px; }
          .abt-hero-img-short img { height: 160px; }
        }
      `}</style>

      <Navbar />
      <main style={{ flex: 1 }} className="abt-page">

        {/* ── HERO ── */}
        <section className="abt-hero">
          <div className="abt-hero-inner">
            <div>
              <div className="abt-eyebrow">Our Story</div>
              <h1 className="abt-hero-title">
                Built on<br /><span>Honest</span><br />Craftsmanship
              </h1>
              <p className="abt-hero-body">
                Since 2010, Car Repair Garage has grown from a small family shop into a full-service automotive centre trusted by over 12,000 customers. Our philosophy has never changed: fix it right, explain it clearly, stand behind the work.
              </p>

              <div className="abt-certs">
                {certs.map(({ label, sub }) => (
                  <div key={label} className="abt-cert">
                    <div className="abt-cert-val">{label}</div>
                    <div className="abt-cert-sub">{sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="abt-hero-imgs">
              <div className="abt-hero-img abt-hero-img-tall">
                <img
                  src="https://plus.unsplash.com/premium_photo-1676998430919-4cfea1bbf372?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8"
                  alt="Workshop interior"
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div className="abt-hero-img abt-hero-img-short">
                  <img
                    src="https://plus.unsplash.com/premium_photo-1661911771890-e4e1894f544e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D"
                    alt="Mechanic at work"
                  />
                </div>
                <div className="abt-hero-img abt-hero-img-short">
                  <img
                    src="https://images.unsplash.com/photo-1579740914100-e4caa9d8e824?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM3fHx8ZW58MHx8fHx8"
                    alt="Modern workshop equipment"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── OUR STORY ── */}
        <section className="abt-story">
          <div className="abt-wrap">
            <div className="abt-story-layout">
              <div>
                <div className="abt-section-label">Background</div>
                <h2 className="abt-section-heading" style={{ marginBottom: '28px' }}>
                  Fifteen Years<br />in the <span>Making</span>
                </h2>
                <p className="abt-story-body">
                  Founded in 2010, Car Repair Garage started with two bays, three staff, and one commitment: treat every customer's vehicle with the same care you'd give your own.
                </p>
                <p className="abt-story-body">
                  Today we operate eight bays with a team of fourteen certified technicians. The tooling is more advanced and the team is larger — but the commitment hasn't changed by a single word.
                </p>
                <p className="abt-story-body">
                  We use only OEM-grade parts, publish our pricing upfront, and back every job with a written warranty. No surprises. No upsells you didn't ask for.
                </p>

                <div className="abt-timeline">
                  {[
                    { year: '2010', title: 'Founded', desc: 'Opened our first two-bay workshop on Main Street.' },
                    { year: '2015', title: 'ASE Certified', desc: 'Full team achieved ASE Master Technician status.' },
                    { year: '2018', title: 'Expansion', desc: 'Moved to current 8-bay facility with modern diagnostic equipment.' },
                    { year: '2024', title: 'Today', desc: 'Serving 12,000+ customers with a 4.9-star average rating.' },
                  ].map(({ year, title, desc }) => (
                    <div key={year} className="abt-timeline-item">
                      <div className="abt-timeline-year">{year}</div>
                      <div>
                        <div className="abt-timeline-label">{title}</div>
                        <div className="abt-timeline-desc">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ position: 'relative', paddingBottom: '48px' }}>
                <div className="abt-story-img-stack">
                  <div className="abt-story-img-main">
                    <img
                      src="https://images.unsplash.com/photo-1732885787638-db5ae05bb707?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fFdvcmtzaG9wJTIwaW50ZXJpb3J8ZW58MHx8MHx8fDA%3D"
                      alt="Workshop interior"
                    />
                  </div>
                  <div className="abt-story-img-inset">
                    <img
                      src="https://plus.unsplash.com/premium_photo-1661963543792-231709b8fedc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8"
                      alt="Mechanic at work"
                    />
                  </div>
                </div>
                <div className="abt-story-img-caption">
                  <div className="abt-caption-dot" />
                  <div>
                    <div className="abt-caption-text">8 Bays — Fully Operational</div>
                    <div className="abt-caption-sub">14 certified technicians on staff</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TEAM ── */}
        <section className="abt-team">
          <div className="abt-wrap">
            <div className="abt-section-label">The People</div>
            <h2 className="abt-section-heading">Meet the <span>Team</span></h2>
            <div className="abt-team-grid">
              {team.map((m) => (
                <div key={m.name} className="abt-team-card">
                  <div className="abt-team-photo">
                    <img src={m.img} alt={m.name} />
                    <div className="abt-team-photo-overlay" />
                  </div>
                  <div className="abt-team-body">
                    <div className="abt-team-cert">{m.cert}</div>
                    <div className="abt-team-name">{m.name}</div>
                    <div className="abt-team-role">{m.role}</div>
                    <div className="abt-team-meta">
                      <span className="abt-team-meta-item">
                        <span className="abt-team-meta-dot" />
                        {m.exp} experience
                      </span>
                      <span className="abt-team-meta-item">
                        <span className="abt-team-meta-dot" />
                        {m.spec}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── VALUES ── */}
        <section className="abt-values">
          <div className="abt-wrap">
            <div className="abt-section-label">What Drives Us</div>
            <h2 className="abt-section-heading">Our <span>Values</span></h2>
            <div className="abt-values-grid">
              {values.map((v) => (
                <div key={v.title} className="abt-value-card">
                  <div className="abt-value-icon">{v.icon}</div>
                  <div className="abt-value-title">{v.title}</div>
                  <p className="abt-value-body">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="abt-cta">
          <div className="abt-cta-inner">
            <div>
              <div className="abt-section-label" style={{ marginBottom: '14px' }}>Get Started</div>
              <h2 className="abt-cta-heading">
                Ready to Experience<br /><span>Quality Service?</span>
              </h2>
              <p className="abt-cta-sub">
                Join thousands of satisfied customers. Same-day appointments available for most services.
              </p>
            </div>
            <div className="abt-cta-actions">
              <a href="/booking" className="abt-btn-primary">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Book Appointment
              </a>
              <a href="tel:+15551234567" className="abt-btn-ghost">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                Call Us
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}

export default About