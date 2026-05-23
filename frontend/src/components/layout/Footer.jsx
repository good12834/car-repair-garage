import React, { useState } from 'react'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      console.log('Subscribed with email:', email)
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    }
  }

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About Us' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
  ]

  const hours = [
    { day: 'Mon — Fri', time: '8:00 AM – 6:00 PM', closed: false },
    { day: 'Saturday', time: '8:00 AM – 4:00 PM', closed: false },
    { day: 'Sunday', time: 'Closed', closed: true },
  ]

  const socials = [
    {
      label: 'Facebook',
      href: 'https://facebook.com/carrepairgarage',
      icon: (
        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 24 16.991 24 12.073z"/>
        </svg>
      )
    },
    {
      label: 'Twitter',
      href: 'https://twitter.com/carrepairgarage',
      icon: (
        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
        </svg>
      )
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com/carrepairgarage',
      icon: (
        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    {
      label: 'YouTube',
      href: 'https://youtube.com/carrepairgarage',
      icon: (
        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
        </svg>
      )
    },
    {
      label: 'Discord',
      href: 'https://discord.gg/carrepairgarage',
      icon: (
        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-4.4869 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
        </svg>
      )
    },
  ]

  return (
    <footer style={{ background: 'var(--crg-black, #0a0a0b)', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .ftr-root {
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
          font-family: 'DM Sans', sans-serif;
          color: var(--silver);
        }

        .ftr-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* Top strip with logo + tagline */
        .ftr-top {
          padding: 56px 0 40px;
          border-bottom: 1px solid var(--border);
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 40px;
        }
        @media (max-width: 640px) {
          .ftr-top { grid-template-columns: 1fr; gap: 24px; }
        }

        .ftr-brand { display: flex; align-items: center; gap: 14px; }
        .ftr-logo-mark {
          width: 44px; height: 44px; flex-shrink: 0;
          background: linear-gradient(135deg, var(--amber-hot), var(--red));
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }
        .ftr-logo-mark::after {
          content: '';
          position: absolute;
          inset: 2px;
          background: var(--black);
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
        .ftr-logo-text {
          position: relative; z-index: 1;
          font-family: 'Syne', sans-serif;
          font-weight: 800; font-size: 11px;
          color: var(--amber); letter-spacing: 0.02em;
        }
        .ftr-brand-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700; font-size: 18px;
          color: var(--white); letter-spacing: -0.01em;
          line-height: 1.2;
        }
        .ftr-brand-name span { color: var(--amber); }
        .ftr-tagline {
          font-size: 12px; letter-spacing: 0.04em;
          color: var(--muted); margin-top: 2px;
          text-transform: uppercase;
        }

        /* Badge */
        .ftr-badge {
          display: flex; align-items: center; gap: 8px;
          background: var(--iron);
          border: 1px solid var(--border);
          border-radius: 4px;
          padding: 10px 16px;
          white-space: nowrap;
        }
        .ftr-badge-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px rgba(34, 197, 94, 0.5);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .ftr-badge-text {
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--light);
        }

        /* Main grid */
        .ftr-grid {
          padding: 48px 0;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.3fr;
          gap: 48px;
        }
        @media (max-width: 1024px) {
          .ftr-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
        }
        @media (max-width: 560px) {
          .ftr-grid { grid-template-columns: 1fr; gap: 32px; }
        }

        /* Section label */
        .ftr-section-label {
          font-family: 'Syne', sans-serif;
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--amber);
          margin-bottom: 20px;
          display: flex; align-items: center; gap: 10px;
        }
        .ftr-section-label::after {
          content: '';
          flex: 1; height: 1px;
          background: linear-gradient(to right, var(--muted), transparent);
        }

        /* Quick links */
        .ftr-link {
          display: flex; align-items: center; gap: 10px;
          color: var(--silver);
          text-decoration: none;
          font-size: 13px; font-weight: 400;
          padding: 6px 0;
          border-left: 2px solid transparent;
          padding-left: 0;
          transition: all 0.2s ease;
        }
        .ftr-link-arrow {
          width: 14px; height: 14px;
          border: 1px solid var(--muted);
          border-radius: 2px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s ease;
          color: var(--muted);
        }
        .ftr-link:hover { color: var(--white); padding-left: 4px; }
        .ftr-link:hover .ftr-link-arrow {
          border-color: var(--amber);
          background: var(--glow);
          color: var(--amber);
        }

        /* Social icons */
        .ftr-social-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
          margin-top: 4px;
        }
        .ftr-social {
          aspect-ratio: 1;
          border: 1px solid var(--muted);
          border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--silver);
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .ftr-social:hover {
          border-color: var(--amber);
          color: var(--amber);
          background: var(--glow);
          transform: translateY(-2px);
        }
        .ftr-social-caption {
          font-size: 11px; letter-spacing: 0.04em;
          color: var(--muted); margin-top: 12px;
          line-height: 1.6;
        }

        /* Newsletter */
        .ftr-input-row {
          display: flex;
          border: 1px solid var(--muted);
          border-radius: 4px;
          overflow: hidden;
          transition: border-color 0.2s ease;
          background: var(--iron);
        }
        .ftr-input-row:focus-within { border-color: var(--amber); }
        .ftr-input {
          flex: 1;
          background: none;
          border: none;
          outline: none;
          padding: 11px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: var(--white);
        }
        .ftr-input::placeholder { color: var(--muted); }
        .ftr-submit {
          background: linear-gradient(135deg, var(--amber-hot), var(--amber));
          border: none;
          padding: 0 16px;
          color: var(--black);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }
        .ftr-submit:hover {
          background: linear-gradient(135deg, #fbbf24, var(--amber-hot));
        }
        .ftr-success {
          display: flex; align-items: center; gap: 10px;
          background: rgba(34, 197, 94, 0.08);
          border: 1px solid rgba(34, 197, 94, 0.25);
          border-radius: 4px;
          padding: 12px 14px;
          font-size: 13px;
          color: #86efac;
        }
        .ftr-disclaimer {
          font-size: 11px;
          color: var(--muted);
          margin-top: 10px;
          display: flex; align-items: center; gap: 6px;
        }

        /* Contact info */
        .ftr-contact-item {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 8px 0;
          border-bottom: 1px solid var(--border);
        }
        .ftr-contact-item:last-child { border-bottom: none; }
        .ftr-contact-icon {
          width: 28px; height: 28px; flex-shrink: 0;
          border: 1px solid var(--muted);
          border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          color: var(--amber);
          margin-top: 1px;
        }
        .ftr-contact-label {
          font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--muted); margin-bottom: 2px;
          font-family: 'Syne', sans-serif; font-weight: 600;
        }
        .ftr-contact-value {
          font-size: 13px; color: var(--light); line-height: 1.4;
        }

        /* Hours */
        .ftr-hours { margin-top: 24px; }
        .ftr-hour-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 6px 0;
          border-bottom: 1px solid var(--border);
          font-size: 12px;
        }
        .ftr-hour-row:last-child { border-bottom: none; }
        .ftr-hour-day { color: var(--silver); }
        .ftr-hour-time { color: var(--light); font-weight: 500; }
        .ftr-hour-time.closed {
          color: var(--red);
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
        }

        /* Bottom bar */
        .ftr-bottom {
          border-top: 1px solid var(--border);
          padding: 20px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .ftr-copy {
          font-size: 12px; color: var(--muted);
          display: flex; align-items: center; gap: 8px;
        }
        .ftr-copy-dot {
          width: 3px; height: 3px; border-radius: 50%;
          background: var(--muted);
        }
        .ftr-legal {
          display: flex; align-items: center; gap: 20px;
        }
        .ftr-legal-link {
          font-size: 11px; letter-spacing: 0.04em;
          color: var(--muted); text-decoration: none;
          text-transform: uppercase;
          font-family: 'Syne', sans-serif; font-weight: 600;
          transition: color 0.2s ease;
        }
        .ftr-legal-link:hover { color: var(--amber); }
        .ftr-legal-sep {
          width: 1px; height: 12px;
          background: var(--muted); opacity: 0.4;
        }
      `}</style>

      <div className="ftr-root">
        <div className="ftr-inner">

          {/* Top: Brand + Open status */}
          <div className="ftr-top">
            <div className="ftr-brand">
              <div className="ftr-logo-mark">
                <span className="ftr-logo-text">CRG</span>
              </div>
              <div>
                <div className="ftr-brand-name">Car Repair <span>Garage</span></div>
                <div className="ftr-tagline">Precision · Performance · Trust</div>
              </div>
            </div>
            <div className="ftr-badge">
              <div className="ftr-badge-dot" />
              <span className="ftr-badge-text">Open Today · Until 6 PM</span>
            </div>
          </div>

          {/* Main grid */}
          <div className="ftr-grid">

            {/* Quick Links */}
            <div>
              <div className="ftr-section-label">Navigation</div>
              <nav>
                {quickLinks.map(({ href, label }) => (
                  <a key={href} href={href} className="ftr-link">
                    <span className="ftr-link-arrow">
                      <svg width="8" height="8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/>
                      </svg>
                    </span>
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Social */}
            <div>
              <div className="ftr-section-label">Follow Us</div>
              <div className="ftr-social-grid">
                {socials.map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ftr-social"
                    aria-label={label}
                    title={label}
                  >
                    {icon}
                  </a>
                ))}
              </div>
              <p className="ftr-social-caption">
                Stay connected for tips, offers,<br />and garage updates.
              </p>
            </div>

            {/* Newsletter */}
            <div>
              <div className="ftr-section-label">Newsletter</div>
              <p style={{ fontSize: '13px', lineHeight: '1.6', marginBottom: '16px', color: 'var(--silver)' }}>
                Exclusive offers and service updates — delivered to your inbox.
              </p>

              {subscribed ? (
                <div className="ftr-success">
                  <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
                  </svg>
                  You're subscribed!
                </div>
              ) : (
                <form onSubmit={handleSubscribe}>
                  <div className="ftr-input-row">
                    <input
                      type="email"
                      className="ftr-input"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="ftr-submit" aria-label="Subscribe">
                      <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                      </svg>
                    </button>
                  </div>
                  <div className="ftr-disclaimer">
                    <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                    </svg>
                    No spam, ever. Unsubscribe anytime.
                  </div>
                </form>
              )}
            </div>

            {/* Contact + Hours */}
            <div>
              <div className="ftr-section-label">Contact</div>

              <div className="ftr-contact-item">
                <div className="ftr-contact-icon">
                  <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <div className="ftr-contact-label">Phone</div>
                  <div className="ftr-contact-value">(555) 123-4567</div>
                </div>
              </div>

              <div className="ftr-contact-item">
                <div className="ftr-contact-icon">
                  <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <div className="ftr-contact-label">Email</div>
                  <div className="ftr-contact-value">info@carrepairgarage.com</div>
                </div>
              </div>

              <div className="ftr-contact-item">
                <div className="ftr-contact-icon">
                  <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <div className="ftr-contact-label">Address</div>
                  <div className="ftr-contact-value">123 Main St<br />City, State 12345</div>
                </div>
              </div>

              <div className="ftr-hours">
                <div style={{
                  fontFamily: 'Syne, sans-serif', fontSize: '10px',
                  fontWeight: 700, letterSpacing: '0.14em',
                  textTransform: 'uppercase', color: 'var(--amber)',
                  marginBottom: '10px'
                }}>
                  Hours
                </div>
                {hours.map(({ day, time, closed }) => (
                  <div key={day} className="ftr-hour-row">
                    <span className="ftr-hour-day">{day}</span>
                    <span className={`ftr-hour-time${closed ? ' closed' : ''}`}>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="ftr-bottom">
            <div className="ftr-copy">
              <span>© 2024 Car Repair Garage</span>
              <div className="ftr-copy-dot" />
              <span>All rights reserved</span>
            </div>
            <div className="ftr-legal">
              <a href="/privacy" className="ftr-legal-link">Privacy</a>
              <div className="ftr-legal-sep" />
              <a href="/terms" className="ftr-legal-link">Terms</a>
              <div className="ftr-legal-sep" />
              <a href="/sitemap" className="ftr-legal-link">Sitemap</a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer