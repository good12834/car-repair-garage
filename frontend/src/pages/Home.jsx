import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slideFading, setSlideFading] = useState(false)
  const heroRef = useRef(null)

  const heroSlides = [
    {
      image: '',

      label: 'Engine Repair',
      title: 'Engineered\nto Perform',
      sub: 'Expert diagnostics and precision repair by certified technicians.',
    },
    {
      image: 'https://plus.unsplash.com/premium_photo-1661373058906-4747dac37521?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzOHx8fGVufDB8fHx8fA%3D%3D',
      label: 'Brake Service',
      title: 'Safety\nFirst, Always',
      sub: 'Certified brake specialists — because stopping matters.',
    },
    {
      image: 'https://plus.unsplash.com/premium_photo-1661411128818-08593b7738ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQ1fHxtYWludGVuYW5jZXxlbnwwfHwwfHx8MA%3D%3D',
      label: 'Maintenance',
      title: 'Running\nSmooth, Long',
      sub: 'Scheduled maintenance that keeps your investment protected.',
    },
  ]

  const services = [
    {
      name: 'Oil Change',
      description: 'Full synthetic oil and filter replacement with multi-point inspection.',
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
        </svg>
      ),
    },
    {
      name: 'Brake Repair',
      description: 'Pad replacement, rotor resurfacing, and hydraulic inspection for total safety.',
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
      ),
    },
    {
      name: 'Engine Diagnostic',
      description: 'Comprehensive OBD scanning and performance analysis with full report.',
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
        </svg>
      ),
    },
    {
      name: 'Tire Service',
      description: 'Rotation, balancing, alignment, and new tire fitting for all vehicles.',
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" strokeWidth="1.8"/>
          <circle cx="12" cy="12" r="3" strokeWidth="1.8"/>
          <path strokeLinecap="round" strokeWidth="1.8" d="M12 3v3M12 18v3M3 12h3M18 12h3"/>
        </svg>
      ),
    },
  ]

  const stats = [
    { value: '12K+', label: 'Vehicles Serviced' },
    { value: '18 yr', label: 'In Business' },
    { value: '4.9★', label: 'Average Rating' },
    { value: '100%', label: 'Satisfaction Guaranteed' },
  ]

  const pillars = [
    {
      title: 'Certified Experts',
      body: 'ASE-certified technicians trained on the latest automotive systems and diagnostics.',
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
        </svg>
      ),
    },
    {
      title: 'Quick Turnaround',
      body: 'Efficient service processes designed to minimize downtime without cutting corners.',
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
    },
    {
      title: 'Guaranteed Work',
      body: 'Every repair backed by a comprehensive parts and labour warranty — no exceptions.',
      icon: (
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
    },
  ]

  const testimonials = [
    { initials: 'JD', name: 'John Doe', role: 'Regular Customer', quote: 'Diagnosed and fixed my transmission in under a day. Transparent pricing and zero surprises.' },
    { initials: 'SM', name: 'Sarah Miller', role: 'Fleet Manager', quote: 'We bring our entire company fleet here. Professional, fast, and always honest about what actually needs doing.' },
    { initials: 'MR', name: 'Mike Rodriguez', role: 'Car Enthusiast', quote: 'Saved me hundreds by resurfacing my rotors instead of upselling replacements. These guys are the real deal.' },
  ]

  const gallery = [
    { img: 'https://plus.unsplash.com/premium_photo-1682126117799-064f3f7a034e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RW5naW5lJTIwRGlhZ25vc3RpY3N8ZW58MHx8MHx8fDA%3D', label: 'Engine Diagnostics' },
    { img: 'https://plus.unsplash.com/premium_photo-1661962719848-63deca77e93b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fEJyYWtlJTIwU2VydmljZXxlbnwwfHwwfHx8MA%3D%3D', label: 'Brake Service' },
    { img: 'https://images.unsplash.com/photo-1623220947698-aa5d3e1218ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VHJhbnNtaXNzaW9uJTIwUmVidWlsZHxlbnwwfHwwfHx8MA%3D%3D', label: 'Transmission Rebuild' },
    { img: 'https://plus.unsplash.com/premium_photo-1661911925011-f130432243ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ1fHx8ZW58MHx8fHx8', label: 'Routine Maintenance' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideFading(true)
      setTimeout(() => {
        setCurrentSlide((p) => (p + 1) % heroSlides.length)
        setSlideFading(false)
      }, 400)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const goToSlide = (i) => {
    setSlideFading(true)
    setTimeout(() => { setCurrentSlide(i); setSlideFading(false) }, 300)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#0a0a0b' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

        :root {
          --amber: #e8810a;
          --amber-hot: #f59e0b;
          --red: #c0392b;
          --black: #0a0a0b;
          --charcoal: #141416;
          --iron: #1e1e22;
          --muted: #3a3a42;
          --silver: #8a8a9a;
          --light: #c8c8d4;
          --white: #f4f4f6;
          --border: rgba(255,255,255,0.07);
          --glow: rgba(232,129,10,0.12);
        }

        .pg { font-family: 'DM Sans', sans-serif; }
        .syne { font-family: 'Syne', sans-serif; }

        /* ── HERO ── */
        .hero { position: relative; height: 100vh; min-height: 600px; overflow: hidden; }
        .hero-slide {
          position: absolute; inset: 0;
          transition: opacity 0.6s ease;
        }
        .hero-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(105deg, rgba(10,10,11,0.88) 40%, rgba(10,10,11,0.4) 100%);
        }
        .hero-content {
          position: absolute; inset: 0; z-index: 10;
          display: flex; flex-direction: column; justify-content: center;
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          padding-top: 60px;
        }

        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 700; letter-spacing: 0.18em;
          text-transform: uppercase; color: var(--amber);
          margin-bottom: 24px;
        }
        .hero-eyebrow-line { width: 32px; height: 1px; background: var(--amber); }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(52px, 8vw, 96px);
          font-weight: 800;
          line-height: 1.0;
          letter-spacing: -0.03em;
          color: var(--white);
          white-space: pre-line;
          margin-bottom: 24px;
        }
        .hero-title span { color: var(--amber); }

        .hero-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px; font-weight: 300;
          color: var(--silver);
          max-width: 420px; line-height: 1.7;
          margin-bottom: 44px;
        }

        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }

        .btn-primary-hero {
          font-family: 'Syne', sans-serif;
          font-weight: 700; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--black); text-decoration: none;
          background: linear-gradient(135deg, var(--amber-hot), var(--amber));
          border: none; padding: 14px 28px;
          border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.25s ease;
          box-shadow: 0 0 24px rgba(232,129,10,0.25);
        }
        .btn-primary-hero:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(232,129,10,0.4);
        }

        .btn-ghost-hero {
          font-family: 'Syne', sans-serif;
          font-weight: 600; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--light); text-decoration: none;
          background: none;
          border: 1px solid rgba(255,255,255,0.2);
          padding: 14px 28px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.25s ease;
        }
        .btn-ghost-hero:hover {
          border-color: rgba(255,255,255,0.6);
          color: var(--white);
          background: rgba(255,255,255,0.05);
        }

        /* Slide nav */
        .hero-nav {
          position: absolute; bottom: 40px; left: 40px; z-index: 20;
          display: flex; align-items: center; gap: 12px;
        }
        .slide-dot {
          height: 2px; border: none; cursor: pointer;
          background: rgba(255,255,255,0.25); border-radius: 1px;
          transition: all 0.3s ease; padding: 0;
        }
        .slide-dot.active { background: var(--amber); width: 32px; }
        .slide-dot:not(.active) { width: 16px; }

        /* Scroll cue */
        .scroll-cue {
          position: absolute; bottom: 40px; right: 40px; z-index: 20;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          color: var(--muted);
          font-family: 'Syne', sans-serif; font-size: 10px;
          letter-spacing: 0.14em; text-transform: uppercase;
          writing-mode: vertical-rl;
          cursor: pointer;
          transition: color 0.2s;
        }
        .scroll-cue:hover { color: var(--amber); }
        .scroll-cue-line {
          width: 1px; height: 48px;
          background: linear-gradient(to bottom, var(--muted), transparent);
          animation: scrollPulse 2s ease infinite;
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        /* ── STATS BAR ── */
        .stats-bar {
          background: var(--iron);
          border-bottom: 1px solid var(--border);
        }
        .stats-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: repeat(4, 1fr);
        }
        .stat-item {
          padding: 28px 0;
          border-right: 1px solid var(--border);
          text-align: center;
        }
        .stat-item:last-child { border-right: none; }
        .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 28px; font-weight: 800;
          color: var(--amber); letter-spacing: -0.02em;
        }
        .stat-label {
          font-size: 11px; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--muted);
          margin-top: 4px;
          font-family: 'Syne', sans-serif; font-weight: 600;
        }

        /* ── SECTION COMMON ── */
        .section-wrap {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
        }
        .section-label {
          font-family: 'Syne', sans-serif;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--amber); margin-bottom: 14px;
          display: flex; align-items: center; gap: 12px;
        }
        .section-label::before {
          content: ''; width: 24px; height: 1px; background: var(--amber);
        }
        .section-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 800; letter-spacing: -0.03em;
          color: var(--white); line-height: 1.05;
        }
        .section-heading span { color: var(--amber); }
        .section-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px; color: var(--silver);
          font-weight: 300; line-height: 1.7;
          max-width: 480px;
        }

        /* ── SERVICES ── */
        .services-section {
          padding: 100px 0;
          background: var(--black);
          border-bottom: 1px solid var(--border);
        }
        .services-header {
          display: flex; justify-content: space-between;
          align-items: flex-end; margin-bottom: 56px; gap: 32px;
          flex-wrap: wrap;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          border: 1px solid var(--border);
          border-radius: 6px; overflow: hidden;
          background: var(--border);
        }
        .service-card {
          background: var(--charcoal);
          padding: 36px 28px;
          transition: background 0.2s ease;
          position: relative; overflow: hidden;
          cursor: default;
        }
        .service-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--amber), var(--red));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease;
        }
        .service-card:hover { background: var(--iron); }
        .service-card:hover::before { transform: scaleX(1); }
        .service-icon {
          width: 44px; height: 44px;
          border: 1px solid var(--muted);
          border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--amber); margin-bottom: 20px;
          transition: all 0.2s ease;
        }
        .service-card:hover .service-icon {
          border-color: var(--amber);
          background: var(--glow);
        }
        .service-name {
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 700;
          color: var(--white); margin-bottom: 10px;
        }
        .service-desc {
          font-size: 13px; line-height: 1.7;
          color: var(--silver);
        }

        /* ── WHY CHOOSE US ── */
        .pillars-section {
          padding: 100px 0;
          background: var(--charcoal);
          border-bottom: 1px solid var(--border);
        }
        .pillars-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: center;
        }
        .pillar-items { display: flex; flex-direction: column; gap: 0; }
        .pillar-item {
          display: flex; gap: 20px;
          padding: 28px 0;
          border-bottom: 1px solid var(--border);
        }
        .pillar-item:first-child { padding-top: 0; }
        .pillar-item:last-child { border-bottom: none; padding-bottom: 0; }
        .pillar-icon-wrap {
          width: 40px; height: 40px; flex-shrink: 0;
          border: 1px solid var(--muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--amber); margin-top: 2px;
        }
        .pillar-title {
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 700;
          color: var(--white); margin-bottom: 8px;
        }
        .pillar-body {
          font-size: 13px; line-height: 1.7; color: var(--silver);
        }
        .pillars-visual {
          position: relative; border-radius: 6px; overflow: hidden;
          aspect-ratio: 4/5;
        }
        .pillars-visual img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          filter: brightness(0.7) contrast(1.1);
        }
        .pillars-visual-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(10,10,11,0.8) 0%, transparent 60%);
        }
        .pillars-visual-tag {
          position: absolute; bottom: 24px; left: 24px; right: 24px;
          background: rgba(14,14,18,0.9);
          border: 1px solid var(--border);
          backdrop-filter: blur(12px);
          border-radius: 4px; padding: 16px 20px;
          display: flex; align-items: center; gap: 14px;
        }
        .pillars-visual-tag-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #22c55e; flex-shrink: 0;
          box-shadow: 0 0 8px rgba(34,197,94,0.5);
          animation: pulse 2s infinite;
        }
        .pillars-visual-tag-text {
          font-family: 'Syne', sans-serif;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.06em; color: var(--light);
        }
        .pillars-visual-tag-sub {
          font-size: 11px; color: var(--muted); margin-top: 2px;
        }

        /* ── TESTIMONIALS ── */
        .testimonials-section {
          padding: 100px 0;
          background: var(--black);
          border-bottom: 1px solid var(--border);
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          border: 1px solid var(--border); border-radius: 6px;
          overflow: hidden; background: var(--border);
          margin-top: 56px;
        }
        .testimonial-card {
          background: var(--charcoal);
          padding: 40px 32px;
          position: relative; overflow: hidden;
        }
        .testimonial-card::after {
          content: '"'; position: absolute;
          top: 16px; right: 24px;
          font-family: 'Syne', sans-serif;
          font-size: 80px; font-weight: 800;
          color: var(--border); line-height: 1;
          pointer-events: none;
        }
        .testimonial-stars {
          display: flex; gap: 3px; margin-bottom: 20px;
        }
        .star {
          width: 12px; height: 12px; fill: var(--amber);
          flex-shrink: 0;
        }
        .testimonial-quote {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-style: italic;
          line-height: 1.8; color: var(--light);
          margin-bottom: 28px;
        }
        .testimonial-author {
          display: flex; align-items: center; gap: 12px;
          border-top: 1px solid var(--border); padding-top: 20px;
        }
        .testimonial-avatar {
          width: 34px; height: 34px; border-radius: 3px;
          background: linear-gradient(135deg, var(--amber), var(--red));
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 800;
          color: var(--black); flex-shrink: 0;
        }
        .testimonial-name {
          font-family: 'Syne', sans-serif;
          font-size: 13px; font-weight: 700; color: var(--white);
        }
        .testimonial-role { font-size: 11px; color: var(--muted); margin-top: 1px; }

        /* ── GALLERY ── */
        .gallery-section {
          padding: 100px 0;
          background: var(--charcoal);
          border-bottom: 1px solid var(--border);
        }
        .gallery-header {
          display: flex; justify-content: space-between;
          align-items: flex-end; margin-bottom: 40px; gap: 24px; flex-wrap: wrap;
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        .gallery-item {
          position: relative; overflow: hidden;
          border-radius: 4px; aspect-ratio: 3/4;
          cursor: pointer;
        }
        .gallery-item img {
          width: 100%; height: 100%; object-fit: cover;
          display: block;
          transition: transform 0.5s ease, filter 0.3s ease;
          filter: brightness(0.75) saturate(0.8);
        }
        .gallery-item:hover img {
          transform: scale(1.06);
          filter: brightness(0.55) saturate(1);
        }
        .gallery-item-label {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          justify-content: flex-end; padding: 20px;
          background: linear-gradient(to top, rgba(10,10,11,0.85) 0%, transparent 55%);
        }
        .gallery-item-tag {
          font-family: 'Syne', sans-serif;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--amber); margin-bottom: 4px;
        }
        .gallery-item-name {
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 700;
          color: var(--white);
        }

        /* ── CTA ── */
        .cta-section {
          padding: 100px 0;
          background: var(--iron);
          position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(232,129,10,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr auto;
          align-items: center; gap: 60px;
        }
        .cta-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(32px, 4vw, 52px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--white);
          line-height: 1.05; margin-bottom: 16px;
        }
        .cta-sub {
          font-size: 15px; color: var(--silver);
          font-weight: 300; line-height: 1.7; max-width: 460px;
        }
        .cta-actions { display: flex; gap: 12px; flex-shrink: 0; flex-wrap: wrap; }

        .btn-cta-primary {
          font-family: 'Syne', sans-serif;
          font-weight: 700; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--black); text-decoration: none;
          background: linear-gradient(135deg, var(--amber-hot), var(--amber));
          border: none; padding: 14px 26px; border-radius: 3px;
          cursor: pointer; white-space: nowrap;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.25s ease;
          box-shadow: 0 0 20px rgba(232,129,10,0.2);
        }
        .btn-cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(232,129,10,0.35);
        }
        .btn-cta-ghost {
          font-family: 'Syne', sans-serif;
          font-weight: 600; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--light); text-decoration: none;
          background: none;
          border: 1px solid var(--muted); padding: 14px 26px;
          border-radius: 3px; cursor: pointer; white-space: nowrap;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.2s ease;
        }
        .btn-cta-ghost:hover {
          border-color: var(--light); color: var(--white);
          background: rgba(255,255,255,0.04);
        }

        /* Link-button */
        .link-btn {
          font-family: 'Syne', sans-serif;
          font-weight: 600; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--light); text-decoration: none;
          background: none;
          border: 1px solid var(--muted); padding: 11px 22px;
          border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease;
        }
        .link-btn:hover { border-color: var(--amber); color: var(--amber); }

        /* Responsive */
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
          .pillars-layout { grid-template-columns: 1fr; gap: 48px; }
          .pillars-visual { aspect-ratio: 16/7; max-height: 320px; }
          .testimonials-grid { grid-template-columns: 1fr; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr); }
          .gallery-item { aspect-ratio: 4/3; }
          .cta-inner { grid-template-columns: 1fr; gap: 32px; }
          .stats-inner { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr; }
          .hero-content { padding: 0 24px; padding-top: 40px; }
          .section-wrap { padding: 0 24px; }
          .stats-inner { padding: 0 24px; }
          .gallery-grid { grid-template-columns: 1fr; }
          .cta-inner { padding: 0 24px; }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>

      <Navbar />

      <main style={{ flex: 1 }} className="pg">

        {/* ── HERO ── */}
        <section className="hero" ref={heroRef}>
          {heroSlides.map((slide, i) => (
            <div key={i} className="hero-slide" style={{ opacity: i === currentSlide && !slideFading ? 1 : 0 }}>
              <img src={slide.image} alt={slide.title} />
              <div className="hero-overlay" />
            </div>
          ))}

          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              {heroSlides[currentSlide].label}
            </div>
            <h1 className="hero-title">
              {heroSlides[currentSlide].title.split('\n').map((line, i) => (
                <span key={i}>{i === 1 ? <span style={{ color: 'var(--amber)' }}>{line}</span> : line}<br /></span>
              ))}
            </h1>
            <p className="hero-sub">{heroSlides[currentSlide].sub}</p>
            <div className="hero-actions">
              <Link to="/booking" className="btn-primary-hero">
                Book Appointment
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/services" className="btn-ghost-hero">
                Our Services
              </Link>
            </div>
          </div>

          <div className="hero-nav">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                className={`slide-dot${i === currentSlide ? ' active' : ''}`}
                onClick={() => goToSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            className="scroll-cue"
            onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Scroll down"
          >
            <span className="scroll-cue-line" />
            Scroll
          </button>
        </section>

        {/* ── STATS BAR ── */}
        <div id="stats" className="stats-bar">
          <div className="stats-inner">
            {stats.map(({ value, label }) => (
              <div key={label} className="stat-item">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SERVICES ── */}
        <section id="services" className="services-section">
          <div className="section-wrap">
            <div className="services-header">
              <div>
                <div className="section-label">What We Do</div>
                <h2 className="section-heading">Core <span>Services</span></h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '12px' }}>
                <p className="section-sub">Comprehensive automotive care for every make and model.</p>
                <Link to="/services" className="link-btn" style={{ alignSelf: 'flex-start' }}>
                  All Services
                  <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>

            <div className="services-grid">
              {services.map((s) => (
                <div key={s.name} className="service-card">
                  <div className="service-icon">{s.icon}</div>
                  <div className="service-name">{s.name}</div>
                  <p className="service-desc">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ── */}
        <section className="pillars-section">
          <div className="section-wrap">
            <div className="pillars-layout">
              <div>
                <div className="section-label">Why CRG</div>
                <h2 className="section-heading" style={{ marginBottom: '48px' }}>
                  Built on <span>Trust</span>
                </h2>
                <div className="pillar-items">
                  {pillars.map((p) => (
                    <div key={p.title} className="pillar-item">
                      <div className="pillar-icon-wrap">{p.icon}</div>
                      <div>
                        <div className="pillar-title">{p.title}</div>
                        <p className="pillar-body">{p.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pillars-visual">
                <img
                  src="https://images.unsplash.com/photo-1654741711253-068b8d67161b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D"
                  alt="Technician at work"
                />
                <div className="pillars-visual-overlay" />
                <div className="pillars-visual-tag">
                  <div className="pillars-visual-tag-dot" />
                  <div>
                    <div className="pillars-visual-tag-text">Bay 3 — Active Service</div>
                    <div className="pillars-visual-tag-sub">Engine diagnostic in progress</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="testimonials-section">
          <div className="section-wrap">
            <div className="section-label">Customer Stories</div>
            <h2 className="section-heading">Trusted by <span>Thousands</span></h2>
            <div className="testimonials-grid">
              {testimonials.map((t) => (
                <div key={t.name} className="testimonial-card">
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="star" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="testimonial-quote">"{t.quote}"</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.initials}</div>
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GALLERY ── */}
        <section className="gallery-section">
          <div className="section-wrap">
            <div className="gallery-header">
              <div>
                <div className="section-label">Portfolio</div>
                <h2 className="section-heading">Our <span>Work</span></h2>
              </div>
              <Link to="/gallery" className="link-btn">
                Full Gallery
                <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
            <div className="gallery-grid">
              {gallery.map(({ img, label }, i) => (
                <div key={i} className="gallery-item">
                  <img src={img} alt={label} />
                  <div className="gallery-item-label">
                    <div className="gallery-item-tag">Recent Work</div>
                    <div className="gallery-item-name">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-section">
          <div className="cta-inner">
            <div>
              <div className="section-label" style={{ marginBottom: '14px' }}>Get in Touch</div>
              <h2 className="cta-heading">Ready to Book<br /><span style={{ color: 'var(--amber)' }}>Your Service?</span></h2>
              <p className="cta-sub">
                Free diagnostics with every booking. Same-day appointments available for most services.
              </p>
            </div>
            <div className="cta-actions">
              <a href="tel:+15551234567" className="btn-cta-primary">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                Call Now
              </a>
              <Link to="/booking" className="btn-cta-ghost">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Schedule Online
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}

export default Home