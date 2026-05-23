import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const contactInfo = [
  {
    key: 'address',
    label: 'Address',
    value: '123 Main Street\nCity, State 12345\nUnited States',
    sub: 'Come visit us in person',
    link: 'https://maps.google.com',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
  {
    key: 'phone',
    label: 'Phone',
    value: '(555) 123-4567',
    sub: 'Mon–Fri 8AM–6PM · Sat 8AM–4PM',
    link: 'tel:+15551234567',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
  },
  {
    key: 'email',
    label: 'Email',
    value: 'info@carrepairgarage.com',
    sub: 'We respond within 24 hours',
    link: 'mailto:info@carrepairgarage.com',
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
  },
  {
    key: 'hours',
    label: 'Hours',
    value: 'Mon–Fri: 8:00 AM – 6:00 PM\nSaturday: 8:00 AM – 4:00 PM\nSunday: Closed',
    sub: 'Emergency towing available 24/7',
    link: null,
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
]

const subjects = [
  'General Inquiry',
  'Service Quote',
  'Appointment Scheduling',
  'Emergency Service',
  'Other',
]

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    subject: 'General Inquiry', message: '',
  })
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setFormData(prev => ({ ...prev, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setFormData({ firstName: '', lastName: '', email: '', phone: '', subject: 'General Inquiry', message: '' })
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--ct-black)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --ct-black:    #0a0a0b;
          --ct-charcoal: #141416;
          --ct-iron:     #1e1e22;
          --ct-muted:    #3a3a42;
          --ct-silver:   #8a8a9a;
          --ct-light:    #c8c8d4;
          --ct-white:    #f4f4f6;
          --ct-amber:    #e8810a;
          --ct-amber-h:  #f59e0b;
          --ct-red:      #c0392b;
          --ct-border:   rgba(255,255,255,0.07);
          --ct-glow:     rgba(232,129,10,0.10);
        }

        .ct { font-family: 'DM Sans', sans-serif; }

        /* ── HERO ── */
        .ct-hero {
          background: var(--ct-charcoal);
          border-bottom: 1px solid var(--ct-border);
          padding: 96px 0 80px;
          position: relative; overflow: hidden;
        }
        .ct-hero::before {
          content: ''; position: absolute;
          bottom: -20%; left: -5%; width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,129,10,0.05) 0%, transparent 70%);
          pointer-events: none;
        }
        .ct-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: center;
        }
        .ct-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--ct-amber); margin-bottom: 18px;
          display: flex; align-items: center; gap: 12px;
        }
        .ct-eyebrow::before { content: ''; width: 24px; height: 1px; background: var(--ct-amber); }
        .ct-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(44px, 6vw, 76px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--ct-white); line-height: 1.0; margin-bottom: 20px;
        }
        .ct-hero-title span { color: var(--ct-amber); }
        .ct-hero-sub {
          font-size: 15px; font-weight: 300; line-height: 1.8; color: var(--ct-silver);
        }

        /* Hero right: emergency card */
        .ct-emergency-card {
          background: var(--ct-iron);
          border: 1px solid var(--ct-border);
          border-left: 2px solid var(--ct-red);
          border-radius: 6px; padding: 28px 28px 28px 26px;
          display: flex; flex-direction: column; gap: 20px;
        }
        .ct-emergency-badge {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--ct-red);
        }
        .ct-emergency-dot {
          width: 7px; height: 7px; border-radius: 50%; background: var(--ct-red);
          box-shadow: 0 0 8px rgba(192,57,43,0.6); animation: ctPulse 1.5s infinite;
        }
        @keyframes ctPulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        .ct-emergency-title {
          font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800;
          color: var(--ct-white); letter-spacing: -0.02em; line-height: 1.2;
        }
        .ct-emergency-body { font-size: 13px; color: var(--ct-silver); line-height: 1.7; }
        .ct-emergency-num {
          font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800;
          color: var(--ct-amber); letter-spacing: -0.02em; text-decoration: none;
          display: flex; align-items: center; gap: 10px; transition: opacity 0.2s;
        }
        .ct-emergency-num:hover { opacity: 0.8; }
        .ct-emergency-avail {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase; color: #22c55e;
          display: flex; align-items: center; gap: 6px;
        }
        .ct-avail-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #22c55e;
          box-shadow: 0 0 8px rgba(34,197,94,0.5); animation: ctPulse 2s infinite;
        }

        /* ── MAIN SECTION ── */
        .ct-main {
          padding: 80px 0 100px; background: var(--ct-black);
        }
        .ct-main-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 40px;
          display: grid; grid-template-columns: 1fr 1.4fr; gap: 64px; align-items: start;
        }

        /* ── CONTACT INFO PANEL ── */
        .ct-section-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--ct-amber); margin-bottom: 14px;
          display: flex; align-items: center; gap: 12px;
        }
        .ct-section-label::before { content: ''; width: 20px; height: 1px; background: var(--ct-amber); }
        .ct-section-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(28px, 3.5vw, 42px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--ct-white); line-height: 1.05;
          margin-bottom: 40px;
        }
        .ct-section-heading span { color: var(--ct-amber); }

        .ct-info-cards {
          display: flex; flex-direction: column; gap: 1px;
          border: 1px solid var(--ct-border); border-radius: 6px;
          overflow: hidden; background: var(--ct-border);
        }
        .ct-info-card {
          background: var(--ct-charcoal); padding: 22px 24px;
          display: flex; gap: 16px; align-items: flex-start;
          text-decoration: none; position: relative; overflow: hidden;
          transition: background 0.2s;
        }
        a.ct-info-card:hover { background: var(--ct-iron); }
        .ct-info-card::before {
          content: ''; position: absolute;
          left: 0; top: 0; bottom: 0; width: 2px;
          background: var(--ct-amber);
          transform: scaleY(0); transform-origin: bottom;
          transition: transform 0.3s ease;
        }
        a.ct-info-card:hover::before { transform: scaleY(1); }
        .ct-info-icon {
          width: 40px; height: 40px; flex-shrink: 0; border-radius: 4px;
          border: 1px solid var(--ct-muted);
          display: flex; align-items: center; justify-content: center;
          color: var(--ct-amber); transition: all 0.2s;
        }
        a.ct-info-card:hover .ct-info-icon { border-color: var(--ct-amber); background: var(--ct-glow); }
        .ct-info-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase; color: var(--ct-muted);
          margin-bottom: 5px;
        }
        .ct-info-value {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--ct-white); line-height: 1.5; white-space: pre-line;
        }
        .ct-info-sub {
          font-size: 11px; color: var(--ct-muted); margin-top: 4px;
          display: flex; align-items: center; gap: 5px;
        }

        /* Map */
        .ct-map-wrap {
          margin-top: 24px; border-radius: 4px; overflow: hidden;
          border: 1px solid var(--ct-border); aspect-ratio: 16/9;
        }
        .ct-map-wrap iframe {
          width: 100%; height: 100%; display: block; filter: grayscale(0.6) invert(0.85) hue-rotate(180deg);
        }

        /* ── FORM PANEL ── */
        .ct-form-panel {
          background: var(--ct-charcoal);
          border: 1px solid var(--ct-border); border-radius: 6px;
          overflow: hidden;
        }
        .ct-form-header {
          padding: 28px 32px;
          border-bottom: 1px solid var(--ct-border);
        }
        .ct-form-body { padding: 28px 32px 36px; }
        .ct-form-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
        }
        .ct-form-full { grid-column: span 2; }
        .ct-field-label {
          display: block;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--ct-muted); margin-bottom: 7px;
        }
        .ct-field-input, .ct-field-select, .ct-field-textarea {
          width: 100%; box-sizing: border-box;
          background: var(--ct-iron); border: 1px solid var(--ct-muted);
          border-radius: 4px; padding: 12px 16px;
          font-family: 'DM Sans', sans-serif; font-size: 14px;
          color: var(--ct-white); outline: none;
          transition: border-color 0.2s, background 0.2s;
          appearance: none; -webkit-appearance: none;
        }
        .ct-field-input::placeholder, .ct-field-textarea::placeholder { color: var(--ct-muted); }
        .ct-field-input:focus, .ct-field-select:focus, .ct-field-textarea:focus {
          border-color: var(--ct-amber); background: var(--ct-charcoal);
        }
        .ct-field-select { cursor: pointer; }
        .ct-select-wrap { position: relative; }
        .ct-select-arrow {
          position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          color: var(--ct-muted); pointer-events: none;
        }
        .ct-field-textarea { resize: vertical; min-height: 120px; }
        .ct-field-select option { background: var(--ct-iron); color: var(--ct-white); }

        /* Submit */
        .ct-submit-row {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: 24px; gap: 16px; flex-wrap: wrap;
        }
        .ct-submit-note {
          font-size: 12px; color: var(--ct-muted);
          display: flex; align-items: center; gap: 6px;
        }
        .ct-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ct-black);
          background: linear-gradient(135deg, var(--ct-amber-h), var(--ct-amber));
          border: none; padding: 14px 28px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.25s ease; box-shadow: 0 0 20px rgba(232,129,10,0.2);
        }
        .ct-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(232,129,10,0.35); }

        /* Success */
        .ct-success {
          display: flex; align-items: center; gap: 12px;
          background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.25);
          border-radius: 4px; padding: 14px 18px; margin-top: 20px;
        }
        .ct-success-icon { color: #22c55e; flex-shrink: 0; }
        .ct-success-text {
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: #86efac;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .ct-hero-inner { grid-template-columns: 1fr; gap: 48px; }
          .ct-main-inner { grid-template-columns: 1fr; gap: 48px; }
        }
        @media (max-width: 640px) {
          .ct-hero { padding: 72px 0 56px; }
          .ct-hero-inner, .ct-main-inner { padding: 0 20px; }
          .ct-form-grid { grid-template-columns: 1fr; }
          .ct-form-full { grid-column: span 1; }
          .ct-form-body, .ct-form-header { padding: 20px; }
        }
      `}</style>

      <Navbar />
      <main className="ct" style={{ flex: 1 }}>

        {/* ── HERO ── */}
        <section className="ct-hero">
          <div className="ct-hero-inner">
            <div>
              <div className="ct-eyebrow">Reach Out</div>
              <h1 className="ct-hero-title">
                Let's Talk<br />About Your <span>Vehicle</span>
              </h1>
              <p className="ct-hero-sub">
                Our team is ready to help with quotes, scheduling, and any questions about your vehicle. Reach us by phone, email, or use the form — we respond within 24 hours.
              </p>
            </div>

            <div className="ct-emergency-card">
              <div className="ct-emergency-badge">
                <div className="ct-emergency-dot" />
                Emergency Line
              </div>
              <div className="ct-emergency-title">Need Roadside<br />Assistance Now?</div>
              <p className="ct-emergency-body">
                Breakdown, accident, or lockout — our 24/7 towing and roadside assistance team is always on call.
              </p>
              <a href="tel:+15551234567" className="ct-emergency-num">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                (555) 123-4567
              </a>
              <div className="ct-emergency-avail">
                <div className="ct-avail-dot" />
                Available 24 hours · 7 days a week
              </div>
            </div>
          </div>
        </section>

        {/* ── MAIN ── */}
        <section className="ct-main">
          <div className="ct-main-inner">

            {/* LEFT: Contact info + map */}
            <div>
              <div className="ct-section-label">Find Us</div>
              <h2 className="ct-section-heading">Get in <span>Touch</span></h2>

              <div className="ct-info-cards">
                {contactInfo.map(({ key, label, value, sub, link, icon }) => {
                  const El = link ? 'a' : 'div'
                  const props = link ? { href: link, target: key === 'address' ? '_blank' : undefined, rel: key === 'address' ? 'noopener noreferrer' : undefined } : {}
                  return (
                    <El key={key} className="ct-info-card" {...props}>
                      <div className="ct-info-icon">{icon}</div>
                      <div>
                        <div className="ct-info-label">{label}</div>
                        <div className="ct-info-value">{value}</div>
                        {sub && (
                          <div className="ct-info-sub">
                            <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                            {sub}
                          </div>
                        )}
                      </div>
                    </El>
                  )
                })}
              </div>

              <div className="ct-map-wrap">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412643746714!2d-73.98784868459418!3d40.75889597932798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2588f046706e15%3A0x302478731cf5780!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Car Repair Garage Location"
                />
              </div>
            </div>

            {/* RIGHT: Form */}
            <div>
              <div className="ct-section-label">Send a Message</div>
              <h2 className="ct-section-heading">How Can We <span>Help?</span></h2>

              <div className="ct-form-panel">
                <div className="ct-form-header">
                  <div style={{
                    fontFamily: 'Syne, sans-serif', fontSize: '15px', fontWeight: 700,
                    color: 'var(--ct-white)', letterSpacing: '-0.01em', marginBottom: '4px',
                  }}>
                    Contact Form
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--ct-silver)' }}>
                    All fields marked as required must be filled in.
                  </div>
                </div>

                <div className="ct-form-body">
                  <form onSubmit={handleSubmit}>
                    <div className="ct-form-grid">
                      <div>
                        <label className="ct-field-label">First Name *</label>
                        <input
                          type="text" name="firstName" required
                          className="ct-field-input" placeholder="John"
                          value={formData.firstName} onChange={set('firstName')}
                        />
                      </div>
                      <div>
                        <label className="ct-field-label">Last Name *</label>
                        <input
                          type="text" name="lastName" required
                          className="ct-field-input" placeholder="Doe"
                          value={formData.lastName} onChange={set('lastName')}
                        />
                      </div>
                      <div className="ct-form-full">
                        <label className="ct-field-label">Email Address *</label>
                        <input
                          type="email" name="email" required
                          className="ct-field-input" placeholder="john@example.com"
                          value={formData.email} onChange={set('email')}
                        />
                      </div>
                      <div className="ct-form-full">
                        <label className="ct-field-label">Phone Number</label>
                        <input
                          type="tel" name="phone"
                          className="ct-field-input" placeholder="(555) 123-4567"
                          value={formData.phone} onChange={set('phone')}
                        />
                      </div>
                      <div className="ct-form-full">
                        <label className="ct-field-label">Subject</label>
                        <div className="ct-select-wrap">
                          <select
                            name="subject" className="ct-field-select"
                            value={formData.subject} onChange={set('subject')}
                          >
                            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                          <div className="ct-select-arrow">
                            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="ct-form-full">
                        <label className="ct-field-label">Message *</label>
                        <textarea
                          name="message" required
                          className="ct-field-textarea"
                          placeholder="Tell us how we can help you…"
                          value={formData.message} onChange={set('message')}
                        />
                      </div>
                    </div>

                    <div className="ct-submit-row">
                      <div className="ct-submit-note">
                        <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                        </svg>
                        Your info is kept private
                      </div>
                      <button type="submit" className="ct-btn-primary">
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                        </svg>
                        Send Message
                      </button>
                    </div>

                    {sent && (
                      <div className="ct-success">
                        <div className="ct-success-icon">
                          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
                          </svg>
                        </div>
                        <div className="ct-success-text">
                          Message sent — we'll reply within 24 hours.
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </div>

              {/* Quick links below form */}
              <div style={{
                marginTop: '20px', padding: '18px 20px',
                background: 'var(--ct-iron)', border: '1px solid var(--ct-border)',
                borderRadius: '4px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: '16px', flexWrap: 'wrap',
              }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--ct-light)' }}>
                  Prefer to book directly?
                </div>
                <Link
                  to="/booking"
                  style={{
                    fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '11px',
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--ct-black)', textDecoration: 'none',
                    background: 'linear-gradient(135deg, var(--ct-amber-h), var(--ct-amber))',
                    padding: '11px 20px', borderRadius: '3px',
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    transition: 'all 0.2s', boxShadow: '0 0 16px rgba(232,129,10,0.15)',
                  }}
                >
                  <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  Book Appointment
                </Link>
              </div>
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}

export default Contact