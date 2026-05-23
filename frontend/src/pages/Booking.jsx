import React, { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

/* ── DATA ─────────────────────────────────────── */
const services = [
  {
    id: 'oil-change',
    name: 'Oil Change',
    price: '$49.99',
    duration: '30 min',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
      </svg>
    ),
  },
  {
    id: 'brake-service',
    name: 'Brake Service',
    price: '$149.99',
    duration: '1 hr',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
      </svg>
    ),
  },
  {
    id: 'tire-rotation',
    name: 'Tire Rotation',
    price: '$24.99',
    duration: '15 min',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" strokeWidth="1.8"/>
        <path strokeLinecap="round" strokeWidth="1.8" d="M12 3v3M12 18v3M3 12h3M18 12h3"/>
      </svg>
    ),
  },
  {
    id: 'engine-tuneup',
    name: 'Engine Tune-up',
    price: '$199.99',
    duration: '2 hrs',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    id: 'battery-replacement',
    name: 'Battery Replacement',
    price: '$129.99',
    duration: '45 min',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
  },
  {
    id: 'ac-repair',
    name: 'AC Repair',
    price: '$89.99',
    duration: '1.5 hrs',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
      </svg>
    ),
  },
  {
    id: 'transmission-service',
    name: 'Transmission Service',
    price: '$149.99',
    duration: '1.5 hrs',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
      </svg>
    ),
  },
  {
    id: 'emergency-towing',
    name: 'Emergency Towing',
    price: '$75.00',
    duration: 'Varies',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
      </svg>
    ),
  },
  {
    id: 'full-diagnostic-scan',
    name: 'Full Diagnostic Scan',
    price: '$99.99',
    duration: '45 min',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
      </svg>
    ),
  },
]

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
]

const stepLabels = ['Service', 'Date', 'Time', 'Details']

/* ── HELPERS ──────────────────────────────────── */
const getAvailableDates = () => {
  const dates = []
  const today = new Date()
  for (let i = 0; i < 30; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    dates.push(d)
  }
  return dates
}

const convertTo24Hour = (timeStr) => {
  const [time, period] = timeStr.split(' ')
  let [hours, minutes] = time.split(':')
  hours = parseInt(hours)
  if (period === 'PM' && hours !== 12) hours += 12
  if (period === 'AM' && hours === 12) hours = 0
  return `${String(hours).padStart(2, '0')}:${minutes}`
}

const formatPhone = (value) => {
  const c = value.replace(/\D/g, '')
  if (c.length <= 3) return c
  if (c.length <= 6) return `(${c.slice(0,3)}) ${c.slice(3)}`
  return `(${c.slice(0,3)}) ${c.slice(3,6)}-${c.slice(6,10)}`
}

/* ── COMPONENT ────────────────────────────────── */
const Booking = () => {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState('')
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const availableDates = getAvailableDates()
  const currentService = services.find(s => s.id === selectedService)

  // Build the calendar grid (pad first day of first available date)
  const calStart = availableDates[0]
  const paddingDays = calStart.getDay() // 0 = Sun
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const handleServiceSelect = (id) => { setSelectedService(id); setStep(2) }
  const handleDateSelect = (date) => { setSelectedDate(date); setStep(3) }
  const handleTimeSelect = (time) => { setSelectedTime(time); setStep(4) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const fd = new FormData(e.target)
    const payload = {
      customerName: fd.get('firstName') + ' ' + fd.get('lastName'),
      customerEmail: fd.get('email'),
      customerPhone: fd.get('phone'),
      vehicleInfo: fd.get('vehicle'),
      serviceType: currentService?.name || '',
      appointmentDate: selectedDate?.toISOString().split('T')[0],
      appointmentTime: selectedTime ? convertTo24Hour(selectedTime) : null,
      notes: fd.get('notes') || '',
    }
    try {
      const res = await fetch('http://localhost:5001/api/appointments/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await res.json()
      if (res.ok) {
        setSubmitted(true)
      } else {
        alert(`Failed: ${result.error || 'Please try again.'}`)
      }
    } catch {
      alert('Connection error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const resetAll = () => {
    setStep(1); setSelectedService(''); setSelectedDate(null)
    setSelectedTime(null); setPhone(''); setSubmitted(false)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bk-black)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --bk-black:    #0a0a0b;
          --bk-charcoal: #141416;
          --bk-iron:     #1e1e22;
          --bk-muted:    #3a3a42;
          --bk-silver:   #8a8a9a;
          --bk-light:    #c8c8d4;
          --bk-white:    #f4f4f6;
          --bk-amber:    #e8810a;
          --bk-amber-h:  #f59e0b;
          --bk-red:      #c0392b;
          --bk-border:   rgba(255,255,255,0.07);
          --bk-glow:     rgba(232,129,10,0.10);
        }

        .bk { font-family: 'DM Sans', sans-serif; }

        /* ── HERO ── */
        .bk-hero {
          background: var(--bk-charcoal);
          border-bottom: 1px solid var(--bk-border);
          padding: 80px 0 64px;
          position: relative; overflow: hidden;
        }
        .bk-hero::before {
          content: ''; position: absolute;
          top: -30%; right: -5%; width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232,129,10,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .bk-hero-inner {
          max-width: 900px; margin: 0 auto; padding: 0 40px; text-align: center;
        }
        .bk-eyebrow {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--bk-amber); margin-bottom: 18px;
          display: flex; align-items: center; justify-content: center; gap: 12px;
        }
        .bk-eyebrow::before, .bk-eyebrow::after { content: ''; width: 24px; height: 1px; background: var(--bk-amber); }
        .bk-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(40px, 6vw, 68px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--bk-white); line-height: 1.0; margin-bottom: 16px;
        }
        .bk-hero-title span { color: var(--bk-amber); }
        .bk-hero-sub {
          font-size: 15px; font-weight: 300; line-height: 1.8; color: var(--bk-silver);
        }

        /* ── STEPPER ── */
        .bk-stepper-bar {
          background: var(--bk-iron); border-bottom: 1px solid var(--bk-border);
          position: sticky; top: 64px; z-index: 30;
        }
        .bk-stepper-inner {
          max-width: 900px; margin: 0 auto; padding: 0 40px;
          display: flex; align-items: stretch;
        }
        .bk-step {
          flex: 1; display: flex; align-items: center; justify-content: center; gap: 10px;
          padding: 14px 8px; position: relative; cursor: default;
          transition: background 0.2s;
        }
        .bk-step.done { cursor: pointer; }
        .bk-step.done:hover { background: rgba(255,255,255,0.03); }
        .bk-step::after {
          content: ''; position: absolute;
          bottom: 0; left: 8px; right: 8px; height: 2px;
          background: var(--bk-amber);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.3s ease;
        }
        .bk-step.active::after { transform: scaleX(1); }
        .bk-step-num {
          width: 24px; height: 24px; border-radius: 3px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 800;
          border: 1px solid var(--bk-muted); color: var(--bk-muted);
          transition: all 0.2s;
        }
        .bk-step.active .bk-step-num, .bk-step.done .bk-step-num {
          border-color: var(--bk-amber); color: var(--bk-amber); background: var(--bk-glow);
        }
        .bk-step.done .bk-step-num { background: var(--bk-amber); color: var(--bk-black); border-color: var(--bk-amber); }
        .bk-step-label {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--bk-muted); transition: color 0.2s;
        }
        .bk-step.active .bk-step-label { color: var(--bk-amber); }
        .bk-step.done .bk-step-label { color: var(--bk-light); }

        /* ── MAIN AREA ── */
        .bk-main {
          flex: 1; padding: 60px 0 80px; background: var(--bk-black);
        }
        .bk-wrap {
          max-width: 900px; margin: 0 auto; padding: 0 40px;
        }
        .bk-step-heading {
          margin-bottom: 40px;
        }
        .bk-step-label-lg {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--bk-amber); margin-bottom: 10px;
          display: flex; align-items: center; gap: 10px;
        }
        .bk-step-label-lg::before { content: ''; width: 20px; height: 1px; background: var(--bk-amber); }
        .bk-step-title {
          font-family: 'Syne', sans-serif; font-size: clamp(26px, 4vw, 40px); font-weight: 800;
          letter-spacing: -0.03em; color: var(--bk-white); line-height: 1.05;
        }
        .bk-step-title span { color: var(--bk-amber); }

        /* ── SERVICE GRID ── */
        .bk-service-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1px; background: var(--bk-border);
          border: 1px solid var(--bk-border); border-radius: 6px; overflow: hidden;
        }
        .bk-service-card {
          background: var(--bk-charcoal); padding: 28px 24px;
          cursor: pointer; position: relative; overflow: hidden;
          transition: background 0.2s;
          display: flex; flex-direction: column; gap: 14px;
        }
        .bk-service-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--bk-amber-h), var(--bk-amber));
          transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease;
        }
        .bk-service-card:hover { background: var(--bk-iron); }
        .bk-service-card:hover::before { transform: scaleX(1); }
        .bk-service-card.selected { background: var(--bk-iron); }
        .bk-service-card.selected::before { transform: scaleX(1); }
        .bk-service-icon {
          width: 44px; height: 44px; border-radius: 4px;
          border: 1px solid var(--bk-muted);
          display: flex; align-items: center; justify-content: center; color: var(--bk-amber);
          transition: all 0.2s;
        }
        .bk-service-card:hover .bk-service-icon,
        .bk-service-card.selected .bk-service-icon {
          border-color: var(--bk-amber); background: var(--bk-glow);
        }
        .bk-service-name {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 800;
          color: var(--bk-white); letter-spacing: -0.01em;
        }
        .bk-service-price {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          color: var(--bk-amber); letter-spacing: -0.02em;
        }
        .bk-service-dur {
          font-size: 11px; color: var(--bk-muted);
          display: flex; align-items: center; gap: 5px;
          font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.06em;
        }
        .bk-service-sel-badge {
          position: absolute; top: 12px; right: 12px;
          width: 18px; height: 18px; border-radius: 50%;
          background: var(--bk-amber); display: flex; align-items: center; justify-content: center;
        }

        /* ── CALENDAR ── */
        .bk-calendar {
          background: var(--bk-charcoal);
          border: 1px solid var(--bk-border); border-radius: 6px; overflow: hidden;
        }
        .bk-cal-header {
          padding: 20px 20px 12px;
          border-bottom: 1px solid var(--bk-border);
        }
        .bk-cal-month {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 800;
          color: var(--bk-white); letter-spacing: -0.01em;
        }
        .bk-cal-grid {
          padding: 16px 16px 20px;
        }
        .bk-cal-days {
          display: grid; grid-template-columns: repeat(7, 1fr);
          margin-bottom: 8px;
        }
        .bk-cal-day-name {
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--bk-muted);
          text-align: center; padding: 8px 0;
        }
        .bk-cal-dates {
          display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px;
        }
        .bk-cal-empty { /* padding cells */ }
        .bk-cal-date {
          aspect-ratio: 1; border-radius: 3px;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          cursor: pointer; border: 1px solid transparent;
          transition: all 0.15s ease;
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--bk-light); background: none;
        }
        .bk-cal-date:hover {
          border-color: var(--bk-amber); color: var(--bk-amber); background: var(--bk-glow);
        }
        .bk-cal-date.selected {
          background: linear-gradient(135deg, var(--bk-amber-h), var(--bk-amber));
          color: var(--bk-black); border-color: transparent;
        }
        .bk-cal-date.today { border-color: var(--bk-muted); }
        .bk-cal-dow {
          font-size: 8px; letter-spacing: 0.08em; text-transform: uppercase;
          color: inherit; opacity: 0.6; margin-top: 1px;
        }

        /* ── TIME SLOTS ── */
        .bk-times-grid {
          display: grid; grid-template-columns: repeat(5, 1fr);
          gap: 1px; background: var(--bk-border);
          border: 1px solid var(--bk-border); border-radius: 6px; overflow: hidden;
        }
        .bk-time-btn {
          background: var(--bk-charcoal); border: none; cursor: pointer;
          padding: 18px 8px; text-align: center;
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          color: var(--bk-light); letter-spacing: 0.02em;
          transition: background 0.15s, color 0.15s;
          position: relative; overflow: hidden;
        }
        .bk-time-btn::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--bk-amber-h), var(--bk-amber));
          transform: scaleX(0); transform-origin: left; transition: transform 0.25s;
        }
        .bk-time-btn:hover { background: var(--bk-iron); color: var(--bk-amber); }
        .bk-time-btn:hover::before { transform: scaleX(1); }
        .bk-time-btn.selected {
          background: var(--bk-iron); color: var(--bk-amber);
        }
        .bk-time-btn.selected::before { transform: scaleX(1); }

        /* ── BOOKING SUMMARY ── */
        .bk-summary {
          background: var(--bk-iron);
          border: 1px solid var(--bk-border); border-radius: 6px;
          padding: 20px 24px; margin-bottom: 32px;
          display: flex; gap: 0; flex-wrap: wrap;
        }
        .bk-summary-item {
          flex: 1; min-width: 150px; padding: 0 20px;
          border-right: 1px solid var(--bk-border);
        }
        .bk-summary-item:first-child { padding-left: 0; }
        .bk-summary-item:last-child { border-right: none; }
        .bk-summary-key {
          font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase; color: var(--bk-muted);
          margin-bottom: 4px;
        }
        .bk-summary-val {
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: var(--bk-white);
        }
        .bk-summary-val.price { color: var(--bk-amber); }

        /* ── FORM ── */
        .bk-form-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
        }
        .bk-form-full { grid-column: span 2; }
        .bk-field-label {
          display: block;
          font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--bk-muted); margin-bottom: 7px;
        }
        .bk-field-input, .bk-field-textarea {
          width: 100%; box-sizing: border-box;
          background: var(--bk-charcoal);
          border: 1px solid var(--bk-muted); border-radius: 4px;
          padding: 12px 16px;
          font-family: 'DM Sans', sans-serif; font-size: 14px;
          color: var(--bk-white); outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .bk-field-input::placeholder, .bk-field-textarea::placeholder { color: var(--bk-muted); }
        .bk-field-input:focus, .bk-field-textarea:focus {
          border-color: var(--bk-amber); background: var(--bk-iron);
        }
        .bk-field-textarea { resize: vertical; min-height: 100px; }
        .bk-form-actions {
          display: flex; justify-content: space-between; align-items: center;
          margin-top: 28px; gap: 12px;
        }

        /* ── BUTTONS ── */
        .bk-btn-primary {
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 12px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--bk-black);
          background: linear-gradient(135deg, var(--bk-amber-h), var(--bk-amber));
          border: none; padding: 14px 28px; border-radius: 3px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.25s ease; box-shadow: 0 0 20px rgba(232,129,10,0.2);
        }
        .bk-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(232,129,10,0.35); }
        .bk-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .bk-btn-ghost {
          font-family: 'Syne', sans-serif; font-weight: 600; font-size: 12px;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--bk-silver); background: none;
          border: 1px solid var(--bk-muted); padding: 13px 22px; border-radius: 3px;
          cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.2s;
        }
        .bk-btn-ghost:hover { border-color: var(--bk-light); color: var(--bk-white); }

        /* ── SUCCESS ── */
        .bk-success {
          text-align: center; padding: 80px 40px;
        }
        .bk-success-icon {
          width: 72px; height: 72px; border-radius: 6px; margin: 0 auto 28px;
          background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3);
          display: flex; align-items: center; justify-content: center; color: #22c55e;
        }
        .bk-success-title {
          font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800;
          letter-spacing: -0.03em; color: var(--bk-white); margin-bottom: 12px;
        }
        .bk-success-sub {
          font-size: 15px; color: var(--bk-silver); font-weight: 300; line-height: 1.7;
          max-width: 400px; margin: 0 auto 32px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .bk-hero-inner, .bk-wrap { padding: 0 20px; }
          .bk-service-grid { grid-template-columns: 1fr 1fr; }
          .bk-times-grid { grid-template-columns: repeat(4, 1fr); }
          .bk-form-grid { grid-template-columns: 1fr; }
          .bk-form-full { grid-column: span 1; }
          .bk-summary { gap: 12px; }
          .bk-summary-item { border-right: none; border-bottom: 1px solid var(--bk-border); padding: 0 0 12px; }
          .bk-summary-item:last-child { border-bottom: none; padding-bottom: 0; }
          .bk-stepper-inner { padding: 0 16px; }
        }
        @media (max-width: 480px) {
          .bk-service-grid { grid-template-columns: 1fr; }
          .bk-times-grid { grid-template-columns: repeat(3, 1fr); }
          .bk-step-label { display: none; }
        }
      `}</style>

      <Navbar />
      <main className="bk" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* ── HERO ── */}
        <section className="bk-hero">
          <div className="bk-hero-inner">
            <div className="bk-eyebrow">Online Booking</div>
            <h1 className="bk-hero-title">
              Book Your <span>Appointment</span>
            </h1>
            <p className="bk-hero-sub">
              Schedule your service in four quick steps. Same-day appointments available for most services.
            </p>
          </div>
        </section>

        {/* ── STEPPER ── */}
        <div className="bk-stepper-bar">
          <div className="bk-stepper-inner">
            {stepLabels.map((label, i) => {
              const num = i + 1
              const isDone = step > num
              const isActive = step === num
              return (
                <div
                  key={label}
                  className={`bk-step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => isDone && setStep(num)}
                >
                  <div className="bk-step-num">
                    {isDone
                      ? <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                      : num
                    }
                  </div>
                  <span className="bk-step-label">{label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div className="bk-main">
          <div className="bk-wrap">

            {submitted ? (
              /* ── SUCCESS STATE ── */
              <div className="bk-success">
                <div className="bk-success-icon">
                  <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <h2 className="bk-success-title">Appointment Requested</h2>
                <p className="bk-success-sub">
                  We've received your booking for <strong style={{ color: 'var(--bk-amber)' }}>{currentService?.name}</strong> on {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedTime}. We'll contact you shortly to confirm.
                </p>
                <button className="bk-btn-primary" onClick={resetAll}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                  </svg>
                  Book Another
                </button>
              </div>
            ) : step === 1 ? (

              /* ── STEP 1: SERVICE ── */
              <>
                <div className="bk-step-heading">
                  <div className="bk-step-label-lg">Step 1 of 4</div>
                  <h2 className="bk-step-title">Choose Your <span>Service</span></h2>
                </div>
                <div className="bk-service-grid">
                  {services.map((s) => (
                    <div
                      key={s.id}
                      className={`bk-service-card ${selectedService === s.id ? 'selected' : ''}`}
                      onClick={() => handleServiceSelect(s.id)}
                    >
                      {selectedService === s.id && (
                        <div className="bk-service-sel-badge">
                          <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                          </svg>
                        </div>
                      )}
                      <div className="bk-service-icon">{s.icon}</div>
                      <div className="bk-service-name">{s.name}</div>
                      <div className="bk-service-price">{s.price}</div>
                      <div className="bk-service-dur">
                        <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        {s.duration}
                      </div>
                    </div>
                  ))}
                </div>
              </>

            ) : step === 2 ? (

              /* ── STEP 2: DATE ── */
              <>
                <div className="bk-step-heading">
                  <div className="bk-step-label-lg">Step 2 of 4</div>
                  <h2 className="bk-step-title">Choose a <span>Date</span></h2>
                </div>
                <div className="bk-calendar">
                  <div className="bk-cal-header">
                    <div className="bk-cal-month">
                      {availableDates[0].toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </div>
                  </div>
                  <div className="bk-cal-grid">
                    <div className="bk-cal-days">
                      {dayNames.map(d => <div key={d} className="bk-cal-day-name">{d}</div>)}
                    </div>
                    <div className="bk-cal-dates">
                      {Array(paddingDays).fill(null).map((_, i) => (
                        <div key={`pad-${i}`} className="bk-cal-empty" />
                      ))}
                      {availableDates.map((date, idx) => {
                        const isToday = idx === 0
                        const isSel = selectedDate && selectedDate.toDateString() === date.toDateString()
                        return (
                          <button
                            key={idx}
                            className={`bk-cal-date ${isSel ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                            onClick={() => handleDateSelect(date)}
                          >
                            {date.getDate()}
                            <span className="bk-cal-dow">{dayNames[date.getDay()].slice(0,1)}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '24px' }}>
                  <button className="bk-btn-ghost" onClick={() => setStep(1)}>
                    <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                    </svg>
                    Back
                  </button>
                </div>
              </>

            ) : step === 3 ? (

              /* ── STEP 3: TIME ── */
              <>
                <div className="bk-step-heading">
                  <div className="bk-step-label-lg">Step 3 of 4</div>
                  <h2 className="bk-step-title">Choose a <span>Time</span></h2>
                </div>
                {selectedDate && (
                  <div style={{
                    marginBottom: '28px', padding: '12px 18px',
                    background: 'var(--bk-iron)', border: '1px solid var(--bk-border)',
                    borderLeft: '2px solid var(--bk-amber)',
                    borderRadius: '4px',
                    fontFamily: 'Syne, sans-serif', fontSize: '12px', fontWeight: 600,
                    letterSpacing: '0.06em', color: 'var(--bk-light)',
                    display: 'flex', alignItems: 'center', gap: '10px'
                  }}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                )}
                <div className="bk-times-grid">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      className={`bk-time-btn ${selectedTime === time ? 'selected' : ''}`}
                      onClick={() => handleTimeSelect(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: '24px' }}>
                  <button className="bk-btn-ghost" onClick={() => setStep(2)}>
                    <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                    </svg>
                    Back
                  </button>
                </div>
              </>

            ) : (

              /* ── STEP 4: DETAILS ── */
              <>
                <div className="bk-step-heading">
                  <div className="bk-step-label-lg">Step 4 of 4</div>
                  <h2 className="bk-step-title">Your <span>Details</span></h2>
                </div>

                {/* Booking summary */}
                <div className="bk-summary">
                  <div className="bk-summary-item">
                    <div className="bk-summary-key">Service</div>
                    <div className="bk-summary-val">{currentService?.name}</div>
                  </div>
                  <div className="bk-summary-item">
                    <div className="bk-summary-key">Date</div>
                    <div className="bk-summary-val">
                      {selectedDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                  <div className="bk-summary-item">
                    <div className="bk-summary-key">Time</div>
                    <div className="bk-summary-val">{selectedTime}</div>
                  </div>
                  <div className="bk-summary-item">
                    <div className="bk-summary-key">Price</div>
                    <div className="bk-summary-val price">{currentService?.price}</div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="bk-form-grid">
                    <div>
                      <label className="bk-field-label">First Name</label>
                      <input name="firstName" type="text" required className="bk-field-input" placeholder="John" />
                    </div>
                    <div>
                      <label className="bk-field-label">Last Name</label>
                      <input name="lastName" type="text" required className="bk-field-input" placeholder="Doe" />
                    </div>
                    <div className="bk-form-full">
                      <label className="bk-field-label">Email Address</label>
                      <input name="email" type="email" required className="bk-field-input" placeholder="john@example.com" />
                    </div>
                    <div className="bk-form-full">
                      <label className="bk-field-label">Phone Number</label>
                      <input
                        name="phone" type="tel" required className="bk-field-input"
                        placeholder="(555) 123-4567"
                        value={phone}
                        onChange={e => setPhone(formatPhone(e.target.value))}
                      />
                    </div>
                    <div className="bk-form-full">
                      <label className="bk-field-label">Vehicle (Year · Make · Model · Colour)</label>
                      <input name="vehicle" type="text" required className="bk-field-input" placeholder="2020 Toyota Camry, Blue" />
                    </div>
                    <div className="bk-form-full">
                      <label className="bk-field-label">Additional Notes</label>
                      <textarea name="notes" className="bk-field-textarea" placeholder="Any specific concerns or symptoms…" />
                    </div>
                  </div>

                  <div className="bk-form-actions">
                    <button type="button" className="bk-btn-ghost" onClick={() => setStep(3)}>
                      <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                      </svg>
                      Back
                    </button>
                    <button type="submit" className="bk-btn-primary" disabled={submitting}>
                      {submitting ? (
                        <>
                          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ animation: 'spin 1s linear infinite' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                          </svg>
                          Submitting…
                        </>
                      ) : (
                        <>
                          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                          </svg>
                          Confirm Appointment
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}

          </div>
        </div>
      </main>
      <Footer />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default Booking