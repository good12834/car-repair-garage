import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const categories = [
  { id: 'all', label: 'All Photos' },
  { id: 'workshop', label: 'Workshop' },
  { id: 'tools', label: 'Equipment' },
  { id: 'work', label: 'Completed Work' },
  { id: 'team', label: 'Our Team' },
]
const galleryImages = [
  { id: 1, src: 'https://plus.unsplash.com/premium_photo-1661963333582-427bde8afe51?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YXV0byUyMHJlcGFpciUyMHNob3B8ZW58MHx8MHx8fDA%3D', category: 'workshop', title: 'Workshop Interior', description: 'Eight-bay facility with modern hydraulic lifts and diagnostic equipment.', span: 'wide' },
  { id: 2, src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'work', title: 'Engine Repair', description: 'Precision engine work performed by certified technicians.', span: 'normal' },
  { id: 3, src: 'https://images.unsplash.com/photo-1583126162406-643011b3f69f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG9vbHMlMjBEaWFnbm9zdGljJTIwU3RhdGlvbiUyMGdhcmFnZXxlbnwwfHwwfHx8MA%3D%3D', category: 'tools', title: 'Diagnostic Station', description: 'Computerised OBD scanning for accurate vehicle analysis.', span: 'normal' },
  { id: 4, src:'https://images.unsplash.com/photo-1620707044570-c0dc1576bedd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE2fHxCcmFrZSUyMFNlcnZpY2V8ZW58MHx8MHx8fDA%3D', category: 'work', title: 'Brake Service', description: 'Rotor resurfacing and pad replacement for safety-critical systems.', span: 'normal' },
  { id: 5, src: 'https://plus.unsplash.com/premium_photo-1677009834962-5bc50830ff2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFRvb2wlMjBPcmdhbmlzYXRpb24lMjBnYXJhZ2V8ZW58MHx8MHx8fDA%3D', category: 'tools', title: 'Tool Organisation', description: 'Professionally organised tool storage for efficiency and safety.', span: 'wide' },
  { id: 6, src: 'https://images.unsplash.com/photo-1733911542569-dfa4f1b37f93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGVhbSUyMEV4cGVydCUyMFRlY2huaWNpYW5zfGVufDB8fDB8fHww', category: 'team', title: 'Expert Technicians', description: 'Our ASE-certified team ready to serve your automotive needs.', span: 'normal' },
  { id: 7, src: 'https://plus.unsplash.com/premium_photo-1661547912294-428d3dce482f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTJ8fFRpcmUlMjBTZXJ2aWNlc3xlbnwwfHwwfHx8MA%3D%3D', category: 'work', title: 'Tire Services', description: 'Full rotation, balancing, and replacement service.', span: 'normal' },
  { id: 8, src: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'workshop', title: 'Parts Inventory', description: 'Well-organised parts storage for quick access to quality components.', span: 'normal' },
  { id: 9, src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'work', title: 'Quality Inspection', description: 'Rigorous quality control ensuring every repair meets our standards.', span: 'normal' },
  { id: 10, src: 'https://images.unsplash.com/photo-1662129332314-eeb029c8dbd8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI2fHx8ZW58MHx8fHx8', category: 'work', title: 'Detailing Service', description: 'Professional detailing restoring your car to showroom condition.', span: 'wide' },
  { id: 11, src: 'https://images.unsplash.com/photo-1765366417031-60bc8543189c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdvcmtzaG9wJTIwQ3VzdG9tZXIlMjBMb3VuZ2UlMjBDb21mb3J0YWJsZSUyMHdhaXRpbmclMjBhcmVhJTIwd2l0aCUyMFdpLUZpJTIwYW5kJTIwcmVmcmVzaG1lbnRzLnxlbnwwfHwwfHx8MA%3D%3D', category: 'workshop', title: 'Customer Lounge', description: 'Comfortable waiting area with Wi-Fi and refreshments.', span: 'normal' },
  { id: 12, src: 'https://plus.unsplash.com/premium_photo-1676998430860-22766e72010d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDYwfHx8ZW58MHx8fHx8', category: 'tools', title: 'Lift Bay', description: 'Heavy-duty hydraulic lift for undercarriage and suspension work.', span: 'normal' },
]

const beforeAfter = [
  {
    title: 'Brake Service',
    desc: 'Pad replacement and rotor resurfacing', 
    price: '$149.99',
    before: 'https://plus.unsplash.com/premium_photo-1677009539137-fd41e4219eab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fEJyYWtlJTIwU2VydmljZXxlbnwwfHwwfHx8MA%3D%3D',
    after: 'https://images.unsplash.com/photo-1613214040468-d4d1cda18506?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTJ8fEJyYWtlJTIwU2VydmljZXxlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    title: 'Engine Tune-up',
    desc: 'Spark plugs, filters, ignition optimisation',
    price: '$199.99',
    before: 'https://images.unsplash.com/photo-1718359417605-071714034b20?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEVuZ2luZSUyMFR1bmUtdXB8ZW58MHx8MHx8fDA%3D',
    after: 'https://images.unsplash.com/photo-1654616111851-5394318e3279?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fEVuZ2luZSUyMFR1bmUtdXB8ZW58MHx8MHx8fDA%3D',
  },
  {
    title: 'Full Detailing',
    desc: 'Complete exterior and interior service',
    price: '$149.99',
    before: 'https://images.unsplash.com/photo-1632823470251-e92f57f84620?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEZ1bGwlMjBEZXRhaWxpbmd8ZW58MHx8MHx8fDA%3D',
    after: 'https://images.unsplash.com/photo-1698079601665-4b843a90638e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEZ1bGwlMjBEZXRhaWxpbmd8ZW58MHx8MHx8fDA%3D',
  },
]

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightbox, setLightbox] = useState(null) // { image, index }

  const filtered = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(i => i.category === activeCategory)

  const countFor = id => id === 'all' ? galleryImages.length : galleryImages.filter(i => i.category === id).length

  const openLightbox = (img, idx) => setLightbox({ image: img, index: idx })
  const closeLightbox = () => setLightbox(null)

  const navigate = useCallback((dir) => {
    if (!lightbox) return
    const len = filtered.length
    const next = (lightbox.index + dir + len) % len
    setLightbox({ image: filtered[next], index: next })
  }, [lightbox, filtered])

  useEffect(() => {
    const handler = (e) => {
      if (!lightbox) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') navigate(1)
      if (e.key === 'ArrowLeft') navigate(-1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, navigate])

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--gl-black)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

        :root {
          --gl-black:    #0a0a0b;
          --gl-charcoal: #141416;
          --gl-iron:     #1e1e22;
          --gl-muted:    #3a3a42;
          --gl-silver:   #8a8a9a;
          --gl-light:    #c8c8d4;
          --gl-white:    #f4f4f6;
          --gl-amber:    #e8810a;
          --gl-amber-h:  #f59e0b;
          --gl-red:      #c0392b;
          --gl-border:   rgba(255,255,255,0.07);
          --gl-glow:     rgba(232,129,10,0.10);
        }

        .gl { font-family: 'DM Sans', sans-serif; }

        /* ── HERO ── */
        .gl-hero {
          background: var(--gl-charcoal);
          border-bottom: 1px solid var(--gl-border);
          padding: 96px 0 80px;
          position: relative; overflow: hidden;
        }
        .gl-hero::before {
          content: ''; position: absolute;
          top: -20%; left: -5%; width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232,129,10,0.05) 0%, transparent 70%);
          pointer-events: none;
        }
        .gl-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: center;
        }
        .gl-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--gl-amber); margin-bottom: 18px;
          display: flex; align-items: center; gap: 12px;
        }
        .gl-eyebrow::before { content: ''; width: 24px; height: 1px; background: var(--gl-amber); }
        .gl-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(44px, 6vw, 76px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--gl-white); line-height: 1.0;
          margin-bottom: 20px;
        }
        .gl-hero-title span { color: var(--gl-amber); }
        .gl-hero-sub {
          font-size: 15px; font-weight: 300; line-height: 1.8;
          color: var(--gl-silver); margin-bottom: 36px; max-width: 420px;
        }
        .gl-hero-cta { display: flex; gap: 12px; flex-wrap: wrap; }
        .gl-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--gl-black); text-decoration: none;
          background: linear-gradient(135deg, var(--gl-amber-h), var(--gl-amber));
          border: none; padding: 13px 24px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.25s ease; box-shadow: 0 0 20px rgba(232,129,10,0.2);
        }
        .gl-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(232,129,10,0.35); }
        .gl-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--gl-light); text-decoration: none;
          background: none; border: 1px solid var(--gl-muted); padding: 12px 22px;
          border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease;
        }
        .gl-btn-ghost:hover { border-color: var(--gl-light); color: var(--gl-white); }

        /* Hero film strip */
        .gl-hero-filmstrip {
          display: grid; grid-template-columns: 2fr 1fr;
          grid-template-rows: 1fr 1fr; gap: 6px; height: 380px;
        }
        .gl-hero-img {
          overflow: hidden; border-radius: 3px; position: relative;
        }
        .gl-hero-img img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          filter: brightness(0.65) saturate(0.75);
        }
        .gl-hero-img:first-child { grid-row: span 2; }

        /* ── FILTER BAR ── */
        .gl-filter-bar {
          background: var(--gl-iron);
          border-bottom: 1px solid var(--gl-border);
          position: sticky; top: 64px; z-index: 30;
        }
        .gl-filter-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: flex; align-items: center; gap: 0;
          overflow-x: auto; scrollbar-width: none;
        }
        .gl-filter-inner::-webkit-scrollbar { display: none; }
        .gl-filter-btn {
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          background: none; border: none; cursor: pointer;
          padding: 16px 18px; white-space: nowrap;
          color: var(--gl-muted); position: relative;
          transition: color 0.2s ease; display: flex; align-items: center; gap: 8px;
        }
        .gl-filter-btn::after {
          content: ''; position: absolute;
          bottom: 0; left: 18px; right: 18px; height: 2px;
          background: var(--gl-amber); transform: scaleX(0);
          transform-origin: left; transition: transform 0.25s ease;
        }
        .gl-filter-btn:hover { color: var(--gl-light); }
        .gl-filter-btn.active { color: var(--gl-amber); }
        .gl-filter-btn.active::after { transform: scaleX(1); }
        .gl-filter-count {
          font-size: 9px; font-weight: 700;
          background: var(--gl-muted); color: var(--gl-silver);
          border-radius: 2px; padding: 1px 5px; line-height: 1.6;
          transition: all 0.2s;
        }
        .gl-filter-btn.active .gl-filter-count {
          background: var(--gl-glow); color: var(--gl-amber);
          border: 1px solid rgba(232,129,10,0.3);
        }

        /* ── MASONRY PHOTO GRID ── */
        .gl-grid-section {
          padding: 64px 0 0;
          background: var(--gl-black);
        }
        .gl-grid-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
        }
        .gl-grid-meta {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 28px; gap: 16px;
        }
        .gl-grid-count {
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--gl-muted);
          display: flex; align-items: center; gap: 8px;
        }
        .gl-grid-count span { color: var(--gl-amber); }

        /* CSS columns masonry */
        .gl-masonry {
          columns: 4; column-gap: 8px;
        }
        .gl-masonry-item {
          break-inside: avoid; margin-bottom: 8px;
          position: relative; overflow: hidden; border-radius: 3px;
          cursor: pointer;
        }
        .gl-masonry-item.wide { column-span: none; }
        .gl-masonry-item img {
          width: 100%; display: block;
          filter: brightness(0.65) saturate(0.7);
          transition: filter 0.4s ease, transform 0.5s ease;
        }
        .gl-masonry-item:hover img {
          filter: brightness(0.85) saturate(1);
          transform: scale(1.04);
        }
        .gl-masonry-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(10,10,11,0.9) 0%, transparent 55%);
          opacity: 0; transition: opacity 0.3s ease;
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 16px;
        }
        .gl-masonry-item:hover .gl-masonry-overlay { opacity: 1; }
        .gl-masonry-cat {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--gl-amber); margin-bottom: 4px;
        }
        .gl-masonry-title {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--gl-white); line-height: 1.2;
        }
        .gl-masonry-expand {
          position: absolute; top: 10px; right: 10px;
          width: 28px; height: 28px;
          background: rgba(14,14,18,0.8); border: 1px solid var(--gl-border);
          border-radius: 3px; color: var(--gl-silver);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.2s; backdrop-filter: blur(6px);
        }
        .gl-masonry-item:hover .gl-masonry-expand { opacity: 1; }

        /* ── BEFORE & AFTER ── */
        .gl-ba-section {
          padding: 100px 0;
          background: var(--gl-charcoal);
          border-top: 1px solid var(--gl-border);
          border-bottom: 1px solid var(--gl-border);
        }
        .gl-ba-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
        }
        .gl-section-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--gl-amber); margin-bottom: 14px;
          display: flex; align-items: center; gap: 12px;
        }
        .gl-section-label::before { content: ''; width: 24px; height: 1px; background: var(--gl-amber); }
        .gl-section-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(30px, 4vw, 48px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--gl-white); line-height: 1.05;
        }
        .gl-section-heading span { color: var(--gl-amber); }
        .gl-ba-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1px; border: 1px solid var(--gl-border); border-radius: 6px;
          overflow: hidden; background: var(--gl-border); margin-top: 48px;
        }
        .gl-ba-card {
          background: var(--gl-iron);
          position: relative; overflow: hidden;
          transition: background 0.2s;
        }
        .gl-ba-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--gl-amber), var(--gl-red));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease; z-index: 2;
        }
        .gl-ba-card:hover { background: var(--gl-charcoal); }
        .gl-ba-card:hover::before { transform: scaleX(1); }
        .gl-ba-images { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; }
        .gl-ba-img-wrap { position: relative; overflow: hidden; }
        .gl-ba-img-wrap img {
          width: 100%; height: 160px; object-fit: cover; display: block;
          filter: brightness(0.7) saturate(0.8);
          transition: filter 0.3s ease;
        }
        .gl-ba-card:hover .gl-ba-img-wrap img { filter: brightness(0.85) saturate(1); }
        .gl-ba-badge {
          position: absolute; bottom: 8px; left: 8px; right: 8px;
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          text-align: center; padding: 4px 0; border-radius: 2px;
        }
        .gl-ba-badge.before { background: rgba(192,57,43,0.85); color: var(--gl-white); }
        .gl-ba-badge.after { background: rgba(34,197,94,0.85); color: var(--gl-black); }
        .gl-ba-body { padding: 20px 20px 24px; }
        .gl-ba-title {
          font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700;
          color: var(--gl-white); margin-bottom: 4px;
        }
        .gl-ba-desc { font-size: 12px; color: var(--gl-silver); margin-bottom: 16px; line-height: 1.6; }
        .gl-ba-footer {
          display: flex; align-items: center; justify-content: space-between;
          border-top: 1px solid var(--gl-border); padding-top: 14px;
        }
        .gl-ba-price {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--gl-amber); letter-spacing: -0.02em;
        }
        .gl-ba-done {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: #22c55e; display: flex; align-items: center; gap: 5px;
        }

        /* ── CTA ── */
        .gl-cta {
          padding: 80px 0;
          background: var(--gl-iron);
          position: relative; overflow: hidden;
        }
        .gl-cta::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse 70% 60% at 50% 50%, rgba(232,129,10,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .gl-cta-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr auto;
          align-items: center; gap: 60px;
        }
        .gl-cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(28px, 3.5vw, 44px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--gl-white); line-height: 1.1;
          margin-bottom: 10px;
        }
        .gl-cta-title span { color: var(--gl-amber); }
        .gl-cta-sub { font-size: 14px; color: var(--gl-silver); font-weight: 300; line-height: 1.7; }
        .gl-cta-actions { display: flex; gap: 12px; flex-shrink: 0; flex-wrap: wrap; }

        /* ── LIGHTBOX ── */
        .gl-lightbox-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0,0,0,0.95);
          backdrop-filter: blur(12px);
          display: flex; align-items: center; justify-content: center;
          animation: glFadeIn 0.2s ease;
        }
        @keyframes glFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .gl-lightbox {
          position: relative; max-width: 1100px; width: 100%;
          margin: 24px; display: grid;
          grid-template-rows: auto 1fr; gap: 0;
          animation: glSlideUp 0.25s ease;
          max-height: 90vh;
        }
        @keyframes glSlideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .gl-lightbox-img-wrap {
          position: relative; border-radius: 4px 4px 0 0; overflow: hidden;
          background: var(--gl-charcoal); flex: 1;
        }
        .gl-lightbox-img {
          width: 100%; max-height: 68vh;
          object-fit: contain; display: block;
        }
        .gl-lightbox-info {
          background: var(--gl-iron);
          border: 1px solid var(--gl-border);
          border-top: none; border-radius: 0 0 4px 4px;
          padding: 20px 24px;
          display: flex; align-items: center; justify-content: space-between; gap: 24px;
        }
        .gl-lightbox-cat {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--gl-amber); margin-bottom: 4px;
        }
        .gl-lightbox-title {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          color: var(--gl-white); letter-spacing: -0.01em; margin-bottom: 4px;
        }
        .gl-lightbox-desc { font-size: 13px; color: var(--gl-silver); }
        .gl-lightbox-controls {
          display: flex; gap: 6px; flex-shrink: 0;
        }
        .gl-lightbox-btn {
          width: 36px; height: 36px;
          border: 1px solid var(--gl-muted); border-radius: 4px; background: none;
          color: var(--gl-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease;
        }
        .gl-lightbox-btn:hover { border-color: var(--gl-amber); color: var(--gl-amber); background: var(--gl-glow); }
        .gl-lightbox-close {
          width: 36px; height: 36px;
          border: 1px solid var(--gl-muted); border-radius: 4px; background: none;
          color: var(--gl-silver); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease;
        }
        .gl-lightbox-close:hover { border-color: var(--gl-red); color: var(--gl-red); }
        .gl-lightbox-counter {
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.1em; color: var(--gl-muted);
          display: flex; align-items: center; padding: 0 4px;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .gl-hero-inner { grid-template-columns: 1fr; gap: 48px; }
          .gl-masonry { columns: 3; }
          .gl-ba-grid { grid-template-columns: 1fr; }
          .gl-cta-inner { grid-template-columns: 1fr; gap: 32px; }
        }
        @media (max-width: 640px) {
          .gl-hero { padding: 72px 0 56px; }
          .gl-hero-inner, .gl-grid-inner, .gl-filter-inner, .gl-ba-inner, .gl-cta-inner { padding: 0 20px; }
          .gl-masonry { columns: 2; }
          .gl-filter-bar { top: 56px; }
          .gl-hero-filmstrip { height: 240px; }
        }
      `}</style>

      <Navbar />
      <main className="gl" style={{ flex: 1 }}>

        {/* ── HERO ── */}
        <section className="gl-hero">
          <div className="gl-hero-inner">
            <div>
              <div className="gl-eyebrow">Visual Portfolio</div>
              <h1 className="gl-hero-title">
                Inside<br />Our <span>Garage</span>
              </h1>
              <p className="gl-hero-sub">
                Take a virtual tour of our workshop, meet our certified team, and see the quality of our completed work firsthand.
              </p>
              <div className="gl-hero-cta">
                <Link to="/booking" className="gl-btn-primary">
                  Book a Service
                  <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                  </svg>
                </Link>
                <Link to="/contact" className="gl-btn-ghost">Contact Us</Link>
              </div>
            </div>
            <div className="gl-hero-filmstrip">
              {[
              'https://plus.unsplash.com/premium_photo-1676998428469-acbb6b41fa8f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fFZpc3VhbCUyMFBvcnRmb2xpbyUyMEluc2lkZSUyME91ciUyMEdhcmFnZSUyMFRha2UlMjBhJTIwdmlydHVhbCUyMHRvdXIlMjBvZiUyMG91ciUyMHdvcmtzaG9wJTJDJTIwbWVldCUyMG91ciUyMGNlcnRpZmllZCUyMHRlYW0lMkMlMjBhbmQlMjBzZWUlMjB0aGUlMjBxdWFsaXR5JTIwb2YlMjBvdXIlMjBjb21wbGV0ZWQlMjB3b3JrJTIwZmlyc3RoYW5kLnxlbnwwfHwwfHx8MA%3D%3D',
                'https://media.istockphoto.com/id/1309990902/photo/auto-mechanisc-team.webp?a=1&b=1&s=612x612&w=0&k=20&c=zG87-AfTsdBGPToIME1Ni5BiavhV7o_QF1f_yFF3oJo=',
                'https://plus.unsplash.com/premium_photo-1663047620135-0bd8f772efd9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fFZpc3VhbCUyMFBvcnRmb2xpbyUyMEluc2lkZSUyME91ciUyMEdhcmFnZSUyMFRha2UlMjBhJTIwdmlydHVhbCUyMHRvdXIlMjBvZiUyMG91ciUyMHdvcmtzaG9wJTJDJTIwbWVldCUyMG91ciUyMGNlcnRpZmllZCUyMHRlYW0lMkMlMjBhbmQlMjBzZWUlMjB0aGUlMjBxdWFsaXR5JTIwb2YlMjBvdXIlMjBjb21wbGV0ZWQlMjB3b3JrJTIwZmlyc3RoYW5kLnxlbnwwfHwwfHx8MA%3D%3D',
              ].map((src, i) => (
                <div key={i} className="gl-hero-img">
                  <img src={src} alt="Gallery preview" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FILTER BAR ── */}
        <div className="gl-filter-bar">
          <div className="gl-filter-inner">
            {categories.map(({ id, label }) => (
              <button
                key={id}
                className={`gl-filter-btn${activeCategory === id ? ' active' : ''}`}
                onClick={() => setActiveCategory(id)}
              >
                {label}
                <span className="gl-filter-count">{countFor(id)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── PHOTO GRID ── */}
        <section className="gl-grid-section">
          <div className="gl-grid-inner">
            <div className="gl-grid-meta">
              <div className="gl-grid-count">
                <span>{filtered.length}</span> photo{filtered.length !== 1 ? 's' : ''}
                {activeCategory !== 'all' && <> · {categories.find(c => c.id === activeCategory)?.label}</>}
              </div>
            </div>
            <div className="gl-masonry">
              {filtered.map((img, idx) => (
                <div
                  key={img.id}
                  className="gl-masonry-item"
                  onClick={() => openLightbox(img, idx)}
                >
                  <img src={img.src} alt={img.alt || img.title} />
                  <div className="gl-masonry-overlay">
                    <div className="gl-masonry-cat">{img.category}</div>
                    <div className="gl-masonry-title">{img.title}</div>
                  </div>
                  <div className="gl-masonry-expand">
                    <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BEFORE & AFTER ── */}
        <section className="gl-ba-section">
          <div className="gl-ba-inner">
            <div className="gl-section-label">Transformations</div>
            <h2 className="gl-section-heading">Before <span>&amp; After</span></h2>
            <div className="gl-ba-grid">
              {beforeAfter.map(({ title, desc, price, before, after }) => (
                <div key={title} className="gl-ba-card">
                  <div className="gl-ba-images">
                    <div className="gl-ba-img-wrap">
                      <img src={before} alt={`Before ${title}`} />
                      <div className="gl-ba-badge before">Before</div>
                    </div>
                    <div className="gl-ba-img-wrap">
                      <img src={after} alt={`After ${title}`} />
                      <div className="gl-ba-badge after">After</div>
                    </div>
                  </div>
                  <div className="gl-ba-body">
                    <div className="gl-ba-title">{title}</div>
                    <div className="gl-ba-desc">{desc}</div>
                    <div className="gl-ba-footer">
                      <div className="gl-ba-price">{price}</div>
                      <div className="gl-ba-done">
                        <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
                        </svg>
                        Completed
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="gl-cta">
          <div className="gl-cta-inner">
            <div>
              <div className="gl-section-label" style={{ marginBottom: '14px' }}>Get Started</div>
              <h2 className="gl-cta-title">
                Ready to See Your<br /><span>Transformation?</span>
              </h2>
              <p className="gl-cta-sub">
                Schedule your appointment and join thousands of satisfied customers who trust us with their vehicles.
              </p>
            </div>
            <div className="gl-cta-actions">
              <Link to="/booking" className="gl-btn-primary">
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Book Service
              </Link>
              <a href="tel:+15551234567" className="gl-btn-ghost">Call Now</a>
            </div>
          </div>
        </section>

      </main>
      <Footer />

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <div className="gl-lightbox-backdrop" onClick={closeLightbox}>
          <div className="gl-lightbox" onClick={e => e.stopPropagation()}>
            <div className="gl-lightbox-img-wrap">
              <img className="gl-lightbox-img" src={lightbox.image.src} alt={lightbox.image.title} />
            </div>
            <div className="gl-lightbox-info">
              <div>
                <div className="gl-lightbox-cat">{lightbox.image.category}</div>
                <div className="gl-lightbox-title">{lightbox.image.title}</div>
                <div className="gl-lightbox-desc">{lightbox.image.description}</div>
              </div>
              <div className="gl-lightbox-controls">
                <button className="gl-lightbox-btn" onClick={() => navigate(-1)} aria-label="Previous">
                  <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>
                <span className="gl-lightbox-counter">{lightbox.index + 1} / {filtered.length}</span>
                <button className="gl-lightbox-btn" onClick={() => navigate(1)} aria-label="Next">
                  <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
                <button className="gl-lightbox-close" onClick={closeLightbox} aria-label="Close">
                  <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery