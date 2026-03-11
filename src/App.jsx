import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './index.css'

// ===== MODAL COMPONENTS =====
function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <h3 className="modal__title">{title}</h3>
          <button className="modal__close" onClick={onClose}>×</button>
        </div>
        <div className="modal__content">{children}</div>
      </div>
    </div>
  );
}

function NewLeadModal({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', property: '', status: 'Hot', value: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: '', email: '', phone: '', property: '', status: 'Hot', value: '' });
    onClose();
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Lead">
      <form onSubmit={handleSubmit} className="lead-form">
        <div className="lead-form__field">
          <label>Full Name *</label>
          <input className="lead-form__input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        </div>
        <div className="lead-form__field">
          <label>Email *</label>
          <input className="lead-form__input" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        </div>
        <div className="lead-form__field">
          <label>Phone</label>
          <input className="lead-form__input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>
        <div className="lead-form__field">
          <label>Property Interest</label>
          <input className="lead-form__input" value={form.property} onChange={e => setForm({...form, property: e.target.value})} placeholder="Property name" />
        </div>
        <div className="lead-form__row">
          <div className="lead-form__field">
            <label>Status</label>
            <select className="lead-form__input" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
              <option>Hot</option>
              <option>Warm</option>
              <option>Cold</option>
            </select>
          </div>
          <div className="lead-form__field">
            <label>Value</label>
            <input className="lead-form__input" value={form.value} onChange={e => setForm({...form, value: e.target.value})} placeholder="$" />
          </div>
        </div>
        <button type="submit" className="btn btn-accent lead-form__submit">Add Lead</button>
      </form>
    </Modal>
  );
}

function SearchModal({ isOpen, onClose, leads, properties, deals }) {
  const [query, setQuery] = useState('');
  const allResults = [
    ...leads.map(l => ({ type: 'Lead', name: l.name, detail: l.property, status: l.status })),
    ...properties.map(p => ({ type: 'Property', name: p.title, detail: p.price, status: p.status })),
    ...deals.map(d => ({ type: 'Deal', name: d.client, detail: d.property, status: d.stage }))
  ].filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase()) || 
    item.detail.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Search">
      <input className="search-input" placeholder="Search leads, properties, deals..." value={query} onChange={e => setQuery(e.target.value)} autoFocus />
      <div className="search-results">
        {allResults.length === 0 ? <p className="search-empty">No results found</p> : allResults.map((r, i) => (
          <div key={i} className="search-result">
            <span className="search-result__type">{r.type}</span>
            <span className="search-result__name">{r.name}</span>
            <span className="search-result__detail">{r.detail}</span>
          </div>
        ))}
      </div>
    </Modal>
  );
}

function NotificationsModal({ isOpen, onClose, notifications }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Notifications">
      <div className="notifications-list">
        {notifications.length === 0 ? <p>No notifications</p> : notifications.map((n, i) => (
          <div key={i} className="notification-item">
            <span className="notification-item__icon">{n.icon}</span>
            <div className="notification-item__content">
              <span className="notification-item__text">{n.text}</span>
              <span className="notification-item__time">{n.time}</span>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}

// ===== COMPONENTS =====
function Header({ onLoginClick, user, onLogout }) {
  const [scrolled, setScrolled] = useState(false)
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'Services', href: '#services' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#home" className="header__logo">
          <span className="header__logo-icon">🏢</span>
          <span className="header__logo-text">BEPARAGON <span className="header__logo-llc">LLC</span></span>
        </a>
        <nav className="header__nav">
          <ul className="header__nav-list">
            {navLinks.map((link) => (
              <li key={link.href}><a href={link.href} className="header__nav-link">{link.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="header__actions">
          {user ? (
            <div className="header__user-menu">
              <div className="header__user-avatar">{user.name?.charAt(0)?.toUpperCase() || 'U'}</div>
              <span className="header__user-name">{user.name}</span>
              <button className="btn btn-outline-white header__logout-btn" onClick={onLogout}>Sign Out</button>
            </div>
          ) : (
            <>
              <button className="header__login-btn" onClick={onLoginClick}>Log In</button>
              <a href="#contact" className="btn btn-accent">Get Started Free</a>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge"><span className="hero__badge-dot"></span>Trusted by 10,000+ Real Estate Professionals</div>
          <h1 className="hero__title">Streamline Your <span className="hero__title-accent">Real Estate</span> Business Like Never Before</h1>
          <p className="hero__subtitle">BEPARAGON CRM is the all-in-one platform built for real estate professionals. Manage leads, track properties, automate follow-ups, and close deals faster.</p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn-accent btn-lg">🚀 Start Free Trial</a>
            <a href="#features" className="btn btn-outline-white btn-lg">▶ Explore Features</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const features = [
    { icon: '🎯', title: 'Lead Management', desc: 'Capture leads from multiple sources and track every interaction.', tag: 'Core' },
    { icon: '🏠', title: 'Property Listings', desc: 'Manage all your property listings in one place.', tag: 'Core' },
    { icon: '📊', title: 'Deal Pipeline', desc: 'Visualize every deal stage in a customizable pipeline.', tag: 'Popular' },
    { icon: '🔔', title: 'Automated Follow-ups', desc: 'Set up smart drip campaigns that nurture leads.', tag: 'Automation' },
    { icon: '📈', title: 'Analytics Dashboard', desc: 'Real-time insights into your business performance.', tag: 'Insights' },
    { icon: '👥', title: 'Team Collaboration', desc: 'Keep your entire team aligned and productive.', tag: 'Teamwork' },
  ]
  return (
    <section id="features" className="section bg-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Platform Features</span>
          <h2 className="section-title">Everything You Need to Win More Deals</h2>
        </div>
        <div className="features__grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-card__top">
                <div className="feature-card__icon">{f.icon}</div>
                <span className="feature-card__tag">{f.tag}</span>
              </div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { icon: '🤝', title: 'CRM & Contact Management', desc: 'Build a 360° view of every client and prospect.' },
    { icon: '📣', title: 'Marketing Automation', desc: 'Reach the right clients with behavior-driven marketing.' },
    { icon: '📋', title: 'Transaction Management', desc: 'Manage every detail of a real estate transaction.' },
    { icon: '📊', title: 'Reporting & Analytics', desc: 'Real-time view of your business performance.' },
  ]
  return (
    <section id="services" className="section bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">A Complete Solution for Your Business</h2>
        </div>
        <div className="services__list">
          {services.map((s, i) => (
            <div className="service-item" key={i}>
              <div className="service-item__icon-wrap"><span className="service-item__icon">{s.icon}</span></div>
              <div className="service-item__content">
                <h3 className="service-item__title">{s.title}</h3>
                <p className="service-item__desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Statistics() {
  const stats = [
    { value: '10,000+', label: 'Active Users', icon: '👤' },
    { value: '500K+', label: 'Properties Managed', icon: '🏠' },
    { value: '$12B+', label: 'Total Deal Value', icon: '💰' },
    { value: '98%', label: 'Client Satisfaction', icon: '⭐' },
  ]
  return (
    <section className="statistics">
      <div className="container">
        <div className="statistics__header">
          <span className="section-label">By the Numbers</span>
          <h2 className="statistics__title">Powering Real Estate Businesses</h2>
        </div>
        <div className="statistics__grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-card__icon">{s.icon}</div>
              <div className="stat-card__value">{s.value}</div>
              <div className="stat-card__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const testimonials = [
    { 
      quote: 'BEPARAGON CRM has completely transformed how we manage our client pipeline. Our closing rate improved by 34% in just 3 months.', 
      name: 'Jennifer Walsh', 
      role: 'Principal Broker',
      company: 'Walsh Realty Group',
      metric: '+34% close rate',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
    },
    { 
      quote: 'The automated follow-up sequences have been a game changer. Leads that used to go cold are now converting at an incredible rate.', 
      name: 'Marcus Thompson', 
      role: 'Senior Agent',
      company: 'Thompson Properties',
      metric: '3x more conversions',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    { 
      quote: 'The analytics dashboard gives me a real-time snapshot of my entire business. It is indispensable for making data-driven decisions.', 
      name: 'Priya Sharma', 
      role: 'Managing Director',
      company: 'Sharma Estates',
      metric: 'Full visibility',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    { 
      quote: 'We migrated from another CRM and never looked back. The interface is intuitive and the support team is phenomenal 24/7.', 
      name: 'Robert Chen', 
      role: 'Team Lead',
      company: 'Chen Realty Team',
      metric: '500+ leads',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    { 
      quote: 'BEPARAGON has streamlined our entire sales process. The pipeline management feature alone is worth the investment.', 
      name: 'Sarah Mitchell', 
      role: 'Director of Sales',
      company: 'Mitchell Group',
      metric: '50% time saved',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face'
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={`testimonial-slider__star ${i < rating ? 'testimonial-slider__star--filled' : ''}`}>★</span>
    ))
  }

  return (
    <section id="testimonials" className="section bg-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>
        
        <div className="testimonial-slider">
          <div className="testimonial-slider__wrapper">
            <div 
              className="testimonial-slider__track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div className="testimonial-slider__slide" key={i}>
                  <div className="testimonial-slider__card">
                    <div className="testimonial-slider__card-header">
                      <div className="testimonial-slider__quote-icon">"</div>
                      <div className="testimonial-slider__stars">{renderStars(t.rating)}</div>
                    </div>
                    <blockquote className="testimonial-slider__quote">{t.quote}</blockquote>
                    <div className="testimonial-slider__metric">
                      <span className="testimonial-slider__metric-icon">⚡</span>
                      <span>{t.metric}</span>
                    </div>
                    <div className="testimonial-slider__author">
                      <img src={t.image} alt={t.name} className="testimonial-slider__avatar" />
                      <div className="testimonial-slider__author-info">
                        <div className="testimonial-slider__name">{t.name}</div>
                        <div className="testimonial-slider__role">{t.role} at {t.company}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="testimonial-slider__btn testimonial-slider__btn--prev" onClick={prevSlide} aria-label="Previous testimonial">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button className="testimonial-slider__btn testimonial-slider__btn--next" onClick={nextSlide} aria-label="Next testimonial">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          
          <div className="testimonial-slider__dots">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                className={`testimonial-slider__dot ${i === currentSlide ? 'testimonial-slider__dot--active' : ''}`}
                onClick={() => goToSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'general', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setLoading(false)
    setSubmitted(true)
  }

  const subjects = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'support', label: 'Technical Support' },
    { value: 'sales', label: 'Sales Question' },
    { value: 'partnership', label: 'Partnership' },
    { value: 'feedback', label: 'Feedback' }
  ]

  return (
    <section id="contact" className="cta-section">
      <div className="container cta-section__inner">
        <div className="cta-section__pitch">
          <span className="section-label">Get In Touch</span>
          <h2 className="cta-section__title">We'd Love to Hear From You!</h2>
          <p className="cta-section__desc">Have questions about our CRM? Our team is here to help you succeed.</p>
          
          <div className="cta-section__contact-info">
            <div className="cta-section__contact-card">
              <div className="cta-section__contact-icon-wrap">
                <span className="cta-section__contact-icon">📧</span>
              </div>
              <div className="cta-section__contact-details">
                <h4>Email Us</h4>
                <a href="mailto:support@beparagon.com">support@beparagon.com</a>
              </div>
            </div>
            <div className="cta-section__contact-card">
              <div className="cta-section__contact-icon-wrap">
                <span className="cta-section__contact-icon">📞</span>
              </div>
              <div className="cta-section__contact-details">
                <h4>Call Us</h4>
                <a href="tel:+14054627472">(405) 462-7472</a>
              </div>
            </div>
            <div className="cta-section__contact-card">
              <div className="cta-section__contact-icon-wrap">
                <span className="cta-section__contact-icon">📍</span>
              </div>
              <div className="cta-section__contact-details">
                <h4>Visit Us</h4>
                <p>123 Business Park, Oklahoma City, OK 73102</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section__social">
            <h4>Follow Us</h4>
            <div className="cta-section__social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="cta-section__social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="cta-section__social-link" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="cta-section__social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="cta-section__social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" strokeWidth="2"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="cta-section__form-wrap">
          {submitted ? (
            <div className="cta-section__success">
              <div className="cta-section__success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
              <button className="btn btn-outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: 'general', message: '' }) }}>Send Another Message</button>
            </div>
          ) : (
            <form className="cta-form" onSubmit={handleSubmit}>
              <h3 className="cta-form__title">Send Us a Message</h3>
              <p className="cta-form__subtitle">Fill out the form below and we'll respond ASAP</p>
              
              {error && <div className="cta-form__error">{error}</div>}
              
              <div className="cta-form__row">
                <div className="cta-form__field">
                  <label className="cta-form__label">Full Name *</label>
                  <input 
                    className="cta-form__input" 
                    placeholder="John Doe" 
                    value={form.name} 
                    onChange={e => setForm({...form, name: e.target.value})} 
                    required 
                  />
                </div>
                <div className="cta-form__field">
                  <label className="cta-form__label">Phone Number</label>
                  <input 
                    className="cta-form__input" 
                    placeholder="(555) 123-4567" 
                    type="tel"
                    value={form.phone} 
                    onChange={e => setForm({...form, phone: e.target.value})} 
                  />
                </div>
              </div>
              <div className="cta-form__field">
                <label className="cta-form__label">Email Address *</label>
                <input 
                  className="cta-form__input" 
                  placeholder="john@company.com" 
                  type="email" 
                  value={form.email} 
                  onChange={e => setForm({...form, email: e.target.value})} 
                  required 
                />
              </div>
              <div className="cta-form__field">
                <label className="cta-form__label">Subject</label>
                <select 
                  className="cta-form__input cta-form__select" 
                  value={form.subject}
                  onChange={e => setForm({...form, subject: e.target.value})}
                >
                  {subjects.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              <div className="cta-form__field">
                <label className="cta-form__label">Message *</label>
                <textarea 
                  className="cta-form__input cta-form__textarea" 
                  placeholder="Tell us how we can help you..." 
                  rows={4} 
                  value={form.message} 
                  onChange={e => setForm({...form, message: e.target.value})}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-accent btn-lg cta-form__submit" disabled={loading}>
                {loading ? (
                  <><span className="cta-form__spinner"></span> Sending...</>
                ) : (
                  '🚀 Send Message'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer({ onHelpCenterClick }) {
  return (
    <footer className="footer">
      <div className="container footer__top-inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="footer__logo-icon">🏢</span>
            <span className="footer__logo-text">BEPARAGON <span className="footer__logo-llc">LLC</span></span>
          </a>
          <p className="footer__brand-desc">The leading Real Estate CRM platform trusted by 10,000+ agents nationwide.</p>
        </div>
        <div className="footer__links-col">
          <h4 className="footer__col-title">Product</h4>
          <a href="#features" className="footer__link">Features</a>
          <a href="#services" className="footer__link">Pricing</a>
        </div>
        <div className="footer__links-col">
          <h4 className="footer__col-title">Company</h4>
          {/* <Link to="/about-us" className="footer__link">About</Link> */}
          <a href="#" className="footer__link">Careers</a>
        </div>
        <div className="footer__links-col">
          <h4 className="footer__col-title">Support</h4>
          <Link to="/about-us" className="footer__link">About us</Link>
          <Link to="/privacy-policy" className="footer__link">Privacy Policy</Link>
          <a href="#contact" className="footer__link">Contact us</a>
           <Link to="/terms-conditions" className="footer__link">Terms & Conditions</Link>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">© 2026 BEPARAGON LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

function HelpCenterModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaq, setExpandedFaq] = useState(null)
  const faqs = [
    { q: 'How do I add a new lead?', a: 'Go to your Dashboard and click the "+ New Lead" button. Fill in the lead details and click Save.' },
    { q: 'How do I track my deals?', a: 'Navigate to the Deals section from the sidebar. You can view all deals and move them through different pipeline stages.' },
    { q: 'How do I add properties?', a: 'Click on Properties in the sidebar, then click "+ New Property" to add a new listing.' },
    { q: 'How do I create tasks?', a: 'Go to the Tasks section and click "+ New Task" to create a new task with priority levels.' },
    { q: 'How do I view analytics?', a: 'Click on Analytics in the sidebar to see performance metrics and charts.' },
    { q: 'How do I change my password?', a: 'Go to your profile settings in the dashboard to update your password.' },
  ]
  const filteredFaqs = faqs.filter(f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase()))
  const categories = [
    { icon: '🎯', title: 'Getting Started', desc: 'Learn the basics' },
    { icon: '👥', title: 'Leads Management', desc: 'Managing leads' },
    { icon: '🏠', title: 'Properties', desc: 'Property listings' },
    { icon: '📋', title: 'Deals & Pipeline', desc: 'Sales pipeline' },
    { icon: '📊', title: 'Analytics', desc: 'Your metrics' },
    { icon: '⚙️', title: 'Account Settings', desc: 'Profile prefs' },
  ]
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Help Center">
      <div className="help-center">
        <div className="help-center__search">
          <input className="help-center__search-input" placeholder="Search for help..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        {searchQuery === '' ? (
          <>
            <div className="help-center__categories">
              <h4>Browse by Category</h4>
              <div className="help-center__categories-grid">
                {categories.map((cat, i) => (
                  <div key={i} className="help-center__category">
                    <span className="help-center__category-icon">{cat.icon}</span>
                    <span className="help-center__category-title">{cat.title}</span>
                    <span className="help-center__category-desc">{cat.desc}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="help-center__faq">
              <h4>Frequently Asked Questions</h4>
              {faqs.map((faq, i) => (
                <div key={i} className="help-center__faq-item">
                  <button className="help-center__faq-question" onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}>
                    <span>{faq.q}</span>
                    <span className="help-center__faq-icon">{expandedFaq === i ? '−' : '+'}</span>
                  </button>
                  {expandedFaq === i && <p className="help-center__faq-answer">{faq.a}</p>}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="help-center__results">
            {filteredFaqs.length === 0 ? <p className="help-center__no-results">No results found for "{searchQuery}"</p> : filteredFaqs.map((faq, i) => (
              <div key={i} className="help-center__result-item">
                <h5>{faq.q}</h5>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        )}
        <div className="help-center__contact">
          <p>Can't find what you're looking for? <a href="#contact" onClick={onClose}>Contact Support</a></p>
        </div>
      </div>
    </Modal>
  )
}

function LoginPage({ onLogin, onRegister }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({ email: '', password: '' })
  
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }
  
  const validatePassword = (password) => {
    // Minimum 8 characters with at least 1 number
    const passwordRegex = /^(?=.*[0-9]).{8,}$/
    return passwordRegex.test(password)
  }
  
  const handleEmailChange = (e) => {
    const email = e.target.value
    setForm({...form, email})
    if (email && !validateEmail(email)) {
      setErrors({...errors, email: 'Please enter a valid email address'})
    } else {
      setErrors({...errors, email: ''})
    }
  }
  
  const handlePasswordChange = (e) => {
    const password = e.target.value
    setForm({...form, password})
    if (password && !validatePassword(password)) {
      setErrors({...errors, password: 'Password must be at least 8 characters with 1 number'})
    } else {
      setErrors({...errors, password: ''})
    }
  }
  
  const isValid = validateEmail(form.email) && validatePassword(form.password)
  
  const handleSubmit = e => { e.preventDefault(); onLogin({ name: form.email.split('@')[0], email: form.email }) }
  return (
    <div className="login-page">
      <div className="login-page__left">
        <div className="login-page__brand">
          <span className="login-page__brand-icon">🏢</span>
          <span className="login-page__brand-name">BEPARAGON <span>LLC</span></span>
        </div>
        <h2 className="login-page__left-title">Welcome back to your Real Estate Command Center</h2>
        <div className="login-page__features">
          <div className="login-page__feature"><span className="login-page__feature-icon">🎯</span>Manage leads efficiently</div>
          <div className="login-page__feature"><span className="login-page__feature-icon">📊</span>Track deals in pipeline</div>
          <div className="login-page__feature"><span className="login-page__feature-icon">🏠</span>Showcase property listings</div>
        </div>
      </div>
      <div className="login-page__right">
        <form className="login-form" onSubmit={handleSubmit}>
          <h1 className="login-page__form-title">Sign in</h1>
          <p className="login-page__form-subtitle">Enter your credentials to access your dashboard</p>
          <div className="login-form__field">
            <label className="login-form__label">Email Address</label>
            <input className="login-form__input" placeholder="you@company.com" type="email" value={form.email} onChange={handleEmailChange} required />
            {errors.email && <span className="login-form__error">{errors.email}</span>}
          </div>
          <div className="login-form__field">
            <label className="login-form__label">Password</label>
            <input className="login-form__input" placeholder="Min 8 characters with 1 number" type="password" value={form.password} onChange={handlePasswordChange} required />
            {errors.password && <span className="login-form__error">{errors.password}</span>}
          </div>
          <button type="submit" className="btn btn-accent login-form__submit" disabled={!isValid}>→ Sign In to Dashboard</button>
          <p className="login-form__footer">Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onRegister() }}>Create Account</a></p>
        </form>
      </div>
    </div>
  )
}

function RegisterPage({ onRegister, onBackToLogin }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', password: '', confirmPassword: '' })
  const [step, setStep] = useState(1)
  const handleSubmit = e => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      onRegister({ name: form.name, email: form.email })
    }
  }
  return (
    <div className="login-page">
      <div className="login-page__left">
        <div className="login-page__brand">
          <span className="login-page__brand-icon">🏢</span>
          <span className="login-page__brand-name">BEPARAGON <span>LLC</span></span>
        </div>
        <h2 className="login-page__left-title">Join thousands of real estate professionals</h2>
        <div className="login-page__features">
          <div className="login-page__feature"><span className="login-page__feature-icon">✓</span>14-day free trial</div>
          <div className="login-page__feature"><span className="login-page__feature-icon">✓</span>No credit card required</div>
          <div className="login-page__feature"><span className="login-page__feature-icon">✓</span>Cancel anytime</div>
        </div>
      </div>
      <div className="login-page__right">
        <form className="login-form" onSubmit={handleSubmit}>
          <h1 className="login-page__form-title">Create Account</h1>
          <p className="login-page__form-subtitle">{step === 1 ? 'Tell us about yourself' : 'Set up your account'}</p>
          {step === 1 ? (
            <>
              <div className="login-form__field">
                <label className="login-form__label">Full Name *</label>
                <input className="login-form__input" placeholder="John Smith" type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
              <div className="login-form__field">
                <label className="login-form__label">Business Email *</label>
                <input className="login-form__input" placeholder="you@company.com" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
              </div>
              <div className="login-form__field">
                <label className="login-form__label">Phone Number</label>
                <input className="login-form__input" placeholder="+1 (555) 000-0000" type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </div>
            </>
          ) : (
            <>
              <div className="login-form__field">
                <label className="login-form__label">Company Name *</label>
                <input className="login-form__input" placeholder="Your Real Estate Company" type="text" value={form.company} onChange={e => setForm({...form, company: e.target.value})} required />
              </div>
              <div className="login-form__field">
                <label className="login-form__label">Password *</label>
                <input className="login-form__input" placeholder="Create a strong password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
              </div>
              <div className="login-form__field">
                <label className="login-form__label">Confirm Password *</label>
                <input className="login-form__input" placeholder="Confirm your password" type="password" value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} required />
              </div>
            </>
          )}
          <button type="submit" className="btn btn-accent login-form__submit">{step === 1 ? 'Continue →' : '→ Create My Account'}</button>
          <p className="login-form__footer">Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); onBackToLogin() }}>Sign In</a></p>
        </form>
      </div>
    </div>
  )
}

// ===== DASHBOARD SECTIONS =====
function TasksSection({ tasks, setTasks, setActiveSection }) {
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', time: '', priority: 'medium' });
  const addTask = (e) => {
    e.preventDefault();
    setTasks([...tasks, { ...newTask, completed: false }]);
    setNewTask({ title: '', time: '', priority: 'medium' });
    setShowAddTask(false);
  };
  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  return (
    <div className="dashboard__body">
      <div className="dashboard__welcome">
        <div className="dashboard__welcome-content">
          <h2>Tasks</h2>
          <p>Manage your upcoming tasks and activities.</p>
        </div>
        <div className="dashboard__welcome-actions">
          <button className="btn btn-accent" onClick={() => setShowAddTask(true)}>+ New Task</button>
        </div>
      </div>
      <div className="dashboard__card">
        <div className="tasks-list">
          {tasks.length === 0 ? <p style={{padding: '2rem', textAlign: 'center', color: 'var(--color-text-secondary)'}}>No tasks yet. Click "+ New Task" to add one.</p> : tasks.map((task, i) => (
            <div key={i} className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(i)} />
              <div className="task-item__content">
                <span className="task-item__title">{task.title}</span>
                <span className="task-item__time">{task.time}</span>
              </div>
              <span className={`task-item__priority task-item__priority--${task.priority}`}>{task.priority}</span>
              <button className="task-item__delete" onClick={() => deleteTask(i)}>×</button>
            </div>
          ))}
        </div>
      </div>
      {showAddTask && (
        <Modal isOpen={showAddTask} onClose={() => setShowAddTask(false)} title="Add New Task">
          <form onSubmit={addTask}>
            <div className="lead-form__field">
              <label>Task Title *</label>
              <input className="lead-form__input" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} required />
            </div>
            <div className="lead-form__field">
              <label>Due Date/Time *</label>
              <input className="lead-form__input" value={newTask.time} onChange={e => setNewTask({...newTask, time: e.target.value})} placeholder="e.g., Today, 2:00 PM" required />
            </div>
            <div className="lead-form__field">
              <label>Priority</label>
              <select className="lead-form__input" value={newTask.priority} onChange={e => setNewTask({...newTask, priority: e.target.value})}>
                <option>high</option>
                <option>medium</option>
                <option>low</option>
              </select>
            </div>
            <button type="submit" className="btn btn-accent">Add Task</button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function LeadsSection({ leads, setLeads, setActiveSection }) {
  const [filter, setFilter] = useState('all');
  const [showAddLead, setShowAddLead] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', email: '', phone: '', property: '', status: 'Hot', value: '' });
  const addLead = (e) => {
    e.preventDefault();
    setLeads([{ ...newLead, time: 'Just now' }, ...leads]);
    setNewLead({ name: '', email: '', phone: '', property: '', status: 'Hot', value: '' });
    setShowAddLead(false);
  };
  const deleteLead = (index) => {
    setLeads(leads.filter((_, i) => i !== index));
  };
  const filteredLeads = filter === 'all' ? leads : leads.filter(l => l.status.toLowerCase() === filter);
  const getStatusClass = (status) => {
    switch(status) {
      case 'Hot': return 'status-hot'
      case 'Warm': return 'status-warm'
      case 'Cold': return 'status-cold'
      default: return ''
    }
  };
  return (
    <div className="dashboard__body">
      <div className="dashboard__welcome">
        <div className="dashboard__welcome-content">
          <h2>Leads</h2>
          <p>Manage and track all your leads in one place.</p>
        </div>
        <div className="dashboard__welcome-actions">
          <button className="btn btn-accent" onClick={() => setShowAddLead(true)}>+ New Lead</button>
        </div>
      </div>
      <div className="dashboard__card">
        <div className="filter-bar">
          <button className={`filter-btn ${filter === 'all' ? 'filter-btn--active' : ''}`} onClick={() => setFilter('all')}>All</button>
          <button className={`filter-btn ${filter === 'hot' ? 'filter-btn--active' : ''}`} onClick={() => setFilter('hot')}>Hot</button>
          <button className={`filter-btn ${filter === 'warm' ? 'filter-btn--active' : ''}`} onClick={() => setFilter('warm')}>Warm</button>
          <button className={`filter-btn ${filter === 'cold' ? 'filter-btn--active' : ''}`} onClick={() => setFilter('cold')}>Cold</button>
        </div>
        <div className="leads-table">
          <div className="leads-table__header">
            <span>Lead</span>
            <span>Property</span>
            <span>Status</span>
            <span>Value</span>
            <span>Actions</span>
          </div>
          {filteredLeads.length === 0 ? <p style={{padding: '2rem', textAlign: 'center', color: 'var(--color-text-secondary)'}}>No leads found.</p> : filteredLeads.map((lead, i) => (
            <div key={i} className="leads-table__row">
              <div className="leads-table__lead">
                <div className="leads-table__avatar">{lead.name.split(' ').map(n=>n[0]).join('')}</div>
                <div className="leads-table__info">
                  <span className="leads-table__name">{lead.name}</span>
                  <span className="leads-table__time">{lead.time}</span>
                </div>
              </div>
              <span>{lead.property}</span>
              <span className={`leads-table__status ${getStatusClass(lead.status)}`}>{lead.status}</span>
              <span>{lead.value}</span>
              <button className="leads-table__delete" onClick={() => deleteLead(i)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
      {showAddLead && (
        <Modal isOpen={showAddLead} onClose={() => setShowAddLead(false)} title="Add New Lead">
          <form onSubmit={addLead}>
            <div className="lead-form__field">
              <label>Full Name *</label>
              <input className="lead-form__input" value={newLead.name} onChange={e => setNewLead({...newLead, name: e.target.value})} required />
            </div>
            <div className="lead-form__field">
              <label>Email *</label>
              <input className="lead-form__input" type="email" value={newLead.email} onChange={e => setNewLead({...newLead, email: e.target.value})} required />
            </div>
            <div className="lead-form__field">
              <label>Phone</label>
              <input className="lead-form__input" value={newLead.phone} onChange={e => setNewLead({...newLead, phone: e.target.value})} />
            </div>
            <div className="lead-form__field">
              <label>Property Interest</label>
              <input className="lead-form__input" value={newLead.property} onChange={e => setNewLead({...newLead, property: e.target.value})} />
            </div>
            <div className="lead-form__row">
              <div className="lead-form__field">
                <label>Status</label>
                <select className="lead-form__input" value={newLead.status} onChange={e => setNewLead({...newLead, status: e.target.value})}>
                  <option>Hot</option>
                  <option>Warm</option>
                  <option>Cold</option>
                </select>
              </div>
              <div className="lead-form__field">
                <label>Value</label>
                <input className="lead-form__input" value={newLead.value} onChange={e => setNewLead({...newLead, value: e.target.value})} placeholder="$" />
              </div>
            </div>
            <button type="submit" className="btn btn-accent">Add Lead</button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function PropertiesSection({ properties, setProperties }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newProp, setNewProp] = useState({ title: '', address: '', price: '', bedrooms: '', bathrooms: '', sqft: '', status: 'Active', image: '' });
  const addProperty = (e) => {
    e.preventDefault();
    setProperties([{ ...newProp, added: 'Just now' }, ...properties]);
    setNewProp({ title: '', address: '', price: '', bedrooms: '', bathrooms: '', sqft: '', status: 'Active', image: '' });
    setShowAdd(false);
  };
  const deleteProperty = (index) => {
    setProperties(properties.filter((_, i) => i !== index));
  };
  return (
    <div className="dashboard__body">
      <div className="dashboard__welcome">
        <div className="dashboard__welcome-content">
          <h2>Properties</h2>
          <p>Manage your property listings.</p>
        </div>
        <div className="dashboard__welcome-actions">
          <button className="btn btn-accent" onClick={() => setShowAdd(true)}>+ New Property</button>
        </div>
      </div>
      <div className="properties-grid">
        {properties.length === 0 ? <p style={{padding: '2rem', textAlign: 'center', color: 'var(--color-text-secondary)'}}>No properties yet.</p> : properties.map((p, i) => (
          <div key={i} className="property-card">
            <div className="property-card__image">🏠</div>
            <div className="property-card__content">
              <h3 className="property-card__title">{p.title}</h3>
              <p className="property-card__address">{p.address}</p>
              <div className="property-card__details">
                <span>🛏 {p.bedrooms} bd</span>
                <span>🚿 {p.bathrooms} ba</span>
                <span>📐 {p.sqft} sqft</span>
              </div>
              <div className="property-card__footer">
                <span className="property-card__price">{p.price}</span>
                <span className={`property-card__status property-card__status--${p.status.toLowerCase()}`}>{p.status}</span>
              </div>
              <button className="property-card__delete" onClick={() => deleteProperty(i)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {showAdd && (
        <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add New Property">
          <form onSubmit={addProperty}>
            <div className="lead-form__field">
              <label>Property Title *</label>
              <input className="lead-form__input" value={newProp.title} onChange={e => setNewProp({...newProp, title: e.target.value})} required />
            </div>
            <div className="lead-form__field">
              <label>Address *</label>
              <input className="lead-form__input" value={newProp.address} onChange={e => setNewProp({...newProp, address: e.target.value})} required />
            </div>
            <div className="lead-form__field">
              <label>Price *</label>
              <input className="lead-form__input" value={newProp.price} onChange={e => setNewProp({...newProp, price: e.target.value})} placeholder="$" required />
            </div>
            <div className="lead-form__row">
              <div className="lead-form__field">
                <label>Bedrooms</label>
                <input className="lead-form__input" value={newProp.bedrooms} onChange={e => setNewProp({...newProp, bedrooms: e.target.value})} />
              </div>
              <div className="lead-form__field">
                <label>Bathrooms</label>
                <input className="lead-form__input" value={newProp.bathrooms} onChange={e => setNewProp({...newProp, bathrooms: e.target.value})} />
              </div>
            </div>
            <div className="lead-form__field">
              <label>Sq Ft</label>
              <input className="lead-form__input" value={newProp.sqft} onChange={e => setNewProp({...newProp, sqft: e.target.value})} />
            </div>
            <div className="lead-form__field">
              <label>Status</label>
              <select className="lead-form__input" value={newProp.status} onChange={e => setNewProp({...newProp, status: e.target.value})}>
                <option>Active</option>
                <option>Pending</option>
                <option>Sold</option>
              </select>
            </div>
            <button type="submit" className="btn btn-accent">Add Property</button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function DealsSection({ deals, setDeals }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newDeal, setNewDeal] = useState({ client: '', property: '', value: '', stage: 'New Leads', probability: '10%' });
  const addDeal = (e) => {
    e.preventDefault();
    setDeals([{ ...newDeal, lastUpdated: 'Just now' }, ...deals]);
    setNewDeal({ client: '', property: '', value: '', stage: 'New Leads', probability: '10%' });
    setShowAdd(false);
  };
  const updateStage = (index, newStage) => {
    const updated = [...deals];
    updated[index].stage = newStage;
    updated[index].probability = { 'New Leads': '10%', 'Showing Scheduled': '30%', 'Offer Submitted': '60%', 'Under Contract': '80%', 'Closed Won': '100%' }[newStage];
    setDeals(updated);
  };
  const deleteDeal = (index) => {
    setDeals(deals.filter((_, i) => i !== index));
  };
  const stages = ['New Leads', 'Showing Scheduled', 'Offer Submitted', 'Under Contract', 'Closed Won'];
  const stageColors = { 'New Leads': '#6366F1', 'Showing Scheduled': '#8B5CF6', 'Offer Submitted': '#F59E0B', 'Under Contract': '#10B981', 'Closed Won': '#059669' };
  return (
    <div className="dashboard__body">
      <div className="dashboard__welcome">
        <div className="dashboard__welcome-content">
          <h2>Deals</h2>
          <p>Track your deals through the pipeline.</p>
        </div>
        <div className="dashboard__welcome-actions">
          <button className="btn btn-accent" onClick={() => setShowAdd(true)}>+ New Deal</button>
        </div>
      </div>
      <div className="deals-pipeline">
        {stages.map(stage => (
          <div key={stage} className="deals-pipeline__column">
            <h3 className="deals-pipeline__title" style={{borderColor: stageColors[stage]}}>{stage}</h3>
            <div className="deals-pipeline__cards">
              {deals.filter(d => d.stage === stage).map((deal, i) => (
                <div key={i} className="deal-card">
                  <div className="deal-card__header">
                    <span className="deal-card__client">{deal.client}</span>
                    <button className="deal-card__delete" onClick={() => deleteDeal(deals.indexOf(deal))}>×</button>
                  </div>
                  <span className="deal-card__property">{deal.property}</span>
                  <span className="deal-card__value">{deal.value}</span>
                  <div className="deal-card__stage-actions">
                    <select value={deal.stage} onChange={(e) => updateStage(deals.indexOf(deal), e.target.value)} className="deal-card__stage-select">
                      {stages.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <span className="deal-card__probability">{deal.probability}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {showAdd && (
        <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add New Deal">
          <form onSubmit={addDeal}>
            <div className="lead-form__field">
              <label>Client Name *</label>
              <input className="lead-form__input" value={newDeal.client} onChange={e => setNewDeal({...newDeal, client: e.target.value})} required />
            </div>
            <div className="lead-form__field">
              <label>Property *</label>
              <input className="lead-form__input" value={newDeal.property} onChange={e => setNewDeal({...newDeal, property: e.target.value})} required />
            </div>
            <div className="lead-form__field">
              <label>Deal Value *</label>
              <input className="lead-form__input" value={newDeal.value} onChange={e => setNewDeal({...newDeal, value: e.target.value})} placeholder="$" required />
            </div>
            <div className="lead-form__field">
              <label>Stage</label>
              <select className="lead-form__input" value={newDeal.stage} onChange={e => setNewDeal({...newDeal, stage: e.target.value})}>
                {stages.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button type="submit" className="btn btn-accent">Add Deal</button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function AnalyticsSection() {
  const [period, setPeriod] = useState('month');
  const stats = [
    { label: 'Total Leads', value: '1,284', change: '+12%', positive: true },
    { label: 'Properties Listed', value: '348', change: '+8%', positive: true },
    { label: 'Revenue Pipeline', value: '$4.2M', change: '+24%', positive: true },
    { label: 'Deals Closed', value: '27', change: '+15%', positive: true },
  ];
  const chartData = [
    { day: 'Mon', value: 65 }, { day: 'Tue', value: 45 }, { day: 'Wed', value: 80 },
    { day: 'Thu', value: 55 }, { day: 'Fri', value: 90 }, { day: 'Sat', value: 70 }, { day: 'Sun', value: 85 }
  ];
  return (
    <div className="dashboard__body">
      <div className="dashboard__welcome">
        <div className="dashboard__welcome-content">
          <h2>Analytics</h2>
          <p>View your business performance metrics.</p>
        </div>
        <div className="dashboard__welcome-actions">
          <select className="period-select" value={period} onChange={e => setPeriod(e.target.value)}>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>
      <div className="dashboard__stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="dashboard__stat-card">
            <div className="dashboard__stat-card-header">
              <span className="dashboard__stat-card-trend positive">{stat.change}</span>
            </div>
            <div className="dashboard__stat-card-value">{stat.value}</div>
            <div className="dashboard__stat-card-label">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="dashboard__grid">
        <div className="dashboard__card" style={{gridColumn: '1 / -1'}}>
          <h3 className="dashboard__card-title">Performance Overview</h3>
          <div className="analytics-chart">
            <div className="analytics-chart__bars">
              {chartData.map((d, i) => (
                <div key={i} className="analytics-chart__bar-wrap">
                  <div className="analytics-chart__bar" style={{height: `${d.value}%`}}></div>
                  <span className="analytics-chart__label">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="dashboard__card">
          <h3 className="dashboard__card-title">Top Performing</h3>
          <div className="analytics-list">
            <div className="analytics-list__item">
              <span>Hot Leads Converted</span>
              <span className="analytics-list__value">34%</span>
            </div>
            <div className="analytics-list__item">
              <span>Average Deal Size</span>
              <span className="analytics-list__value">$12.5K</span>
            </div>
            <div className="analytics-list__item">
              <span>Close Rate</span>
              <span className="analytics-list__value">89%</span>
            </div>
          </div>
        </div>
        <div className="dashboard__card">
          <h3 className="dashboard__card-title">Conversion Funnel</h3>
          <div className="funnel">
            <div className="funnel__stage"><span>Leads</span><span>1,284</span></div>
            <div className="funnel__stage"><span>Showings</span><span>856</span></div>
            <div className="funnel__stage"><span>Offers</span><span>342</span></div>
            <div className="funnel__stage"><span>Closed</span><span>27</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardOverview({ user, setActiveSection, onNewLead }) {
  const recentLeads = [
    { name: 'Sarah Johnson', property: 'Sunset Villa #204', status: 'Hot', value: '$850,000', time: '2 min ago' },
    { name: 'Michael Chen', property: 'Ocean View Condo #108', status: 'Warm', value: '$520,000', time: '15 min ago' },
    { name: 'Emily Rodriguez', property: 'Downtown Loft #305', status: 'Hot', value: '$675,000', time: '1 hour ago' },
    { name: 'David Kim', property: 'Garden Estate #412', status: 'Cold', value: '$1,200,000', time: '3 hours ago' },
    { name: 'Lisa Thompson', property: 'Marina Bay #220', status: 'Warm', value: '$890,000', time: '5 hours ago' },
  ]
  
  const upcomingTasks = [
    { title: 'Follow-up call with Sarah Johnson', time: 'Today, 2:00 PM', priority: 'high' },
    { title: 'Property viewing - Ocean View Condo', time: 'Today, 4:30 PM', priority: 'medium' },
    { title: 'Prepare contract for Michael Chen', time: 'Tomorrow, 10:00 AM', priority: 'high' },
    { title: 'Team meeting - Weekly pipeline review', time: 'Wed, 9:00 AM', priority: 'low' },
  ]
  
  const dealStages = [
    { stage: 'New Leads', count: 45, value: '$2.1M', color: '#6366F1' },
    { stage: 'Showing Scheduled', count: 28, value: '$1.8M', color: '#8B5CF6' },
    { stage: 'Offer Submitted', count: 15, value: '$980K', color: '#F59E0B' },
    { stage: 'Under Contract', count: 8, value: '$620K', color: '#10B981' },
    { stage: 'Closed Won', count: 12, value: '$890K', color: '#059669' },
  ]

  const getStatusClass = (status) => {
    switch(status) {
      case 'Hot': return 'status-hot'
      case 'Warm': return 'status-warm'
      case 'Cold': return 'status-cold'
      default: return ''
    }
  }

  return (
    <div className="dashboard__body">
      <div className="dashboard__welcome">
        <div className="dashboard__welcome-content">
          <h2>Good morning, {user?.name}! 👋</h2>
          <p>Here's what's happening with your business today. You have 5 new leads and 3 upcoming viewings.</p>
        </div>
        <div className="dashboard__welcome-actions">
          <button className="btn btn-accent" onClick={onNewLead}>+ New Lead</button>
          <button className="btn btn-outline-white" onClick={() => setActiveSection('analytics')}>View Reports</button>
        </div>
      </div>
      
      <div className="dashboard__stats-grid">
        <div className="dashboard__stat-card">
          <div className="dashboard__stat-card-header">
            <span className="dashboard__stat-card-icon">🎯</span>
            <span className="dashboard__stat-card-trend positive">↑ 12%</span>
          </div>
          <div className="dashboard__stat-card-value">1,284</div>
          <div className="dashboard__stat-card-label">Active Leads</div>
          <div className="dashboard__stat-card-bar"><div className="dashboard__stat-card-bar-fill" style={{width: '78%'}}></div></div>
        </div>
        <div className="dashboard__stat-card">
          <div className="dashboard__stat-card-header">
            <span className="dashboard__stat-card-icon">🏠</span>
            <span className="dashboard__stat-card-trend positive">↑ 8%</span>
          </div>
          <div className="dashboard__stat-card-value">348</div>
          <div className="dashboard__stat-card-label">Properties Listed</div>
          <div className="dashboard__stat-card-bar"><div className="dashboard__stat-card-bar-fill" style={{width: '65%'}}></div></div>
        </div>
        <div className="dashboard__stat-card">
          <div className="dashboard__stat-card-header">
            <span className="dashboard__stat-card-icon">💰</span>
            <span className="dashboard__stat-card-trend positive">↑ 24%</span>
          </div>
          <div className="dashboard__stat-card-value">$4.2M</div>
          <div className="dashboard__stat-card-label">Revenue Pipeline</div>
          <div className="dashboard__stat-card-bar"><div className="dashboard__stat-card-bar-fill" style={{width: '92%'}}></div></div>
        </div>
        <div className="dashboard__stat-card">
          <div className="dashboard__stat-card-header">
            <span className="dashboard__stat-card-icon">✅</span>
            <span className="dashboard__stat-card-trend positive">↑ 15%</span>
          </div>
          <div className="dashboard__stat-card-value">27</div>
          <div className="dashboard__stat-card-label">Deals Closed (MTD)</div>
          <div className="dashboard__stat-card-bar"><div className="dashboard__stat-card-bar-fill" style={{width: '85%'}}></div></div>
        </div>
      </div>

      <div className="dashboard__grid">
        <div className="dashboard__card dashboard__card--leads">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Recent Leads</h3>
            <button className="dashboard__card-action" onClick={() => setActiveSection('leads')}>View All →</button>
          </div>
          <div className="dashboard__leads-table">
            <div className="dashboard__leads-header">
              <span>Lead</span>
              <span>Property</span>
              <span>Status</span>
              <span>Value</span>
            </div>
            {recentLeads.map((lead, i) => (
              <div className="dashboard__leads-row" key={i}>
                <div className="dashboard__leads-lead">
                  <div className="dashboard__leads-avatar">{lead.name.split(' ').map(n=>n[0]).join('')}</div>
                  <div className="dashboard__leads-info">
                    <span className="dashboard__leads-name">{lead.name}</span>
                    <span className="dashboard__leads-time">{lead.time}</span>
                  </div>
                </div>
                <span className="dashboard__leads-property">{lead.property}</span>
                <span className={`dashboard__leads-status ${getStatusClass(lead.status)}`}>{lead.status}</span>
                <span className="dashboard__leads-value">{lead.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard__card dashboard__card--tasks">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Upcoming Tasks</h3>
            <button className="dashboard__card-action" onClick={() => setActiveSection('tasks')}>View All →</button>
          </div>
          <div className="dashboard__tasks-list">
            {upcomingTasks.map((task, i) => (
              <div className="dashboard__task-item" key={i}>
                <div className={`dashboard__task-priority dashboard__task-priority--${task.priority}`}></div>
                <div className="dashboard__task-content">
                  <span className="dashboard__task-title">{task.title}</span>
                  <span className="dashboard__task-time">{task.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard__card dashboard__card--pipeline">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Deal Pipeline</h3>
            <button className="dashboard__card-action" onClick={() => setActiveSection('deals')}>View All →</button>
          </div>
          <div className="dashboard__pipeline">
            {dealStages.map((stage, i) => (
              <div className="dashboard__pipeline-stage" key={i}>
                <div className="dashboard__pipeline-header">
                  <span className="dashboard__pipeline-dot" style={{backgroundColor: stage.color}}></span>
                  <span className="dashboard__pipeline-stage-name">{stage.stage}</span>
                </div>
                <div className="dashboard__pipeline-count">{stage.count}</div>
                <div className="dashboard__pipeline-value">{stage.value}</div>
                <div className="dashboard__pipeline-bar">
                  <div className="dashboard__pipeline-bar-fill" style={{width: `${(stage.count / 50) * 100}%`, backgroundColor: stage.color}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard__card dashboard__card--performance">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Performance Overview</h3>
            <select className="dashboard__card-select" onChange={(e) => console.log('Period:', e.target.value)}>
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Quarter</option>
            </select>
          </div>
          <div className="dashboard__chart">
            <div className="dashboard__chart-bars">
              {[65, 45, 80, 55, 90, 70, 85].map((h, i) => (
                <div className="dashboard__chart-bar-wrap" key={i}>
                  <div className="dashboard__chart-bar" style={{height: `${h}%`}}></div>
                  <span className="dashboard__chart-label">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span>
                </div>
              ))}
            </div>
            <div className="dashboard__chart-summary">
              <div className="dashboard__chart-stat">
                <span className="dashboard__chart-stat-value">89%</span>
                <span className="dashboard__chart-stat-label">Conversion Rate</span>
              </div>
              <div className="dashboard__chart-stat">
                <span className="dashboard__chart-stat-value">$12.5K</span>
                <span className="dashboard__chart-stat-label">Avg. Deal Size</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Dashboard({ user, onLogout }) {
  const [activeSection, setActiveSection] = useState('overview')
  const [showNewLeadModal, setShowNewLeadModal] = useState(false)
  const [showSearchModal, setShowSearchModal] = useState(false)
  const [showNotificationsModal, setShowNotificationsModal] = useState(false)
  
  const [leads, setLeads] = useState([
    { name: 'Sarah Johnson', email: 'sarah@email.com', phone: '555-0101', property: 'Sunset Villa #204', status: 'Hot', value: '$850,000', time: '2 min ago' },
    { name: 'Michael Chen', email: 'michael@email.com', phone: '555-0102', property: 'Ocean View Condo #108', status: 'Warm', value: '$520,000', time: '15 min ago' },
    { name: 'Emily Rodriguez', email: 'emily@email.com', phone: '555-0103', property: 'Downtown Loft #305', status: 'Hot', value: '$675,000', time: '1 hour ago' },
    { name: 'David Kim', email: 'david@email.com', phone: '555-0104', property: 'Garden Estate #412', status: 'Cold', value: '$1,200,000', time: '3 hours ago' },
    { name: 'Lisa Thompson', email: 'lisa@email.com', phone: '555-0105', property: 'Marina Bay #220', status: 'Warm', value: '$890,000', time: '5 hours ago' },
  ])
  
  const [tasks, setTasks] = useState([
    { title: 'Follow-up call with Sarah Johnson', time: 'Today, 2:00 PM', priority: 'high', completed: false },
    { title: 'Property viewing - Ocean View Condo', time: 'Today, 4:30 PM', priority: 'medium', completed: false },
    { title: 'Prepare contract for Michael Chen', time: 'Tomorrow, 10:00 AM', priority: 'high', completed: false },
    { title: 'Team meeting - Weekly pipeline review', time: 'Wed, 9:00 AM', priority: 'low', completed: false },
  ])
  
  const [properties, setProperties] = useState([
    { title: 'Sunset Villa #204', address: '123 Sunset Blvd, Los Angeles', price: '$850,000', bedrooms: '3', bathrooms: '2', sqft: '1,800', status: 'Active' },
    { title: 'Ocean View Condo #108', address: '456 Ocean Drive, Miami', price: '$520,000', bedrooms: '2', bathrooms: '2', sqft: '1,200', status: 'Active' },
    { title: 'Downtown Loft #305', address: '789 Main St, New York', price: '$675,000', bedrooms: '1', bathrooms: '1', sqft: '950', status: 'Pending' },
  ])
  
  const [deals, setDeals] = useState([
    { client: 'Sarah Johnson', property: 'Sunset Villa', value: '$850,000', stage: 'Showing Scheduled', probability: '30%', lastUpdated: '2 hours ago' },
    { client: 'Michael Chen', property: 'Ocean View Condo', value: '$520,000', stage: 'Offer Submitted', probability: '60%', lastUpdated: '1 day ago' },
    { client: 'Emily Rodriguez', property: 'Downtown Loft', value: '$675,000', stage: 'New Leads', probability: '10%', lastUpdated: '3 hours ago' },
  ])
  
  const [notifications, setNotifications] = useState([
    { icon: '🎯', text: 'New lead: Sarah Johnson', time: '2 min ago' },
    { icon: '📋', text: 'Deal moved to Under Contract', time: '1 hour ago' },
    { icon: '🔔', text: 'Task reminder: Follow-up call', time: '30 min ago' },
  ])

  const handleNewLead = (leadData) => {
    setLeads([{ ...leadData, time: 'Just now' }, ...leads])
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <DashboardOverview user={user} setActiveSection={setActiveSection} onNewLead={() => setShowNewLeadModal(true)} />;
      case 'leads':
        return <LeadsSection leads={leads} setLeads={setLeads} setActiveSection={setActiveSection} />;
      case 'properties':
        return <PropertiesSection properties={properties} setProperties={setProperties} />;
      case 'deals':
        return <DealsSection deals={deals} setDeals={setDeals} />;
      case 'analytics':
        return <AnalyticsSection />;
      case 'tasks':
        return <TasksSection tasks={tasks} setTasks={setTasks} setActiveSection={setActiveSection} />;
      default:
        return <DashboardOverview user={user} setActiveSection={setActiveSection} onNewLead={() => setShowNewLeadModal(true)} />;
    }
  };

  return (
    <div className="dashboard">
      <aside className="dashboard__sidebar">
        <div className="dashboard__sidebar-header">
          <span className="dashboard__sidebar-logo-icon">🏢</span>
          <span className="dashboard__sidebar-logo-text">BEPARAGON <span>LLC</span></span>
        </div>
        <nav className="dashboard__sidebar-nav">
          {[
            { name: 'Overview', icon: '📊' },
            { name: 'Leads', icon: '🎯' },
            { name: 'Properties', icon: '🏠' },
            { name: 'Deals', icon: '📋' },
            { name: 'Tasks', icon: '✅' },
            { name: 'Analytics', icon: '📈' },
          ].map(item => (
            <button key={item.name} className={`dashboard__sidebar-link${activeSection === item.name.toLowerCase() ? ' dashboard__sidebar-link--active' : ''}`} onClick={() => setActiveSection(item.name.toLowerCase())}>
              <span className="dashboard__sidebar-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>
        <div className="dashboard__sidebar-footer">
          <button className="dashboard__sidebar-link" onClick={onLogout}>
            <span className="dashboard__sidebar-icon">🚪</span>Sign Out
          </button>
        </div>
      </aside>
      <div className="dashboard__main">
        <header className="dashboard__topbar">
          <div className="dashboard__topbar-left">
            <h1 className="dashboard__topbar-title">{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</h1>
            <span className="dashboard__topbar-subtitle">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="dashboard__topbar-actions">
            <button className="dashboard__topbar-btn" onClick={() => setShowSearchModal(true)}>🔍</button>
            <button className="dashboard__topbar-btn" onClick={() => setShowNotificationsModal(true)}>🔔<span className="dashboard__topbar-badge">{notifications.length}</span></button>
            <div className="dashboard__topbar-user">
              <div className="dashboard__topbar-avatar">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</div>
              <div className="dashboard__topbar-user-info">
                <span className="dashboard__topbar-user-name">{user?.name}</span>
                <span className="dashboard__topbar-user-role">Admin</span>
              </div>
            </div>
          </div>
        </header>
        {renderSection()}
      </div>

      <NewLeadModal isOpen={showNewLeadModal} onClose={() => setShowNewLeadModal(false)} onSubmit={handleNewLead} />
      <SearchModal isOpen={showSearchModal} onClose={() => setShowSearchModal(false)} leads={leads} properties={properties} deals={deals} />
      <NotificationsModal isOpen={showNotificationsModal} onClose={() => setShowNotificationsModal(false)} notifications={notifications} />
    </div>
  )
}

// ===== PRIVACY POLICY PAGE =====
function PrivacyPolicy() {
  return (
    <div className="privacy-policy">
      <nav className="privacy-policy__nav">
        <Link to="/" className="privacy-policy__back">← Back to Home</Link>
      </nav>
      
      <div className="privacy-policy__content">
        <h1 className="privacy-policy__title">Privacy Policy</h1>
        <p className="privacy-policy__subtitle">Your privacy is important to us. Learn how we protect your data.</p>
        
        {/* Card Grid */}
        <div className="privacy-policy__cards">
          <div className="privacy-policy__card">
            <div className="privacy-policy__card-icon">🔒</div>
            <h3>Data Security</h3>
            <p>We use industry-standard encryption to protect your personal information.</p>
          </div>
          <div className="privacy-policy__card">
            <div className="privacy-policy__card-icon">📊</div>
            <h3>Data Collection</h3>
            <p>We collect only necessary information to provide our services to you.</p>
          </div>
          <div className="privacy-policy__card">
            <div className="privacy-policy__card-icon">🎯</div>
            <h3>Your Rights</h3>
            <p>You have full control over your personal data and privacy settings.</p>
          </div>
          <div className="privacy-policy__card">
            <div className="privacy-policy__card-icon">⚡</div>
            <h3>Quick Updates</h3>
            <p>We keep you informed about changes to our privacy practices.</p>
          </div>
        </div>
        
        <section className="privacy-policy__section">
          <h2>📋 Introduction</h2>
          <p>
            At our company, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you visit our website or use our services.
          </p>
        </section>

        <section className="privacy-policy__section">
          <h2>📝 Information We Collect</h2>
          <p>We may collect personal information that you voluntarily provide to us when you:</p>
          <ul className="privacy-policy__list">
            <li>Register on the Website</li>
            <li>Express an interest in obtaining information about us or our products and services</li>
            <li>Participate in activities on the Website</li>
            <li>Contact us</li>
            <li>Subscribe to our newsletter</li>
            <li>Request a demo or trial</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>💡 How We Use Your Information</h2>
          <p>
            We use personal information collected via our Website for a variety of business purposes described below. 
            We process your personal information for these purposes in reliance on our legitimate business interests.
          </p>
          <ul className="privacy-policy__list">
            <li>To facilitate account creation and logon process</li>
            <li>To send administrative information to you</li>
            <li>To fulfill and manage your orders</li>
            <li>To post testimonials</li>
            <li>To request feedback</li>
            <li>To protect our Services</li>
            <li>To deliver targeted advertising</li>
            <li>To improve our website and services</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>🔄 Data Sharing & Transfers</h2>
          <p>We only share information with the following third parties:</p>
          <ul className="privacy-policy__list">
            <li><strong>Data Analytics Services:</strong> Google Analytics, Mixpanel</li>
            <li><strong>Customer Support:</strong> Zendesk, Intercom</li>
            <li><strong>Payment Processing:</strong> Stripe, PayPal</li>
            <li><strong>Marketing Platforms:</strong> Mailchimp, HubSpot</li>
            <li><strong>Cloud Storage:</strong> AWS, Google Cloud</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>🛡️ Your Privacy Rights</h2>
          <p>You have the following rights regarding your personal data:</p>
          <ul className="privacy-policy__list">
            <li><strong>Right to Access:</strong> Request access to your personal data</li>
            <li><strong>Right to Correction:</strong> Request correction or deletion of your personal data</li>
            <li><strong>Right to Object:</strong> Object to processing of your personal data</li>
            <li><strong>Right to Restriction:</strong> Request restriction of processing your personal data</li>
            <li><strong>Right to Transfer:</strong> Request transfer of your personal data</li>
            <li><strong>Right to Withdraw:</strong> Withdraw your consent at any time</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>🍪 Cookies & Tracking Technologies</h2>
          <p>
            We use cookies and similar tracking technologies to track the activity on our Website and hold certain information. 
            You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
          </p>
          <ul className="privacy-policy__list">
            <li>Essential cookies for site functionality</li>
            <li>Analytics cookies to understand site usage</li>
            <li>Marketing cookies for targeted advertising</li>
            <li>Preference cookies to remember your settings</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>📱 Data Security</h2>
          <p>
            We have implemented appropriate technical and organizational security measures designed to protect the security 
            of any personal information we process. Your data is encrypted both in transit and at rest using industry-standard protocols.
          </p>
        </section>

        <section className="privacy-policy__section">
          <h2>🌍 International Data Transfers</h2>
          <p>
            Your information, including personal data, may be transferred to — and maintained on — computers located 
            outside of your state, province, country or other governmental jurisdiction where the data protection laws 
            may differ from those from your jurisdiction.
          </p>
        </section>

        <section className="privacy-policy__section">
          <h2>👶 Children's Privacy</h2>
          <p>
            Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable 
            information from anyone under the age of 13. If you become aware that a child under 13 has provided us with 
            personal information, please contact us immediately.
          </p>
        </section>

        <section className="privacy-policy__section">
          <h2>🔐 Data Retention</h2>
          <p>
            We will retain your personal information only for as long as is necessary for the purposes set out in this 
            Privacy Policy. We will retain and use your information to the extent necessary to comply with our legal 
            obligations, resolve disputes, and enforce our policies.
          </p>
          <ul className="privacy-policy__list">
            <li>Account data: Retained while your account is active</li>
            <li>Transaction data: Retained for 7 years for tax purposes</li>
            <li>Marketing data: Retuned until you unsubscribe</li>
            <li>Log files: Retained for 12 months</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>⚖️ GDPR Privacy Rights</h2>
          <p>If you are a resident of the European Economic Area (EEA), you have certain data protection rights:</p>
          <ul className="privacy-policy__list">
            <li><strong>Right to Access:</strong> You have the right to request copies of your personal data</li>
            <li><strong>Right to Rectification:</strong> You can request that we correct any information you believe is inaccurate</li>
            <li><strong>Right to Erasure:</strong> You can request that we erase your personal data under certain conditions</li>
            <li><strong>Right to Restrict Processing:</strong> You can request that we restrict the processing of your data</li>
            <li><strong>Right to Data Portability:</strong> You can request that we transfer your data to another organization</li>
            <li><strong>Right to Object:</strong> You can object to our processing of your personal data</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>🇺🇸 CCPA Privacy Rights</h2>
          <p>If you are a resident of California, you have the following rights under the California Consumer Privacy Act (CCPA):</p>
          <ul className="privacy-policy__list">
            <li><strong>Right to Know:</strong> You can request what personal information we collect and how we use it</li>
            <li><strong>Right to Delete:</strong> You can request deletion of your personal information</li>
            <li><strong>Right to Opt-Out:</strong> You can opt-out of the sale of your personal information</li>
            <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your rights</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>📢 Third-Party Advertising</h2>
          <p>
            We may use third-party advertising companies to serve ads when you visit our website. These companies may use 
            information about your visits to this and other websites in order to provide advertisements about goods and 
            services of interest to you.
          </p>
          <ul className="privacy-policy__list">
            <li>Google AdSense</li>
            <li>Facebook Pixel</li>
            <li>LinkedIn Insight Tag</li>
            <li>Twitter Pixel</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>🔔 Communication Preferences</h2>
          <p>
            We may use your personal information to contact you with newsletters, marketing or promotional materials, and 
            other information that may be of interest to you. You can opt-out of receiving any of these communications 
            at any time by clicking the unsubscribe link in our emails.
          </p>
          <ul className="privacy-policy__list">
            <li>Product updates and new features</li>
            <li>Company news and announcements</li>
            <li>Educational content and guides</li>
            <li>Special offers and promotions</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>🏢 Business Transfers</h2>
          <p>
            If we are involved in a merger, acquisition, or sale of all or a portion of our assets, your personal information 
            may be transferred as part of that transaction. We will notify you before your personal information becomes subject 
            to a different privacy policy.
          </p>
        </section>

        <section className="privacy-policy__section">
          <h2>📊 Analytics Services</h2>
          <p>We use third-party analytics tools to understand how our website is used:</p>
          <ul className="privacy-policy__list">
            <li><strong>Google Analytics:</strong> Tracks website traffic and user behavior</li>
            <li><strong>Hotjar:</strong> Records user sessions for UX improvement</li>
            <li><strong>Mixpanel:</strong> Analyzes user engagement and feature usage</li>
            <li><strong>Segment:</strong> Customer data platform for unified analytics</li>
          </ul>
        </section>

        <section className="privacy-policy__section">
          <h2>🔄 Changes to This Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
            Privacy Policy on this page and updating the "last updated" date at the bottom. You are advised to review 
            this Privacy Policy periodically for any changes.
          </p>
        </section>

        <section className="privacy-policy__section">
          <h2>📧 Contact Us</h2>
          <p>If you have questions or comments about this policy, please contact us:</p>
          <div className="privacy-policy__contact-card">
            <p><strong>📧 Email:</strong>support@beparagon.to</p>
            <p><strong>📞 Phone:</strong> (405) 462-7472</p>
            <p><strong>📍 Address:</strong> 1001 S. MAIN STREET STE 500 KALISPELL, MT 59901</p>
            <p><strong>🌐 Website:</strong> www.beparagon.com</p>
          </div>
        </section>

        <p className="privacy-policy__last-updated">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}

// ===== TERMS & CONDITIONS PAGE =====
function TermsAndConditions() {
  const [openSection, setOpenSection] = useState(null)
  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index)
  }

  const sections = [
    { title: "📜 Acceptance of Terms", content: "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use our service." },
    { title: "📝 Use License", content: "Permission is granted to temporarily use this website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title. Under this license you may not: modify or copy the materials, use the materials for any commercial purpose." },
    { title: "⚠️ Disclaimer", content: "The materials on this website are provided 'as is'. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties, including without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property." },
    { title: "🚫 Limitations", content: "In no event shall we or our suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website." },
    { title: "📐 Accuracy of Materials", content: "The materials appearing on our website could include technical, typographical, or photographic errors. We do not warrant that any of the materials on its website are accurate, complete, or current." },
    { title: "🔗 Links", content: "We have not reviewed all of the sites linked to its website and are not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by us of the site." },
    { title: "💳 Payments & Billing", content: "All paid subscriptions are billed in advance. By subscribing, you authorize us to charge your payment method. Prices are subject to change with 30 days notice. Refunds are available within 14 days of purchase." },
    { title: "🔒 Account Responsibilities", content: "You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account." },
    { title: "🌐 User Generated Content", content: "Our service allows you to post, link, store, share and otherwise make available certain information. You are responsible for the content you post and its legality." },
    { title: "⚖️ Governing Law", content: "These terms and conditions are governed by and construed in accordance with the laws of the State of Montana and you irrevocably submit to the exclusive jurisdiction of the courts in that State." },
    { title: "🔄 Changes to Terms", content: "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our service, you agree to be bound by the revised terms." }
  ]
  return (
    <div className="terms-conditions">
      <nav className="terms-conditions__nav">
        <Link to="/" className="terms-conditions__back">← Back to Home</Link>
      </nav>
      
      <div className="terms-conditions__content">
        <h1 className="terms-conditions__title">Terms & Conditions</h1>
        <p className="terms-conditions__subtitle">Please read our terms and conditions carefully before using our service.</p>
        
        {/* Quick Info Cards */}
        <div className="terms-conditions__cards">
          <div className="terms-conditions__card">
            <div className="terms-conditions__card-icon">📋</div>
            <h3>Last Updated</h3>
            <p>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="terms-conditions__card">
            <div className="terms-conditions__card-icon">📧</div>
            <h3>Questions?</h3>
            <p>Contact us anytime</p>
          </div>
          <div className="terms-conditions__card">
            <div className="terms-conditions__card-icon">✅</div>
            <h3>Agreement</h3>
            <p>By using, you agree</p>
          </div>
        </div>

        {/* Accordion Sections */}
        <div className="terms-conditions__accordion">
          {sections.map((section, index) => (
            <div key={index} className={`terms-conditions__accordion-item ${openSection === index ? 'active' : ''}`}>
              <button className="terms-conditions__accordion-header" onClick={() => toggleSection(index)}>
                <span>{section.title}</span>
                <span className="terms-conditions__accordion-icon">{openSection === index ? '−' : '+'}</span>
              </button>
              {openSection === index && (
                <div className="terms-conditions__accordion-content">
                  <p>{section.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <section className="terms-conditions__section">
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
        </section>

        <section className="terms-conditions__section">
          <h2>Use License</h2>
          <p>
            Permission is granted to temporarily use this website for personal, non-commercial transitory viewing only.
          </p>
        </section>

        <section className="terms-conditions__section">
          <h2>Disclaimer</h2>
          <p>
            The materials on this website are provided "as is". We make no warranties, expressed or implied, and 
            hereby disclaim and negate all other warranties, including without limitation, implied warranties or conditions 
            of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
          </p>
        </section>

        <section className="terms-conditions__section">
          <h2>Limitations</h2>
          <p>
            In no event shall we or our suppliers be liable for any damages (including, without limitation, damages 
            for loss of data or profit, or due to business interruption) arising out of the use or inability to 
            use the materials on our website.
          </p>
        </section>

        <section className="terms-conditions__section">
          <h2>Accuracy of Materials</h2>
          <p>
            The materials appearing on our website could include technical, typographical, or photographic errors. 
            We do not warrant that any of the materials on its website are accurate, complete, or current.
          </p>
        </section>

        <section className="terms-conditions__section">
          <h2>Links</h2>
          <p>
            We have not reviewed all of the sites linked to its website and are not responsible for the contents 
            of any such linked site. The inclusion of any link does not imply endorsement by us of the site.
          </p>
        </section>

        <section className="terms-conditions__section">
          <h2>Governing Law</h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws of your jurisdiction 
            and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
          </p>
        </section>

        <section className="terms-conditions__section">
          <h2>📧 Contact Us</h2>
          <p>If you have any questions about these Terms & Conditions, please contact us:</p>
          <div className="terms-conditions__contact-card">
            <p><strong>📧 Email:</strong> support@beparagon.to</p>
            <p><strong>📞 Phone:</strong> (405) 462-7472</p>
            <p><strong>📍 Address:</strong> 1001 S. MAIN STREET STE 500 KALISPELL, MT 59901</p>
            <p><strong>🌐 Website:</strong> www.beparagon.com</p>
          </div>
        </section>

        <p className="terms-conditions__last-updated">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}

// ===== ABOUT US PAGE =====
function AboutUs() {
  const [counters, setCounters] = useState({ clients: 0, properties: 0, deals: 0, years: 0 })
  const [hasAnimated, setHasAnimated] = useState(false)
  
  useEffect(() => {
    if (hasAnimated) return
    const timer = setTimeout(() => {
      setCounters({ clients: 5000, properties: 15000, deals: 25000, years: 10 })
      setHasAnimated(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [hasAnimated])

  const teamMembers = [
    { name: 'John Smith', role: 'CEO & Founder', icon: '👨‍💼' },
    { name: 'Sarah Johnson', role: 'Chief Technology Officer', icon: '👩‍💻' },
    { name: 'Michael Brown', role: 'Head of Sales', icon: '👨‍💼' },
    { name: 'Emily Davis', role: 'Customer Success Lead', icon: '👩‍💼' },
  ]

  const features = [
    { icon: '🏠', title: 'Property Management', desc: 'Manage unlimited property listings with ease' },
    { icon: '👥', title: 'Lead Tracking', desc: 'Track and convert leads efficiently' },
    { icon: '📈', title: 'Analytics', desc: 'Real-time insights into your business' },
    { icon: '🤖', title: 'Automation', desc: 'Automate repetitive tasks and workflows' },
    { icon: '📱', title: 'Mobile App', desc: 'Access your data from anywhere' },
    { icon: '🔒', title: 'Secure & Compliant', desc: 'Bank-level security and GDPR compliant' },
  ]

  const timeline = [
    { year: '2014', title: 'Founded', desc: 'BEPARAGON was founded with a vision to revolutionize real estate CRM' },
    { year: '2016', title: 'First 1000 Clients', desc: 'Reached our first major milestone of 1000 active users' },
    { year: '2018', title: 'Mobile App Launch', desc: 'Launched our mobile app for iOS and Android' },
    { year: '2020', title: '50K Users', desc: 'Reached 50,000 active users milestone' },
    { year: '2023', title: 'Industry Leader', desc: 'Recognized as leading CRM in real estate industry' },
    { year: '2024', title: 'Global Expansion', desc: 'Expanded operations to serve clients worldwide' },
  ]
  return (
    <div className="about-us">
      <nav className="about-us__nav">
        <Link to="/" className="about-us__back">← Back to Home</Link>
      </nav>
      
      <div className="about-us__content">
        <h1 className="about-us__title">About BEPARAGON</h1>
        <p className="about-us__subtitle">Empowering Real Estate Professionals Since 2014</p>
        
        {/* Animated Stats */}
        <div className="about-us__stats">
          <div className="about-us__stat">
            <span className="about-us__stat-number">{counters.clients.toLocaleString()}+</span>
            <span className="about-us__stat-label">Happy Clients</span>
          </div>
          <div className="about-us__stat">
            <span className="about-us__stat-number">{counters.properties.toLocaleString()}+</span>
            <span className="about-us__stat-label">Properties Managed</span>
          </div>
          <div className="about-us__stat">
            <span className="about-us__stat-number">{counters.deals.toLocaleString()}+</span>
            <span className="about-us__stat-label">Deals Closed</span>
          </div>
          <div className="about-us__stat">
            <span className="about-us__stat-number">{counters.years}+</span>
            <span className="about-us__stat-label">Years Experience</span>
          </div>
        </div>
        
        {/* Features Grid */}
        <section className="about-us__section">
          <h2>🚀 What We Offer</h2>
          <div className="about-us__features-grid">
            {features.map((feature, index) => (
              <div key={index} className="about-us__feature-card" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="about-us__feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-us__section">
          <h2>Who We Are</h2>
          <p>
            BEPARAGON LLC is a leading real estate technology company dedicated to revolutionizing how real estate 
            professionals manage their businesses. We provide an all-in-one CRM platform that helps agents, brokers, 
            and teams streamline their operations and close deals faster.
          </p>
        </section>

        <section className="about-us__section">
          <h2>Our Mission</h2>
          <p>
            Our mission is to empower real estate professionals with cutting-edge technology that simplifies lead 
            management, improves client relationships, and drives business growth. We believe that the right tools 
            can transform how real estate businesses operate.
          </p>
        </section>

        <section className="about-us__section">
          <h2>What We Offer</h2>
          <ul>
            <li>Advanced Lead Management System</li>
            <li>Property Tracking & Inventory Management</li>
            <li>Automated Marketing Tools</li>
            <li>Client Relationship Management</li>
            <li>Analytics & Reporting Dashboard</li>
            <li>Team Collaboration Features</li>
          </ul>
        </section>

        <section className="about-us__section">
          <h2>Why Choose BEPARAGON?</h2>
          <ul>
            <li>User-friendly interface designed for real estate professionals</li>
            <li>Comprehensive solution eliminating the need for multiple tools</li>
            <li>Real-time data synchronization across all devices</li>
            <li>Excellent customer support and training</li>
            <li>Affordable pricing plans for businesses of all sizes</li>
          </ul>
        </section>

        <section className="about-us__section">
          <h2>👥 Our Team</h2>
          <div className="about-us__team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="about-us__team-card">
                <div className="about-us__team-avatar">{member.icon}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-us__section">
          <h2>📅 Our Journey</h2>
          <div className="about-us__timeline">
            {timeline.map((item, index) => (
              <div key={index} className="about-us__timeline-item">
                <div className="about-us__timeline-year">{item.year}</div>
                <div className="about-us__timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="about-us__section">
          <h2>Contact Us</h2>
          <p>We'd love to hear from you! Get in touch with us:</p>
          <p className="about-us__contact">
            <strong>Email:</strong> support@beparagon.to<br />
            <strong>Phone:</strong> (405) 462-7472<br />
            <strong>Address:</strong>  1001 S. MAIN STREET STE 500 KALISPELL, MT 59901
          </p>
        </section>

        <p className="about-us__last-updated">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}

// ===== MAIN APP =====
function App() {
  const [view, setView] = useState('home')
  const [user, setUser] = useState(null)

  if (view === 'login') return <LoginPage onLogin={u => { setUser(u); setView('dashboard') }} onRegister={() => setView('register')} />
  if (view === 'register') return <RegisterPage onRegister={u => { setUser(u); setView('dashboard') }} onBackToLogin={() => setView('login')} />
  if (view === 'dashboard' && user) return <Dashboard user={user} onLogout={() => { setUser(null); setView('home') }} />

  return (
    <Routes>
      <Route path="/" element={
        <div className="app">
          <Header onLoginClick={() => setView('login')} user={user} onLogout={() => { setUser(null); setView('home') }} />
          <main>
            <Hero />
            <Features />
            <Services />
            <Statistics />
            <Testimonials />
            <CTA />
          </main>
          <Footer />
        </div>
      } />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-conditions" element={<TermsAndConditions />} />
      <Route path="/about-us" element={<AboutUs />} />
    </Routes>
  )
}

export default App
