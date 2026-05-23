import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const categories = [
  { id: 'all', label: 'All Services' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'repair', label: 'Repairs' },
  { id: 'diagnostics', label: 'Diagnostics' },
  { id: 'emergency', label: 'Emergency' },
]

const services = [
  {
    id: 1,
    name: 'Oil Change',
    description: 'Complete oil change with premium synthetic oil, filter replacement, and multi-point inspection.',
    price: 49.99,
    duration: '30 min',
    category: 'maintenance',
    image: 'https://images.unsplash.com/photo-1771340742493-52fbd5476ccb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    features: ['Synthetic Oil', 'Filter Replacement', 'Multi-point Inspection'],
    popular: true,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Brake Service',
    description: 'Pad replacement, rotor inspection, and brake fluid check for maximum stopping power.',
    price: 149.99,
    duration: '1 hr',
    category: 'repair',
    image: 'https://plus.unsplash.com/premium_photo-1663091874969-96b113be2faa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QnJha2UlMjBTZXJ2aWNlfGVufDB8fDB8fHww',
    features: ['Pad Replacement', 'Rotor Inspection', 'Brake Fluid Check'],
    popular: false,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Tire Rotation',
    description: 'Proper rotation and pressure adjustment for extended tire life and even wear.',
    price: 24.99,
    duration: '15 min',
    category: 'maintenance',
    image: 'https://images.unsplash.com/photo-1573324488501-113a1b28f9cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8VGlyZSUyMFJvdGF0aW9ufGVufDB8fDB8fHww',
    features: ['Even Wear Pattern', 'Pressure Check', 'Balance Verification'],
    popular: false,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="3" strokeWidth="1.8"/>
        <path strokeLinecap="round" strokeWidth="1.8" d="M12 3v3M12 18v3M3 12h3M18 12h3"/>
      </svg>
    ),
  },
  {
    id: 4,
    name: 'Engine Tune-Up',
    description: 'Comprehensive scan covering spark plugs, filters, and ignition system for peak performance.',
    price: 199.99,
    duration: '2 hrs',
    category: 'diagnostics',
    image: 'https://plus.unsplash.com/premium_photo-1661698868275-41a1974b4449?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fEVuZ2luZSUyMFR1bmUtVXB8ZW58MHx8MHx8fDA%3D',
    features: ['Spark Plugs', 'Ignition System', 'Performance Optimisation'],
    popular: true,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    id: 5,
    name: 'Battery Replacement',
    description: 'Battery testing, premium replacement, and charging system verification.',
    price: 129.99,
    duration: '45 min',
    category: 'repair',
    image: 'https://plus.unsplash.com/premium_photo-1661770030805-0abb8fd880f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QmF0dGVyeSUyMFJlcGxhY2VtZW50fGVufDB8fDB8fHww',
    features: ['Load Testing', 'Premium Battery', 'Charging System Check'],
    popular: false,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
  },
  {
    id: 6,
    name: 'AC Repair',
    description: 'Full AC system service — refrigerant, compressor inspection, and performance testing.',
    price: 89.99,
    duration: '1.5 hrs',
    category: 'repair',
    image: 'https://images.unsplash.com/photo-1692736772775-27bec018d65a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D',
    features: ['Refrigerant Check', 'Compressor Inspection', 'Performance Test'],
    popular: false,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
      </svg>
    ),
  },
  {
    id: 7,
    name: 'Transmission Service',
    description: 'Fluid replacement, filter cleaning, and full transmission system inspection.',
    price: 149.99,
    duration: '1.5 hrs',
    category: 'maintenance',
    image: 'https://plus.unsplash.com/premium_photo-1663045286676-f29d1f69e1db?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D',
    features: ['Fluid Replacement', 'Filter Cleaning', 'System Inspection'],
    popular: false,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
      </svg>
    ),
  },
  {
    id: 8,
    name: 'Emergency Towing',
    description: '24/7 towing for breakdowns, accidents, and vehicle recovery with fast response.',
    price: 75.00,
    duration: 'Varies',
    category: 'emergency',
    image: 'https://images.unsplash.com/photo-1771768360466-87ad7e00acb6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fEVtZXJnZW5jeSUyMFRvd2luZ3xlbnwwfHwwfHx8MA%3D%3D',
    features: ['24/7 Availability', 'Fast Response', 'Safe Transport'],
    popular: true,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
      </svg>
    ),
  },
  {
    id: 9,
    name: 'Full Diagnostic Scan',
    description: 'Computer scan of all systems — engine, transmission, ABS — with a full written report.',
    price: 99.99,
    duration: '45 min',
    category: 'diagnostics',
    image: 'https://images.unsplash.com/photo-1727893380169-4dda123e19f7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RnVsbCUyMERpYWdub3N0aWMlMjBTY2FufGVufDB8fDB8fHww',
    features: ['All-Systems Scan', 'Error Code Reading', 'Performance Report'],
    popular: false,
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
      </svg>
    ),
  },
]

const trustBadges = [
  { label: 'ASE Certified', icon: '◈' },
  { label: '15+ Years Experience', icon: '◈' },
  { label: 'Warranty Included', icon: '◈' },
]

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? services
    : services.filter(s => s.category === activeCategory)

  const countFor = (id) =>
    id === 'all' ? services.length : services.filter(s => s.category === id).length

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--sv-black)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

        :root {
          --sv-black:    #0a0a0b;
          --sv-charcoal: #141416;
          --sv-iron:     #1e1e22;
          --sv-muted:    #3a3a42;
          --sv-silver:   #8a8a9a;
          --sv-light:    #c8c8d4;
          --sv-white:    #f4f4f6;
          --sv-amber:    #e8810a;
          --sv-amber-h:  #f59e0b;
          --sv-red:      #c0392b;
          --sv-border:   rgba(255,255,255,0.07);
          --sv-glow:     rgba(232,129,10,0.10);
        }

        .sv { font-family: 'DM Sans', sans-serif; }

        /* ── HERO ── */
        .sv-hero {
          background: var(--sv-charcoal);
          border-bottom: 1px solid var(--sv-border);
          padding: 96px 0 80px;
          position: relative; overflow: hidden;
        }
        .sv-hero::before {
          content: '';
          position: absolute; top: -30%; right: -5%;
          width: 700px; height: 700px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,129,10,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .sv-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: center;
        }
        .sv-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--sv-amber); margin-bottom: 18px;
          display: flex; align-items: center; gap: 12px;
        }
        .sv-eyebrow::before { content: ''; width: 24px; height: 1px; background: var(--sv-amber); }
        .sv-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(48px, 6vw, 80px);
          font-weight: 800; letter-spacing: -0.03em;
          color: var(--sv-white); line-height: 1.0; margin-bottom: 22px;
        }
        .sv-hero-title span { color: var(--sv-amber); }
        .sv-hero-sub {
          font-size: 15px; font-weight: 300; line-height: 1.8;
          color: var(--sv-silver); margin-bottom: 36px; max-width: 440px;
        }
        .sv-trust-badges {
          display: flex; flex-direction: column; gap: 10px;
        }
        .sv-trust-badge {
          display: flex; align-items: center; gap: 12px;
          background: var(--sv-iron);
          border: 1px solid var(--sv-border);
          border-left: 2px solid var(--sv-amber);
          border-radius: 4px; padding: 12px 16px;
        }
        .sv-trust-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--sv-amber); flex-shrink: 0;
        }
        .sv-trust-badge-text {
          font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 600;
          letter-spacing: 0.06em; color: var(--sv-light);
        }
        .sv-hero-cta { display: flex; gap: 12px; flex-wrap: wrap; }
        .sv-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--sv-black); text-decoration: none;
          background: linear-gradient(135deg, var(--sv-amber-h), var(--sv-amber));
          border: none; padding: 13px 24px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.25s ease; box-shadow: 0 0 20px rgba(232,129,10,0.2);
        }
        .sv-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(232,129,10,0.35); }
        .sv-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--sv-light); text-decoration: none;
          background: none; border: 1px solid var(--sv-muted);
          padding: 12px 22px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 7px;
          transition: all 0.2s ease;
        }
        .sv-btn-ghost:hover { border-color: var(--sv-light); color: var(--sv-white); }

        /* ── FILTER BAR ── */
        .sv-filter-bar {
          background: var(--sv-iron);
          border-bottom: 1px solid var(--sv-border);
          position: sticky; top: 64px; z-index: 30;
        }
        .sv-filter-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: flex; align-items: center; gap: 4px;
          overflow-x: auto; scrollbar-width: none;
        }
        .sv-filter-inner::-webkit-scrollbar { display: none; }
        .sv-filter-btn {
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          background: none; border: none; cursor: pointer;
          padding: 16px 18px; white-space: nowrap;
          color: var(--sv-muted); position: relative;
          transition: color 0.2s ease; display: flex; align-items: center; gap: 8px;
        }
        .sv-filter-btn::after {
          content: ''; position: absolute;
          bottom: 0; left: 18px; right: 18px; height: 2px;
          background: var(--sv-amber); transform: scaleX(0);
          transform-origin: left; transition: transform 0.25s ease;
        }
        .sv-filter-btn:hover { color: var(--sv-light); }
        .sv-filter-btn.active { color: var(--sv-amber); }
        .sv-filter-btn.active::after { transform: scaleX(1); }
        .sv-filter-count {
          font-size: 9px; font-weight: 700; letter-spacing: 0.08em;
          background: var(--sv-muted); color: var(--sv-silver);
          border-radius: 2px; padding: 1px 5px; line-height: 1.6;
          transition: all 0.2s ease;
        }
        .sv-filter-btn.active .sv-filter-count {
          background: var(--sv-glow); color: var(--sv-amber);
          border: 1px solid rgba(232,129,10,0.3);
        }

        /* ── GRID ── */
        .sv-grid-section {
          padding: 64px 0 100px;
          background: var(--sv-black);
        }
        .sv-grid-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
        }
        .sv-grid-meta {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 32px; gap: 16px;
        }
        .sv-grid-count {
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--sv-muted);
          display: flex; align-items: center; gap: 8px;
        }
        .sv-grid-count span { color: var(--sv-amber); }
        .sv-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px; background: var(--sv-border);
          border: 1px solid var(--sv-border); border-radius: 6px;
          overflow: hidden;
        }

        /* ── SERVICE CARD ── */
        .sv-card {
          background: var(--sv-charcoal);
          display: flex; flex-direction: column;
          position: relative; overflow: hidden;
          transition: background 0.2s ease;
        }
        .sv-card:hover { background: var(--sv-iron); }
        .sv-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--sv-amber), var(--sv-red));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease; z-index: 5;
        }
        .sv-card:hover::before { transform: scaleX(1); }

        /* Card image */
        .sv-card-img {
          position: relative; aspect-ratio: 16/9; overflow: hidden; flex-shrink: 0;
        }
        .sv-card-img img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          filter: brightness(0.6) saturate(0.7);
          transition: filter 0.4s ease, transform 0.5s ease;
        }
        .sv-card:hover .sv-card-img img {
          filter: brightness(0.75) saturate(1);
          transform: scale(1.04);
        }
        .sv-card-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, var(--sv-charcoal) 0%, transparent 55%);
        }
        .sv-card:hover .sv-card-img-overlay {
          background: linear-gradient(to top, var(--sv-iron) 0%, transparent 55%);
        }
        .sv-card-popular {
          position: absolute; top: 12px; left: 12px; z-index: 4;
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          background: linear-gradient(135deg, var(--sv-amber-h), var(--sv-amber));
          color: var(--sv-black); border-radius: 2px; padding: 4px 9px;
        }
        .sv-card-duration {
          position: absolute; top: 12px; right: 12px; z-index: 4;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 600;
          letter-spacing: 0.08em;
          background: rgba(14,14,18,0.85); color: var(--sv-silver);
          border: 1px solid var(--sv-border); border-radius: 3px;
          padding: 4px 9px; display: flex; align-items: center; gap: 5px;
          backdrop-filter: blur(6px);
        }

        /* Card body */
        .sv-card-body { padding: 24px 24px 28px; display: flex; flex-direction: column; flex: 1; }
        .sv-card-header {
          display: flex; align-items: flex-start;
          justify-content: space-between; gap: 12px; margin-bottom: 12px;
        }
        .sv-card-icon-name { display: flex; align-items: flex-start; gap: 12px; }
        .sv-card-icon {
          width: 38px; height: 38px; flex-shrink: 0;
          border: 1px solid var(--sv-muted); border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--sv-amber); margin-top: 1px;
          transition: all 0.2s ease;
        }
        .sv-card:hover .sv-card-icon { border-color: var(--sv-amber); background: var(--sv-glow); }
        .sv-card-name {
          font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800;
          color: var(--sv-white); letter-spacing: -0.01em; line-height: 1.2;
        }
        .sv-card-cat {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--sv-muted);
          margin-top: 2px;
        }
        .sv-card-price {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: var(--sv-amber); letter-spacing: -0.02em; white-space: nowrap;
        }
        .sv-card-price-label {
          font-size: 10px; color: var(--sv-muted); text-align: right;
          font-family: 'Syne', sans-serif; font-weight: 600;
          letter-spacing: 0.06em; text-transform: uppercase; margin-top: 1px;
        }
        .sv-card-desc {
          font-size: 13px; line-height: 1.7; color: var(--sv-silver);
          margin-bottom: 20px; flex: 1;
        }

        /* Features */
        .sv-card-features {
          display: flex; flex-direction: column; gap: 6px;
          margin-bottom: 20px;
          border-top: 1px solid var(--sv-border); padding-top: 16px;
        }
        .sv-card-feature {
          display: flex; align-items: center; gap: 9px;
          font-size: 12px; color: var(--sv-silver);
        }
        .sv-card-feature-check {
          width: 16px; height: 16px; flex-shrink: 0;
          border: 1px solid var(--sv-muted); border-radius: 2px;
          display: flex; align-items: center; justify-content: center;
          color: var(--sv-amber); transition: all 0.2s;
        }
        .sv-card:hover .sv-card-feature-check {
          border-color: var(--sv-amber); background: var(--sv-glow);
        }

        /* Book button */
        .sv-card-book {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 11px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--sv-black); text-decoration: none;
          background: linear-gradient(135deg, var(--sv-amber-h), var(--sv-amber));
          border: none; padding: 12px 0; border-radius: 3px;
          cursor: pointer; width: 100%; text-align: center;
          display: flex; align-items: center; justify-content: center; gap: 7px;
          transition: all 0.25s ease; box-shadow: 0 0 16px rgba(232,129,10,0.15);
        }
        .sv-card-book:hover {
          transform: translateY(-1px); box-shadow: 0 6px 20px rgba(232,129,10,0.3);
        }

        /* ── CTA ── */
        .sv-cta {
          background: var(--sv-iron);
          border-top: 1px solid var(--sv-border);
          padding: 80px 0; position: relative; overflow: hidden;
        }
        .sv-cta::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse 70% 60% at 50% 50%, rgba(232,129,10,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .sv-cta-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr auto;
          align-items: center; gap: 60px;
        }
        .sv-cta-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--sv-amber); margin-bottom: 14px;
          display: flex; align-items: center; gap: 12px;
        }
        .sv-cta-eyebrow::before { content: ''; width: 24px; height: 1px; background: var(--sv-amber); }
        .sv-cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(28px, 3.5vw, 44px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--sv-white); line-height: 1.1;
          margin-bottom: 12px;
        }
        .sv-cta-title span { color: var(--sv-amber); }
        .sv-cta-sub {
          font-size: 14px; color: var(--sv-silver); font-weight: 300; line-height: 1.7;
        }
        .sv-cta-actions { display: flex; gap: 12px; flex-wrap: wrap; flex-shrink: 0; }

        /* Responsive */
        @media (max-width: 1024px) {
          .sv-hero-inner { grid-template-columns: 1fr; gap: 48px; }
          .sv-grid { grid-template-columns: repeat(2, 1fr); }
          .sv-cta-inner { grid-template-columns: 1fr; gap: 32px; }
        }
        @media (max-width: 640px) {
          .sv-hero { padding: 72px 0 56px; }
          .sv-hero-inner, .sv-grid-inner, .sv-filter-inner, .sv-cta-inner { padding: 0 20px; }
          .sv-grid { grid-template-columns: 1fr; }
          .sv-filter-bar { top: 56px; }
        }
      `}</style>

      <Navbar />
      <main className="sv" style={{ flex: 1 }}>

        {/* ── HERO ── */}
        <section className="sv-hero">
          <div className="sv-hero-inner">
            <div>
              <div className="sv-eyebrow">What We Offer</div>
              <h1 className="sv-hero-title">
                Expert Care<br />for Every <span>Vehicle</span>
              </h1>
              <p className="sv-hero-sub">
                Comprehensive automotive services from routine maintenance to complex repairs — all with transparent pricing and a written warranty.
              </p>
              <div className="sv-hero-cta">
                <Link to="/booking" className="sv-btn-primary">
                  Book Appointment
                  <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                  </svg>
                </Link>
                <Link to="/contact" className="sv-btn-ghost">Get a Quote</Link>
              </div>
            </div>

            <div className="sv-trust-badges">
              {trustBadges.map(({ label }) => (
                <div key={label} className="sv-trust-badge">
                  <div className="sv-trust-badge-dot" />
                  <span className="sv-trust-badge-text">{label}</span>
                </div>
              ))}
              <div className="sv-trust-badge" style={{ borderLeftColor: '#22c55e' }}>
                <div className="sv-trust-badge-dot" style={{ background: '#22c55e', boxShadow: '0 0 8px rgba(34,197,94,0.5)', animation: 'svPulse 2s infinite' }} />
                <span className="sv-trust-badge-text">Accepting appointments today</span>
              </div>
              <style>{`@keyframes svPulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
            </div>
          </div>
        </section>

        {/* ── FILTER BAR ── */}
        <div className="sv-filter-bar">
          <div className="sv-filter-inner">
            {categories.map(({ id, label }) => (
              <button
                key={id}
                className={`sv-filter-btn${activeCategory === id ? ' active' : ''}`}
                onClick={() => setActiveCategory(id)}
              >
                {label}
                <span className="sv-filter-count">{countFor(id)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── SERVICES GRID ── */}
        <section className="sv-grid-section">
          <div className="sv-grid-inner">
            <div className="sv-grid-meta">
              <div className="sv-grid-count">
                Showing <span>{filtered.length}</span> service{filtered.length !== 1 ? 's' : ''}
                {activeCategory !== 'all' && <> · {categories.find(c => c.id === activeCategory)?.label}</>}
              </div>
            </div>

            <div className="sv-grid">
              {filtered.map((service) => (
                <div key={service.id} className="sv-card">
                  {/* Image */}
                  <div className="sv-card-img">
                    <img src={service.image} alt={service.name} />
                    <div className="sv-card-img-overlay" />
                    {service.popular && <div className="sv-card-popular">Popular</div>}
                    <div className="sv-card-duration">
                      <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      {service.duration}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="sv-card-body">
                    <div className="sv-card-header">
                      <div className="sv-card-icon-name">
                        <div className="sv-card-icon">{service.icon}</div>
                        <div>
                          <div className="sv-card-name">{service.name}</div>
                          <div className="sv-card-cat">{service.category}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div className="sv-card-price">${service.price.toFixed(2)}</div>
                        <div className="sv-card-price-label">Starting</div>
                      </div>
                    </div>

                    <p className="sv-card-desc">{service.description}</p>

                    <div className="sv-card-features">
                      {service.features.map((feat) => (
                        <div key={feat} className="sv-card-feature">
                          <div className="sv-card-feature-check">
                            <svg width="9" height="9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                            </svg>
                          </div>
                          {feat}
                        </div>
                      ))}
                    </div>

                    <Link to="/booking" className="sv-card-book">
                      Book This Service
                      <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="sv-cta">
          <div className="sv-cta-inner">
            <div>
              <div className="sv-cta-eyebrow">Custom Work</div>
              <h2 className="sv-cta-title">
                Need a <span>Custom</span><br />Solution?
              </h2>
              <p className="sv-cta-sub">
                Don't see the service you need? Our technicians handle bespoke automotive work — contact us and we'll put together a quote.
              </p>
            </div>
            <div className="sv-cta-actions">
              <Link to="/contact" className="sv-btn-primary">
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Contact Us
              </Link>
              <Link to="/booking" className="sv-btn-ghost">Schedule Consultation</Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}

export default Services