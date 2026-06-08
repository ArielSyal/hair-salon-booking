import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';
import allieImg from './images/allie.jpg';
import alanImg from './images/alan.jpg';
import jessiImg from './images/jessi.jpg';
import houseImg from './images/house.jpg';
import blowoutImg from './images/blowout.jpg';
import menImg from './images/men.jpg';
import highlightImg from './images/highlight.jpg';
import colourImg from './images/colour.jpg';
import cutImg from './images/cut.jpg';
import trimImg from './images/trim.jpg';
import hairImg from './images/Hair.jpg';
import salonImg from './images/salon.jpg';


const BOOKING_SERVICES = [
  { name: 'Regular Cut', price: 60,  duration: '60 min' },
  { name: "Men's Cut", price: 28,  duration: '45 min' },
  { name: 'Style & Trim', price: 35,  duration: '60 min' },
  { name: 'Blowout', price: 45,  duration: '45 min' },
  { name: 'Colour Treatment', price: 85,  duration: '90 min' },
  { name: 'Highlights', price: 120, duration: '2 hrs'  },
];

const BOOKING_STYLISTS = [
  { id: 1, initials: 'AH', name: 'Allie', full: 'Allie Hayes'},
  { id: 2, initials: 'AC', name: 'Alan', full: 'Alan Cumming'},
  { id: 3, initials: 'JD', name: 'Jessi', full: 'Jessi Draper'},
  { id: 4, initials: 'GH', name: 'Gregory', full: 'Gregory House'},
];

const TIMES = ['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'];

const MONTHS   = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_ABBR = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DAY_FULL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTH_ABB= ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];



function Toast({ show, msg }) {
  return (
    <div className={`toast ${show ? 'show' : ''}`} role="status" aria-live="polite">
      {msg}
    </div>
  );
}


function Navbar({ onBook }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">Hair By Ariel</div>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <li><button onClick={() => scrollTo('services')}>Services</button></li>
        <li><button onClick={() => scrollTo('team')}>Our Team</button></li>
        <li><button onClick={() => scrollTo('about')}>Contact</button></li>
      </ul>

      <button className="btn-nav-book" onClick={onBook}>Book Appointment</button>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}


function Hero({ onBook }) {
  return (
    <section className="hero" id="hero">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-line"  aria-hidden="true" />

      <div className="hero-content">
        <span className="eyebrow"> Ottawa's #1 Hair Salon</span>
        <h1 className="hero-title">
          Hair By Ariel
        </h1>
        <p className="hero-sub">
          We've got expert stylists to help you acheive your hair goals.
        </p>
        <div className="hero-cta">
          <button className="btn-gold hero-btn-primary" onClick={onBook}>
            Book Appointment
          </button>
          <a
            href="#services"
            className="hero-btn-text"
            onClick={e => {
              e.preventDefault();
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Browse Services <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

    <div className="hero-img-wrap">
      <img src={hairImg} alt="Salon interior" className="hero-img" />
    </div>
    </section>
  );
}


const ALL_SERVICES = [
  { id: 1, name: 'Regular Cut', price: 60, duration: '60 min', budget: 'budget', budgetLabel: 'Budget Friendly', image: cutImg },
  { id: 2, name: "Men's Cut", price: 30, duration: '45 min', budget: 'budget', budgetLabel: 'Budget Friendly', image: menImg },
  { id: 3, name: 'Style & Trim', price: 35, duration: '60 min', budget: 'mid', budgetLabel:'Mid Range', image: trimImg },
  { id: 4, name: 'Blowout', price: 45, duration: '45 min', budget: 'mid', budgetLabel:'Mid Range', image: blowoutImg },
  { id: 5, name: 'Colour Treatment', price: 85, duration: '90 min', budget: 'premium', budgetLabel: 'Premium', image: colourImg },
  { id: 6, name: 'Highlights', price: 120, duration: '2 hrs', budget: 'premium', budgetLabel: 'Premium', image: highlightImg },
];

const FILTERS = [
  { key: 'all', label: 'All Services'},
  { key: 'budget', label: 'Under $30'},
  { key: 'mid',label: 'Under $60'},
  { key: 'premium', label: 'Premium'},
];

function Services({ onBook }) {
  const [filter, setFilter] = useState('all');

  const visible = ALL_SERVICES.filter(s =>
    filter === 'all'     ? true :
    filter === 'budget'  ? s.price < 30 :
    filter === 'mid'     ? s.price < 60 :
    filter === 'premium' ? s.budget === 'premium' : true
  );

  return (
    <section className="section services-section" id="services">
      <div className="container">

        <div className="services-header">
          <div>
            <span className="eyebrow">What We Offer</span>
            <h2 className="section-title">Our Services</h2>
          </div>
        </div>

        <div className="filter-bar">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`filter-pill ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="services-grid">
          {visible.map((svc) => (
            <div key={svc.id} className="service-card">
              <div className="card-img">
                <img src={svc.image} alt={svc.name} />
              </div>

              <div className="card-body">
                <div className="card-top">
                  <span className="card-name">{svc.name}</span>
                  <span className="card-price">${svc.price}</span>
                </div>
                <div className="card-meta">
                  <span className="card-duration">{svc.duration}</span>
                  <span className={`budget-tag budget-${svc.budget}`}>{svc.budgetLabel}</span>
                </div>
                <button
                  className="btn-book-card"
                  onClick={() => onBook({ name: svc.name, price: svc.price, duration: svc.duration })}
                >
                  Book This Service
                </button>
              </div>
            </div>
          ))}
        </div>

        {visible.length === 0 && <p className="no-results">No services match this filter.</p>}
      </div>
    </section>
  );
}


const STYLISTS_LIST = [
  { id: 1, name: 'Allie Hayes', role: 'Texture Specialist', years: '3 yrs', bio:'Expert in textured hair.', image: allieImg },
  { id: 3, name: 'Alan Cumming', role: 'Colour Specialist', years: '7 yrs', bio:'Expert hair colouring.', image: alanImg },
  { id: 2, name: 'Jessie Draper', role: 'Wig & Style Specialist', years: '6 yrs', bio:'Expert in extensions, wigs and hair styling.', image: jessiImg },
  { id: 4, name: 'Gregory House', role: 'Senior Stylist', years: '20 yrs', bio: "Expert in men's cuts.", image: houseImg },
];

function Team({ onBook }) {
  return (
    <section className="section team-section" id="team">
      <div className="container">
        <div className="team-header">
          <span className="eyebrow">✦ Meet the Stylists</span>
          <h2 className="section-title">Our Stylists</h2>
        </div>

        <div className="team-grid">
          {STYLISTS_LIST.map((s) => (
            <div key={s.id} className="stylist-card">
              <div className="stylist-photo">
                <img src={s.image} alt={s.name} />
              </div>

              <div className="stylist-info">
                <div className="stylist-name">{s.name}</div>
                <div className="stylist-role">
                  {s.role} <span className="stylist-sep">·</span> {s.years}
                </div>
                <p className="stylist-bio">{s.bio}</p>
                <button className="btn-outline stylist-btn" onClick={() => onBook(null, s.name.split(' ')[0])}>
                  Book {s.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">

        <div className="about-img-wrap">
          <img src={salonImg} alt="Salon interior" className="about-img" />
          <div className="about-gold-box" aria-hidden="true" />
        </div>

          <div className="about-text">
            <div>
              <span className="eyebrow">Contact Us</span>
              <h2 className="section-title">Get In Contact With Us</h2>
            </div>

            <div className="info-boxes">
              <div className="info-box">
                <div className="info-box-title">Hours</div>
                <div className="info-rows">
                  <div className="info-row"><span>Mon – Fri</span><span>9am – 7pm</span></div>
                  <div className="info-row"><span>Saturday</span><span>9am – 6pm</span></div>
                  <div className="info-row"><span>Sunday</span><span>10am – 4pm</span></div>
                </div>
              </div>
              <div className="info-box">
                <div className="info-box-title">Contact</div>
                <div className="info-rows">
                  <div className="info-row"><span>Address</span><span>123 street St, Ottawa</span></div>
                  <div className="info-row"><span>Phone</span><span>(111) 111-1111</span></div>
                  <div className="info-row"><span>Email</span><span>hello@hairbyariel.ca</span></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">Hair By Ariel</div>
            <p className="footer-tagline">Premium Hair Care in Ottawa, ON</p>
            <p className="footer-address">123 street Street · (111) 111-1111</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Hair By Ariel. All rights reserved.</span>
          <span className="footer-credit">
            Designed by <strong>Ariel Syal</strong> SEG3125 Assignment 2, University of Ottawa
          </span>
        </div>
      </div>
    </footer>
  );
}


function buildCalendar(year, month) {
  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today       = new Date();
  today.setHours(0, 0, 0, 0);
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: null });
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    cells.push({ day: d, date, isPast: date < today, isToday: date.getTime() === today.getTime() });
  }
  return cells;
}


function BookingModal({ open, onClose, preService, preStylist, showToast }) {
  const now = new Date();

  const [step,     setStep]     = useState('form');
  const [service,  setService]  = useState(null);
  const [stylist,  setStylist]  = useState('');
  const [calYear,  setCalYear]  = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const [selDate,  setSelDate]  = useState(null);
  const [selTime,  setSelTime]  = useState('');
  const [fname,    setFname]    = useState('');
  const [lname,    setLname]    = useState('');
  const [email,    setEmail]    = useState('');
  const [phone,    setPhone]    = useState('');
  const [errors,   setErrors]   = useState({});

  useEffect(() => {
    if (open) {
      setStep('form');
      setService(preService || null);
      setStylist(preStylist || '');
      setSelDate(null); setSelTime('');
      setFname(''); setLname(''); setEmail(''); setPhone('');
      setErrors({});
      const n = new Date();
      setCalYear(n.getFullYear()); setCalMonth(n.getMonth());
    }
  }, [open, preService, preStylist]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const changeMonth = (dir) => {
    setCalMonth(m => {
      const nm = m + dir;
      if (nm < 0)  { setCalYear(y => y - 1); return 11; }
      if (nm > 11) { setCalYear(y => y + 1); return 0;  }
      return nm;
    });
  };

  const validate = () => {
    const e = {};
    if (!service)                              e.service = 'Please select a service.';
    if (!stylist)                              e.stylist = 'Please choose a stylist.';
    if (!selDate)                              e.date    = 'Please select a date.';
    if (!selTime)                              e.time    = 'Please choose a time.';
    if (!fname.trim())                         e.fname   = 'First name is required.';
    if (!email.trim() || !email.includes('@')) e.email   = 'A valid email is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleConfirm = () => {
    if (!validate()) { showToast('Please complete all required fields.'); return; }
    setStep('confirm');
    showToast('Appointment booked! ✓');
  };

  const calendar = buildCalendar(calYear, calMonth);

  const confDateStr = selDate
    ? `${DAY_FULL[selDate.getDay()]}, ${MONTH_ABB[selDate.getMonth()]} ${selDate.getDate()}, ${selDate.getFullYear()}`
    : '';

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Book an appointment">

        {step === 'form' && (
          <>
            <div className="modal-header">
              <div>
                <h2 className="modal-title">Book Your Appointment</h2>
                <p className="modal-sub">Fill in your details — confirmation sent to your email.</p>
              </div>
              <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
            </div>

            <div className="modal-body">

              {/* 1 — Service */}
              <div className="form-section">
                <div className="form-label">
                  1 — Select a Service
                  {errors.service && <span className="err-msg">{errors.service}</span>}
                </div>
                <div className="service-select-grid">
                  {BOOKING_SERVICES.map(s => (
                    <button
                      key={s.name}
                      className={`svc-option ${service?.name === s.name ? 'selected' : ''}`}
                      onClick={() => setService(s)}
                    >
                      <span className="svc-opt-name">{s.name}</span>
                      <span className="svc-opt-price">${s.price}</span>
                      <span className="svc-opt-dur">{s.duration}</span>
                    </button>
                  ))}
                </div>
              </div>

              {service && (
                <div className="booking-summary">
                  <div>
                    <div className="sum-name">{service.name}</div>
                    <div className="sum-dur">{service.duration}</div>
                  </div>
                  <div className="sum-price">${service.price}</div>
                </div>
              )}

              {/* 2 — Stylist */}
              <div className="form-section">
                <div className="form-label">
                  2 — Choose a Stylist
                  {errors.stylist && <span className="err-msg">{errors.stylist}</span>}
                </div>
                <div className="stylist-row">
                  {BOOKING_STYLISTS.map(s => (
                    <button
                      key={s.id}
                      className={`stylist-opt ${stylist === s.name ? 'selected' : ''}`}
                      onClick={() => setStylist(s.name)}
                    >
                      <div className="s-avatar">{s.initials}</div>
                      <div className="s-name">{s.name}</div>
                      <div className="s-avail">{stylist === s.name ? 'Selected ✓' : 'Available'}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3 — Date */}
              <div className="form-section">
                <div className="form-label">
                  3 — Select a Date
                  {errors.date && <span className="err-msg">{errors.date}</span>}
                </div>
                <div className="mini-cal">
                  <div className="cal-header">
                    <button className="cal-nav-btn" onClick={() => changeMonth(-1)} aria-label="Previous month">‹</button>
                    <span className="cal-month-label">{MONTHS[calMonth]} {calYear}</span>
                    <button className="cal-nav-btn" onClick={() => changeMonth(1)} aria-label="Next month">›</button>
                  </div>
                  <div className="cal-grid">
                    {DAY_ABBR.map(d => <div key={d} className="cal-day-name">{d}</div>)}
                    {calendar.map((cell, i) => {
                      if (!cell.day) return <div key={`e${i}`} className="cal-day empty" />;
                      const isSelected = selDate &&
                        selDate.getDate()     === cell.day &&
                        selDate.getMonth()    === calMonth &&
                        selDate.getFullYear() === calYear;
                      return (
                        <button
                          key={cell.day}
                          disabled={cell.isPast}
                          className={`cal-day ${cell.isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${cell.isPast ? 'disabled' : ''}`}
                          onClick={() => { setSelDate(cell.date); setSelTime(''); }}
                        >
                          {cell.day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4 — Time */}
              <div className="form-section">
                <div className="form-label">
                  4 — Pick a Time
                  {errors.time && <span className="err-msg">{errors.time}</span>}
                </div>
                <div className="time-slots">
                  {TIMES.map(t => (
                    <button
                      key={t}
                      className={`time-slot ${selTime === t ? 'selected' : ''}`}
                      onClick={() => setSelTime(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5 — Contact */}
              <div className="form-section">
                <div className="form-label">5 — Your Details</div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="fname">First Name *</label>
                    <input id="fname" type="text" value={fname}
                      onChange={e => setFname(e.target.value)} className={errors.fname ? 'input-error' : ''} />
                    {errors.fname && <span className="field-err">{errors.fname}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="lname">Last Name</label>
                    <input id="lname" type="text" value={lname}
                      onChange={e => setLname(e.target.value)} />
                  </div>
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="email">Email *</label>
                    <input id="email" type="email" value={email}
                      onChange={e => setEmail(e.target.value)} className={errors.email ? 'input-error' : ''} />
                    {errors.email && <span className="field-err">{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input id="phone" type="tel" value={phone}
                      onChange={e => setPhone(e.target.value)} />
                  </div>
                </div>
              </div>

              <button className="btn-confirm" onClick={handleConfirm}>Confirm Booking</button>
            </div>
          </>
        )}

        {step === 'confirm' && (
          <div className="confirmation">
            <button className="modal-close conf-close" onClick={onClose} aria-label="Close">✕</button>
            <div className="check-circle" aria-hidden="true">✓</div>
            <h2 className="conf-title">You're all booked!</h2>
            <p className="conf-sub">We look forward to seeing you{fname ? `, ${fname}` : ''}.</p>
            <div className="conf-card">
              {[
                ['Service', service?.name],
                ['Stylist', BOOKING_STYLISTS.find(s => s.name === stylist)?.full || stylist],
                ['Date',    confDateStr],
                ['Time',    selTime],
                ['Total',   `$${service?.price}`, true],
              ].map(([key, val, isGold]) => (
                <div className="conf-row" key={key}>
                  <span className="conf-key">{key}</span>
                  <span className={`conf-val ${isGold ? 'gold' : ''}`}>{val}</span>
                </div>
              ))}
            </div>
            <button className="btn-confirm" onClick={onClose}>Back to Home</button>
          </div>
        )}
      </div>
    </div>
  );
}



export default function App() {
  const [modalOpen,  setModalOpen]  = useState(false);
  const [preService, setPreService] = useState(null);
  const [preStylist, setPreStylist] = useState('');
  const [toast,      setToast]      = useState({ show: false, msg: '' });

  const showToast = useCallback((msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 3200);
  }, []);

  const openBooking = useCallback((service = null, stylist = '') => {
    setPreService(service);
    setPreStylist(stylist);
    setModalOpen(true);
  }, []);

  const closeBooking = useCallback(() => setModalOpen(false), []);

  return (
    <>
      <Navbar onBook={() => openBooking()} />
      <Hero   onBook={() => openBooking()} />
      <Services onBook={openBooking}/>
      <Team     onBook={openBooking} />
      <About />
      <Footer />
      <BookingModal
        open={modalOpen}
        onClose={closeBooking}
        preService={preService}
        preStylist={preStylist}
        showToast={showToast}
      />
      <Toast show={toast.show} msg={toast.msg} />
    </>
  );
}