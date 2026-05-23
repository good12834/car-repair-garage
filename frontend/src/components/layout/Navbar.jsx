import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import { useAuth } from '../../contexts/AuthContext'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false)
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { user, logout } = useAuth()

  const servicesDropdownRef = useRef(null)
  const profileDropdownRef = useRef(null)

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)
  const toggleServicesDropdown = () => setIsServicesDropdownOpen(!isServicesDropdownOpen)
  const toggleProfileDropdown = () => setIsProfileDropdownOpen(!isProfileDropdownOpen)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target))
        setIsServicesDropdownOpen(false)
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target))
        setIsProfileDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsServicesDropdownOpen(false)
        setIsProfileDropdownOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --crg-black: #0a0a0b;
          --crg-charcoal: #141416;
          --crg-iron: #1e1e22;
          --crg-muted: #3a3a42;
          --crg-silver: #8a8a9a;
          --crg-light: #c8c8d4;
          --crg-white: #f4f4f6;
          --crg-amber: #e8810a;
          --crg-amber-hot: #f59e0b;
          --crg-red: #c0392b;
          --crg-glow: rgba(232, 129, 10, 0.15);
          --crg-border: rgba(255,255,255,0.07);
          --crg-glass: rgba(14, 14, 18, 0.85);
        }

        .crg-font { font-family: 'Syne', sans-serif; }
        .crg-body-font { font-family: 'DM Sans', sans-serif; }

        /* Top bar */
        .crg-topbar {
          background: var(--crg-black);
          border-bottom: 1px solid var(--crg-border);
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 0.04em;
          color: var(--crg-silver);
          padding: 9px 0;
        }
        .crg-topbar a { color: var(--crg-silver); text-decoration: none; transition: color 0.2s; }
        .crg-topbar a:hover { color: var(--crg-amber); }

        .crg-social-icon {
          width: 28px; height: 28px;
          border: 1px solid var(--crg-muted);
          border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s ease;
          color: var(--crg-silver);
          cursor: pointer;
        }
        .crg-social-icon:hover {
          border-color: var(--crg-amber);
          color: var(--crg-amber);
          background: var(--crg-glow);
        }

        /* Main nav */
        .crg-nav {
          background: var(--crg-charcoal);
          border-bottom: 1px solid var(--crg-border);
          position: sticky;
          top: 0;
          z-index: 40;
          transition: all 0.3s ease;
          font-family: 'Syne', sans-serif;
        }
        .crg-nav.scrolled {
          background: var(--crg-glass);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          box-shadow: 0 4px 32px rgba(0,0,0,0.5), 0 1px 0 var(--crg-border);
        }

        /* Logo */
        .crg-logo-mark {
          width: 38px; height: 38px;
          background: linear-gradient(135deg, var(--crg-amber) 0%, var(--crg-red) 100%);
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          position: relative;
        }
        .crg-logo-mark::after {
          content: '';
          position: absolute;
          inset: 2px;
          background: var(--crg-charcoal);
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
        .crg-logo-text {
          position: relative;
          z-index: 1;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 11px;
          color: var(--crg-amber);
          letter-spacing: 0.02em;
        }
        .crg-brand-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 17px;
          color: var(--crg-white);
          letter-spacing: -0.01em;
        }
        .crg-brand-name span {
          color: var(--crg-amber);
        }

        /* Nav links */
        .crg-nav-link {
          font-family: 'Syne', sans-serif;
          font-weight: 500;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--crg-light);
          text-decoration: none;
          padding: 8px 14px;
          border-radius: 4px;
          position: relative;
          transition: color 0.2s ease;
          white-space: nowrap;
        }
        .crg-nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px; left: 14px; right: 14px;
          height: 1px;
          background: var(--crg-amber);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .crg-nav-link:hover { color: var(--crg-white); }
        .crg-nav-link:hover::after { transform: scaleX(1); }

        /* Services button */
        .crg-services-btn {
          font-family: 'Syne', sans-serif;
          font-weight: 500;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--crg-light);
          background: none;
          border: none;
          padding: 8px 14px;
          border-radius: 4px;
          position: relative;
          transition: color 0.2s ease;
          display: flex; align-items: center; gap: 5px;
          cursor: pointer;
          white-space: nowrap;
        }
        .crg-services-btn::after {
          content: '';
          position: absolute;
          bottom: 2px; left: 14px; right: 14px;
          height: 1px;
          background: var(--crg-amber);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .crg-services-btn:hover { color: var(--crg-white); }
        .crg-services-btn:hover::after { transform: scaleX(1); }
        .crg-services-btn.open { color: var(--crg-amber); }
        .crg-services-btn.open::after { transform: scaleX(1); background: var(--crg-amber); }

        /* Chevron */
        .crg-chevron {
          width: 12px; height: 12px;
          transition: transform 0.25s ease;
          stroke: currentColor;
          flex-shrink: 0;
        }
        .crg-chevron.rotated { transform: rotate(180deg); }

        /* Dropdown */
        .crg-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          left: 0;
          background: var(--crg-iron);
          border: 1px solid var(--crg-border);
          border-radius: 6px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,129,10,0.08);
          min-width: 200px;
          overflow: hidden;
          animation: dropIn 0.2s ease;
        }
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .crg-dropdown-header {
          padding: 10px 16px 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--crg-muted);
          border-bottom: 1px solid var(--crg-border);
        }
        .crg-dropdown-item {
          display: block;
          padding: 11px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: var(--crg-light);
          text-decoration: none;
          transition: all 0.15s ease;
          border-left: 2px solid transparent;
        }
        .crg-dropdown-item:hover {
          color: var(--crg-amber);
          background: rgba(232, 129, 10, 0.06);
          border-left-color: var(--crg-amber);
        }
        .crg-dropdown-empty {
          padding: 12px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          color: var(--crg-muted);
          font-style: italic;
        }

        /* Icon buttons */
        .crg-icon-btn {
          width: 36px; height: 36px;
          border: 1px solid var(--crg-muted);
          border-radius: 4px;
          background: none;
          display: flex; align-items: center; justify-content: center;
          color: var(--crg-silver);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .crg-icon-btn:hover {
          border-color: var(--crg-amber);
          color: var(--crg-amber);
          background: var(--crg-glow);
        }

        /* Language select */
        .crg-lang-select {
          background: transparent;
          border: 1px solid var(--crg-muted);
          border-radius: 4px;
          color: var(--crg-silver);
          font-family: 'Syne', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          padding: 5px 8px;
          cursor: pointer;
          outline: none;
          transition: all 0.2s ease;
          appearance: none;
          -webkit-appearance: none;
        }
        .crg-lang-select option { background: var(--crg-iron); color: var(--crg-white); }
        .crg-lang-select:hover, .crg-lang-select:focus {
          border-color: var(--crg-amber);
          color: var(--crg-amber);
        }

        /* CTA button */
        .crg-cta-btn {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--crg-black);
          background: linear-gradient(135deg, var(--crg-amber-hot), var(--crg-amber));
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
          transition: all 0.25s ease;
          box-shadow: 0 0 20px rgba(232,129,10,0.2);
        }
        .crg-cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .crg-cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(232,129,10,0.35);
        }
        .crg-cta-btn:hover::before { opacity: 1; }
        .crg-cta-btn:active { transform: translateY(0); }

        /* Login button */
        .crg-login-btn {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--crg-light);
          background: none;
          border: 1px solid var(--crg-muted);
          padding: 9px 18px;
          border-radius: 4px;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: all 0.2s ease;
        }
        .crg-login-btn:hover {
          border-color: var(--crg-light);
          color: var(--crg-white);
          background: rgba(255,255,255,0.04);
        }

        /* Notification */
        .crg-notif-btn {
          position: relative;
          background: none;
          border: 1px solid var(--crg-muted);
          border-radius: 4px;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          color: var(--crg-silver);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .crg-notif-btn:hover {
          border-color: var(--crg-amber);
          color: var(--crg-amber);
        }
        .crg-notif-badge {
          position: absolute;
          top: -5px; right: -5px;
          width: 17px; height: 17px;
          background: var(--crg-red);
          border-radius: 50%;
          border: 2px solid var(--crg-charcoal);
          font-family: 'DM Sans', sans-serif;
          font-size: 9px;
          font-weight: 700;
          color: white;
          display: flex; align-items: center; justify-content: center;
        }

        /* Profile */
        .crg-profile-btn {
          background: none;
          border: 1px solid var(--crg-muted);
          border-radius: 4px;
          display: flex; align-items: center; gap: 8px;
          padding: 6px 10px;
          color: var(--crg-light);
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .crg-profile-btn:hover {
          border-color: var(--crg-amber);
          background: var(--crg-glow);
        }
        .crg-avatar {
          width: 26px; height: 26px;
          background: linear-gradient(135deg, var(--crg-amber), var(--crg-red));
          border-radius: 3px;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif;
          font-size: 11px;
          font-weight: 800;
          color: white;
          flex-shrink: 0;
        }
        .crg-profile-name {
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.01em;
        }

        /* Profile dropdown */
        .crg-profile-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          background: var(--crg-iron);
          border: 1px solid var(--crg-border);
          border-radius: 6px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.6);
          min-width: 180px;
          overflow: hidden;
          animation: dropIn 0.2s ease;
        }
        .crg-profile-user {
          padding: 12px 16px;
          border-bottom: 1px solid var(--crg-border);
        }
        .crg-profile-user-name {
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: var(--crg-white);
        }
        .crg-profile-user-role {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          color: var(--crg-amber);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-top: 1px;
        }
        .crg-profile-link {
          display: block;
          padding: 10px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: var(--crg-light);
          text-decoration: none;
          transition: all 0.15s ease;
          border-left: 2px solid transparent;
        }
        .crg-profile-link:hover {
          color: var(--crg-amber);
          background: rgba(232,129,10,0.06);
          border-left-color: var(--crg-amber);
        }
        .crg-profile-logout {
          display: block;
          width: 100%;
          text-align: left;
          padding: 10px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #e57373;
          background: none;
          border: none;
          border-left: 2px solid transparent;
          cursor: pointer;
          transition: all 0.15s ease;
          border-top: 1px solid var(--crg-border);
        }
        .crg-profile-logout:hover {
          background: rgba(192, 57, 43, 0.1);
          border-left-color: #c0392b;
        }

        /* Divider */
        .crg-nav-divider {
          width: 1px;
          height: 16px;
          background: var(--crg-muted);
          opacity: 0.5;
        }

        /* Mobile menu */
        .crg-mobile-menu {
          border-top: 1px solid var(--crg-border);
          background: var(--crg-iron);
          animation: dropIn 0.2s ease;
        }
        .crg-mobile-link {
          display: block;
          padding: 13px 20px;
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--crg-light);
          text-decoration: none;
          border-left: 2px solid transparent;
          transition: all 0.2s ease;
        }
        .crg-mobile-link:hover {
          color: var(--crg-amber);
          border-left-color: var(--crg-amber);
          background: rgba(232,129,10,0.05);
        }
        .crg-mobile-section {
          border-top: 1px solid var(--crg-border);
          padding: 12px 20px;
        }
        .crg-mobile-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--crg-muted);
          margin-bottom: 8px;
        }
        .crg-mobile-btn-row {
          display: flex;
          gap: 10px;
          padding: 14px 20px;
          border-top: 1px solid var(--crg-border);
        }
        .crg-hamburger {
          background: none;
          border: 1px solid var(--crg-muted);
          border-radius: 4px;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          color: var(--crg-silver);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .crg-hamburger:hover {
          border-color: var(--crg-amber);
          color: var(--crg-amber);
        }
      `}</style>

      {/* Top Bar */}
      <div className="crg-topbar">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Contact info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <a href="tel:5551234567" style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (555) 123-4567
              </a>
              <a href="mailto:info@carrepairgarage.com" style={{ display: 'flex', alignItems: 'center', gap: '7px' }} className="hidden-mobile">
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@carrepairgarage.com
              </a>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <a href="https://twitter.com/carrepairgarage" target="_blank" rel="noopener noreferrer" className="crg-social-icon" aria-label="Twitter">
                <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="https://facebook.com/carrepairgarage" target="_blank" rel="noopener noreferrer" className="crg-social-icon" aria-label="Facebook">
                <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 24 16.991 24 12.073z"/>
                </svg>
              </a>
              <a href="https://discord.gg/carrepairgarage" target="_blank" rel="noopener noreferrer" className="crg-social-icon" aria-label="Discord">
                <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-4.4869 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
                </svg>
              </a>
              <a href="https://instagram.com/carrepairgarage" target="_blank" rel="noopener noreferrer" className="crg-social-icon" aria-label="Instagram">
                <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`crg-nav${isScrolled ? ' scrolled' : ''}`}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>

            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', flexShrink: 0 }}>
              <div className="crg-logo-mark">
                <span className="crg-logo-text">CRG</span>
              </div>
              <div>
                <div className="crg-brand-name">Car Repair <span>Garage</span></div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="crg-desktop-nav">
              {navLinks.slice(0, 2).map(({ to, label }) => (
                <Link key={to} to={to} className="crg-nav-link">{label}</Link>
              ))}

              {/* Services dropdown */}
              <div style={{ position: 'relative' }} ref={servicesDropdownRef}>
                <button
                  onClick={toggleServicesDropdown}
                  className={`crg-services-btn${isServicesDropdownOpen ? ' open' : ''}`}
                  aria-expanded={isServicesDropdownOpen}
                  aria-haspopup="true"
                >
                  Services
                  <svg className={`crg-chevron${isServicesDropdownOpen ? ' rotated' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isServicesDropdownOpen && (
                  <div className="crg-dropdown">
                    <div className="crg-dropdown-header">Services</div>
                    <Link to="/services" className="crg-dropdown-item" onClick={() => setIsServicesDropdownOpen(false)}>
                      All Services
                    </Link>
                    <div className="crg-dropdown-empty">No services available</div>
                  </div>
                )}
              </div>

              {navLinks.slice(2).map(({ to, label }) => (
                <Link key={to} to={to} className="crg-nav-link">{label}</Link>
              ))}
            </div>

            {/* Right actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="crg-desktop-nav">

              {/* Dark mode */}
              <button onClick={toggleDarkMode} className="crg-icon-btn" aria-label="Toggle dark mode">
                {isDarkMode ? (
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              {/* Language */}
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="crg-lang-select"
                aria-label="Select language"
              >
                <option value="en">EN</option>
                <option value="es">ES</option>
                <option value="fr">FR</option>
              </select>

              <div className="crg-nav-divider" />

              {user ? (
                <>
                  {/* Notification */}
                  <button className="crg-notif-btn" aria-label="Notifications">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    <span className="crg-notif-badge">3</span>
                  </button>

                  {/* Profile dropdown */}
                  <div style={{ position: 'relative' }} ref={profileDropdownRef}>
                    <button
                      onClick={toggleProfileDropdown}
                      className="crg-profile-btn"
                      aria-expanded={isProfileDropdownOpen}
                    >
                      <div className="crg-avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="crg-profile-name" style={{ display: 'none' }}>{user?.name}</span>
                      <svg className={`crg-chevron${isProfileDropdownOpen ? ' rotated' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {isProfileDropdownOpen && (
                      <div className="crg-profile-dropdown">
                        <div className="crg-profile-user">
                          <div className="crg-profile-user-name">{user?.name}</div>
                          <div className="crg-profile-user-role">{user?.role}</div>
                        </div>
                        <Link
                          to={user?.role === 'customer' ? '/customer-dashboard' : user?.role === 'employee' ? '/staff/dashboard' : '/admin/dashboard'}
                          className="crg-profile-link"
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          Dashboard
                        </Link>
                        <Link to="/settings" className="crg-profile-link" onClick={() => setIsProfileDropdownOpen(false)}>
                          Settings
                        </Link>
                        <button
                          onClick={() => { logout(); setIsProfileDropdownOpen(false) }}
                          className="crg-profile-logout"
                        >
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="crg-login-btn">Login</Link>
                  <Link to="/booking" className="crg-cta-btn">Book Now</Link>
                </>
              )}

              {/* Mobile hamburger */}
              <button
                onClick={toggleMobileMenu}
                className="crg-hamburger crg-mobile-only"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle menu"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="crg-mobile-menu">
              <nav>
                {navLinks.map(({ to, label }) => (
                  <Link key={to} to={to} className="crg-mobile-link" onClick={() => setIsMobileMenuOpen(false)}>
                    {label}
                  </Link>
                ))}
                <Link to="/services" className="crg-mobile-link" onClick={() => setIsMobileMenuOpen(false)}>
                  Services
                </Link>
              </nav>

              <div className="crg-mobile-section">
                <div className="crg-mobile-label">Language</div>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'var(--crg-charcoal)',
                    border: '1px solid var(--crg-muted)',
                    borderRadius: '4px',
                    color: 'var(--crg-light)',
                    fontFamily: 'Syne, sans-serif',
                    fontSize: '13px',
                    padding: '9px 12px',
                    outline: 'none'
                  }}
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                </select>
              </div>

              <div className="crg-mobile-section">
                <button
                  onClick={toggleDarkMode}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    background: 'none', border: 'none',
                    color: 'var(--crg-light)', cursor: 'pointer',
                    fontFamily: 'Syne, sans-serif', fontSize: '13px',
                    fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase'
                  }}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d={isDarkMode
                        ? "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                        : "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      } />
                  </svg>
                  {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
              </div>

              {!user && (
                <div className="crg-mobile-btn-row">
                  <Link to="/login" className="crg-login-btn" style={{ flex: 1, textAlign: 'center' }}>Login</Link>
                  <Link to="/booking" className="crg-cta-btn" style={{ flex: 1, textAlign: 'center' }}>Book Now</Link>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Responsive helpers */}
      <style>{`
        @media (max-width: 768px) {
          .crg-desktop-nav { display: none !important; }
          .crg-mobile-only { display: flex !important; }
          .hidden-mobile { display: none !important; }
        }
        @media (min-width: 769px) {
          .crg-mobile-only { display: none !important; }
        }
      `}</style>
    </>
  )
}

export default Navbar