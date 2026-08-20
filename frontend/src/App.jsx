import { useState, useEffect, useRef } from 'react'
import './index.css'
import { ROOMS, DINING, GALLERY, TESTIMONIALS, OFFERS, AMENITIES } from './data'

function App() {
  const [loading, setLoading] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [roomFilter, setRoomFilter] = useState('all')
  const [galleryFilter, setGalleryFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [bookingRoom, setBookingRoom] = useState(null)
  const [bookingSuccess, setBookingSuccess] = useState(null)
  const [toast, setToast] = useState(null)
  const [showBackTop, setShowBackTop] = useState(false)
  const [roomImgIndex, setRoomImgIndex] = useState(0)
  const [heroZoom, setHeroZoom] = useState(false)
  const heroRef = useRef(null)

  const rooms = ROOMS
  const dining = DINING
  const gallery = GALLERY
  const testimonials = TESTIMONIALS
  const offers = OFFERS
  const amenities = AMENITIES

  useEffect(() => {
    setTimeout(() => setLoading(false), 800)
    setTimeout(() => setHeroZoom(true), 100)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      setShowBackTop(window.scrollY > 600)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 4000)
      return () => clearTimeout(t)
    }
  }, [toast])

  useEffect(() => {
    document.body.style.overflow = (selectedRoom || bookingRoom || lightbox !== null) ? 'hidden' : ''
  }, [selectedRoom, bookingRoom, lightbox])

  const scrollTo = (id) => {
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const showToast = (msg, error = false) => setToast({ msg, error })

  const filteredRooms = roomFilter === 'all' ? rooms : rooms.filter(r => r.category === roomFilter)
  const filteredGallery = galleryFilter === 'all' ? gallery : gallery.filter(g => g.category === galleryFilter)

  const amenityIcons = {
    pool: '🏊', spa: '💆', restaurant: '🍽️', gym: '🏋️', wifi: '📶', parking: '🅿️', concierge: '🛎️', events: '🎪'
  }

  const handleBooking = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const confId = `RH-2026-${bookingRoom.id.toString().padStart(3, '0')}-${Math.floor(Math.random() * 9000 + 1000)}`
    setBookingSuccess({
      confirmationId: confId,
      room: bookingRoom.name,
      checkIn: fd.get('checkIn'),
      checkOut: fd.get('checkOut'),
      guests: parseInt(fd.get('guests')) || 1,
    })
  }

  const handleContact = (e) => {
    e.preventDefault()
    showToast('Thank you for reaching out! We\'ll get back to you within 24 hours.')
    e.target.reset()
  }

  const handleNewsletter = (e) => {
    e.preventDefault()
    showToast('Welcome! You\'ll receive our exclusive offers and updates.')
    e.target.reset()
  }

  return (
    <>
      {/* LOADER */}
      <div className={`page-loader ${loading ? '' : 'hidden'}`}>
        <div className="loader-logo">The Royal Heritage</div>
        <div className="loader-tagline">A Palace Hotel Experience</div>
        <div className="loader-bar" />
      </div>

      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? 'scrolled' : 'transparent'}`}>
        <div className="navbar-inner">
          <div className="navbar-logo" onClick={() => scrollTo('hero')}>
            <span className="logo-name">The Royal Heritage</span>
            <span className="logo-tagline">A Palace Hotel Experience</span>
          </div>
          <ul className="navbar-links">
            <li><a onClick={() => scrollTo('rooms')}>Rooms</a></li>
            <li><a onClick={() => scrollTo('dining')}>Dining</a></li>
            <li><a onClick={() => scrollTo('amenities')}>Amenities</a></li>
            <li><a onClick={() => scrollTo('gallery')}>Gallery</a></li>
            <li><a onClick={() => scrollTo('offers')}>Offers</a></li>
            <li><a onClick={() => scrollTo('contact')}>Contact</a></li>
            <li><a className="navbar-book-btn" onClick={() => scrollTo('booking-bar')}>Book Now</a></li>
          </ul>
          <div className={`mobile-toggle ${mobileOpen ? 'active' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
            <span /><span /><span />
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <a onClick={() => scrollTo('rooms')}>Rooms</a>
        <a onClick={() => scrollTo('dining')}>Dining</a>
        <a onClick={() => scrollTo('amenities')}>Amenities</a>
        <a onClick={() => scrollTo('gallery')}>Gallery</a>
        <a onClick={() => scrollTo('offers')}>Offers</a>
        <a onClick={() => scrollTo('contact')}>Contact</a>
        <a className="btn-primary" onClick={() => scrollTo('booking-bar')} style={{ marginTop: 16 }}>Book Now</a>
      </div>

      {/* HERO */}
      <section className="hero" id="hero" ref={heroRef}>
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
            alt="The Royal Heritage Hotel"
            className={heroZoom ? 'zoom' : ''}
          />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Since 1924 • Jaipur, Rajasthan</div>
          <h1>Where Heritage Meets <em>Luxury</em></h1>
          <p className="hero-sub">
            Step into a world where Rajputana grandeur meets contemporary elegance.
            Every corner tells a story of royal legacy, every moment is crafted for the extraordinary.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => scrollTo('rooms')}>Explore Rooms</button>
            <button className="btn-outline" onClick={() => scrollTo('story')}>Our Story</button>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* BOOKING BAR */}
      <div className="booking-bar" id="booking-bar">
        <form className="booking-bar-inner" onSubmit={(e) => { e.preventDefault(); scrollTo('rooms') }}>
          <div className="booking-field">
            <label>Check In</label>
            <input type="date" name="checkIn" required />
          </div>
          <div className="booking-field">
            <label>Check Out</label>
            <input type="date" name="checkOut" required />
          </div>
          <div className="booking-field">
            <label>Guests</label>
            <select name="guests">
              <option>1 Adult</option>
              <option>2 Adults</option>
              <option>2 Adults, 1 Child</option>
              <option>2 Adults, 2 Children</option>
            </select>
          </div>
          <div className="booking-field">
            <label>Room Type</label>
            <select name="roomType">
              <option value="all">All Rooms</option>
              <option value="standard">Standard</option>
              <option value="deluxe">Deluxe</option>
              <option value="suite">Suite</option>
              <option value="presidential">Presidential</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">Check Availability</button>
        </form>
      </div>

      {/* ABOUT / STORY */}
      <section id="story">
        <div className="about-split">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80" alt="Hotel Heritage" />
          </div>
          <div className="about-text">
            <span className="section-eyebrow">Our Story</span>
            <h2>A Century of Royal Hospitality</h2>
            <p>
              Built in 1924 as the personal retreat of the Maharaja of Jaipur,
              The Royal Heritage has been transformed into an award-winning luxury hotel
              that preserves the grandeur of Rajputana architecture while offering world-class amenities.
            </p>
            <p>
              Every hand-carved archway, every mirror-inlaid corridor, and every frescoed ceiling
              whispers tales of a glorious past. Today, we invite you to live that legacy &mdash;
              where every stay is a royal experience.
            </p>
            <button className="btn-primary" style={{ marginTop: 12, alignSelf: 'flex-start' }} onClick={() => scrollTo('rooms')}>
              Explore Our Rooms
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-banner">
        <div className="stat-item">
          <div className="stat-number">100+</div>
          <div className="stat-label">Years of Legacy</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">86</div>
          <div className="stat-label">Luxurious Rooms</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">4.9</div>
          <div className="stat-label">Guest Rating</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">15K+</div>
          <div className="stat-label">Happy Guests</div>
        </div>
      </div>

      {/* ROOMS */}
      <section className="section section-cream" id="rooms">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Accommodations</span>
            <h2 className="section-title">Rooms & Suites</h2>
            <p className="section-subtitle">
              Each room is a masterpiece of Rajasthani craftsmanship,
              offering a unique blend of heritage charm and modern comfort.
            </p>
            <div className="section-divider" />
          </div>
          <div className="rooms-filters">
            {['all', 'standard', 'deluxe', 'suite', 'presidential'].map(f => (
              <button key={f} className={`filter-btn ${roomFilter === f ? 'active' : ''}`} onClick={() => setRoomFilter(f)}>
                {f === 'all' ? 'All Rooms' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="rooms-grid">
            {filteredRooms.map(room => (
              <div key={room.id} className="room-card" onClick={() => { setSelectedRoom(room); setRoomImgIndex(0) }}>
                <div className="room-card-img">
                  <img src={room.image} alt={room.name} loading="lazy" />
                  {room.originalPrice > room.price && (
                    <div className="room-card-badge">{Math.round((1 - room.price / room.originalPrice) * 100)}% Off</div>
                  )}
                </div>
                <div className="room-card-body">
                  <div className="room-card-category">{room.category}</div>
                  <h3 className="room-card-name">{room.name}</h3>
                  <div className="room-card-meta">
                    <span>📐 {room.size} sq ft</span>
                    <span>👤 {room.maxGuests} Guests</span>
                    <span>🛏️ {room.bed}</span>
                    <span>🏔️ {room.view}</span>
                  </div>
                  <div className="room-card-price">
                    <span className="price">₹{room.price.toLocaleString('en-IN')}</span>
                    {room.originalPrice > room.price && <span className="original">₹{room.originalPrice.toLocaleString('en-IN')}</span>}
                    <span className="per-night">/ night</span>
                    <div className="room-card-rating">
                      <span className="stars">★</span>
                      <span className="count">{room.rating} ({room.reviews})</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="section section-dark" id="amenities">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">World-Class</span>
            <h2 className="section-title">Amenities & Facilities</h2>
            <p className="section-subtitle">
              From our Ayurvedic spa to our infinity pool with Aravalli views,
              every amenity is designed to elevate your stay.
            </p>
            <div className="section-divider" />
          </div>
          <div className="amenities-grid">
            {amenities.map((a, i) => (
              <div key={i} className="amenity-card">
                <div className="amenity-icon">{amenityIcons[a.icon] || '✨'}</div>
                <h4 className="amenity-name">{a.name}</h4>
                <p className="amenity-desc">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DINING */}
      <section className="section" id="dining">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Culinary Excellence</span>
            <h2 className="section-title">Dining Experiences</h2>
            <p className="section-subtitle">
              Four distinctive restaurants, each offering a journey through
              flavors crafted by award-winning chefs.
            </p>
            <div className="section-divider" />
          </div>
          <div className="dining-grid">
            {dining.map(d => (
              <div key={d.id} className="dining-card">
                <div className="dining-card-img">
                  <img src={d.image} alt={d.name} loading="lazy" />
                </div>
                <div className="dining-card-body">
                  <div className="dining-card-cuisine">{d.cuisine}</div>
                  <h3 className="dining-card-name">{d.name}</h3>
                  <p className="dining-card-desc">{d.description}</p>
                  <div className="dining-card-info">
                    <span>🕐 {d.timing}</span>
                  </div>
                  <div className="dining-card-highlight">{d.highlight}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section section-cream" id="gallery">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Visual Journey</span>
            <h2 className="section-title">Gallery</h2>
            <p className="section-subtitle">
              A glimpse into the royal world that awaits you.
            </p>
            <div className="section-divider" />
          </div>
          <div className="gallery-filters">
            {['all', 'exterior', 'rooms', 'dining', 'pool', 'spa', 'events'].map(f => (
              <button key={f} className={`filter-btn ${galleryFilter === f ? 'active' : ''}`} onClick={() => setGalleryFilter(f)}>
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {filteredGallery.map((img, idx) => (
              <div key={img.id} className="gallery-item" onClick={() => setLightbox(idx)}>
                <img src={img.url} alt={img.title} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span>{img.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section className="section" id="offers">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Special Packages</span>
            <h2 className="section-title">Exclusive Offers</h2>
            <p className="section-subtitle">
              Curated experiences and seasonal packages to make your stay even more memorable.
            </p>
            <div className="section-divider" />
          </div>
          <div className="offers-grid">
            {offers.map(o => (
              <div key={o.id} className="offer-card">
                <img src={o.image} alt={o.title} loading="lazy" />
                <div className="offer-card-overlay">
                  <div className="offer-discount">{o.discount} OFF</div>
                  <h3 className="offer-title">{o.title}</h3>
                  <p className="offer-desc">{o.description}</p>
                  <div className="offer-code">Code: {o.code}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-cream" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Guest Reviews</span>
            <h2 className="section-title">What Our Guests Say</h2>
            <p className="section-subtitle">
              Real stories from guests who have experienced the royal treatment.
            </p>
            <div className="section-divider" />
          </div>
          <div className="testimonials-track">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="testimonial-stars">
                  {Array.from({ length: t.rating }, (_, i) => <span key={i}>★</span>)}
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name.charAt(0)}</div>
                  <div className="testimonial-info">
                    <div className="name">{t.name}</div>
                    <div className="location">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="section-title">Contact Us</h2>
            <p className="section-subtitle">
              We'd love to hear from you. Reach out for reservations, inquiries, or just to say hello.
            </p>
            <div className="section-divider" />
          </div>
          <div className="contact-grid">
            <div>
              <div className="contact-info-item">
                <div className="contact-info-icon">📍</div>
                <div className="contact-info-text">
                  <h4>Address</h4>
                  <p>The Royal Heritage Hotel<br />Palace Road, Amer<br />Jaipur, Rajasthan 302001</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">📞</div>
                <div className="contact-info-text">
                  <h4>Phone</h4>
                  <p>+91 141 2345 678<br />+91 98765 43210 (WhatsApp)</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">✉️</div>
                <div className="contact-info-text">
                  <h4>Email</h4>
                  <p>reservations@royalheritage.in<br />info@royalheritage.in</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">🕐</div>
                <div className="contact-info-text">
                  <h4>Front Desk</h4>
                  <p>24 hours, 7 days a week<br />Check-in: 2:00 PM | Check-out: 11:00 AM</p>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" name="name" required placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" required placeholder="your@email.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" name="phone" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select name="subject" required>
                    <option value="">Select</option>
                    <option>Reservation Inquiry</option>
                    <option>Wedding & Events</option>
                    <option>Corporate Booking</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" required placeholder="Tell us how we can help..." />
              </div>
              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <div className="newsletter">
        <div className="container">
          <div className="newsletter-inner">
            <div className="newsletter-text">
              <h3>Stay Connected</h3>
              <p>Subscribe for exclusive offers, events, and royal updates.</p>
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletter}>
              <input type="email" name="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo-name">The Royal Heritage</div>
              <span className="logo-tagline">A Palace Hotel Experience</span>
              <p>A century-old palace transformed into Jaipur's finest luxury hotel, blending Rajputana heritage with world-class hospitality.</p>
              <div className="footer-social">
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="Instagram">in</a>
                <a href="#" aria-label="Twitter">𝕏</a>
                <a href="#" aria-label="YouTube">▶</a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a onClick={() => scrollTo('rooms')}>Rooms & Suites</a></li>
                <li><a onClick={() => scrollTo('dining')}>Dining</a></li>
                <li><a onClick={() => scrollTo('amenities')}>Amenities</a></li>
                <li><a onClick={() => scrollTo('gallery')}>Gallery</a></li>
                <li><a onClick={() => scrollTo('offers')}>Offers</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Experiences</h4>
              <ul>
                <li><a href="#">Heritage Walk</a></li>
                <li><a href="#">Spa & Wellness</a></li>
                <li><a href="#">Royal Dining</a></li>
                <li><a href="#">Weddings</a></li>
                <li><a href="#">Events</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a onClick={() => scrollTo('contact')}>Contact Us</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Cancellation Policy</a></li>
                <li><a href="#">Travel Guide</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Reach Us</h4>
              <ul>
                <li><a href="tel:+911412345678">+91 141 2345 678</a></li>
                <li><a href="mailto:info@royalheritage.in">info@royalheritage.in</a></li>
                <li><a href="#">Palace Road, Amer</a></li>
                <li><a href="#">Jaipur 302001</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 The Royal Heritage. All rights reserved. Design & Developed by <a href="tel:+918604438328">Anshika</a></p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + filteredGallery.length) % filteredGallery.length) }}>‹</button>
          <img src={filteredGallery[lightbox]?.url} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % filteredGallery.length) }}>›</button>
        </div>
      )}

      {/* ROOM DETAIL MODAL */}
      {selectedRoom && (
        <div className="room-modal-overlay" onClick={() => setSelectedRoom(null)}>
          <div className="room-modal" onClick={(e) => e.stopPropagation()}>
            <button className="room-modal-close" onClick={() => setSelectedRoom(null)}>✕</button>
            <div className="room-modal-gallery">
              <img src={selectedRoom.images[roomImgIndex]} alt={selectedRoom.name} />
              <div className="gallery-dots">
                {selectedRoom.images.map((_, i) => (
                  <span key={i} className={i === roomImgIndex ? 'active' : ''} onClick={() => setRoomImgIndex(i)} />
                ))}
              </div>
            </div>
            <div className="room-modal-body">
              <span className="section-eyebrow">{selectedRoom.category}</span>
              <h2>{selectedRoom.name}</h2>
              <div className="room-modal-meta">
                <span>📐 {selectedRoom.size} sq ft</span>
                <span>👤 Max {selectedRoom.maxGuests} Guests</span>
                <span>🛏️ {selectedRoom.bed}</span>
                <span>🏔️ {selectedRoom.view}</span>
                <span>★ {selectedRoom.rating} ({selectedRoom.reviews} reviews)</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#777', lineHeight: 1.8 }}>{selectedRoom.description}</p>
              <div className="room-modal-amenities">
                {selectedRoom.amenities.map(a => <span key={a}>{a}</span>)}
              </div>
              <div className="room-modal-book">
                <div>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600, color: '#2C2C2C' }}>
                    ₹{selectedRoom.price.toLocaleString('en-IN')}
                  </span>
                  {selectedRoom.originalPrice > selectedRoom.price && (
                    <span style={{ fontSize: '0.9rem', color: '#777', textDecoration: 'line-through', marginLeft: 8 }}>
                      ₹{selectedRoom.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span style={{ fontSize: '0.8rem', color: '#777', marginLeft: 4 }}>/ night</span>
                </div>
                <button className="btn-primary" onClick={() => { setBookingRoom(selectedRoom); setSelectedRoom(null); setBookingSuccess(null) }}>
                  Book This Room
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      {bookingRoom && (
        <div className="booking-modal-overlay" onClick={() => { setBookingRoom(null); setBookingSuccess(null) }}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <button className="room-modal-close" onClick={() => { setBookingRoom(null); setBookingSuccess(null) }} style={{ background: 'rgba(0,0,0,0.1)', color: '#333' }}>✕</button>
            {bookingSuccess ? (
              <div className="booking-success">
                <div className="check-icon">✓</div>
                <h3>Booking Confirmed!</h3>
                <div className="conf-id">Confirmation: {bookingSuccess.confirmationId}</div>
                <p>
                  <strong>{bookingSuccess.room}</strong><br />
                  Check-in: {bookingSuccess.checkIn}<br />
                  Check-out: {bookingSuccess.checkOut}<br />
                  Guests: {bookingSuccess.guests}<br /><br />
                  A confirmation email will be sent shortly.
                  We look forward to welcoming you!
                </p>
                <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => { setBookingRoom(null); setBookingSuccess(null) }}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <h2>Book Your Stay</h2>
                <div className="booking-room-name">{bookingRoom.name} — ₹{bookingRoom.price.toLocaleString('en-IN')} / night</div>
                <form className="contact-form" onSubmit={handleBooking}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" name="name" required placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input type="email" name="email" required placeholder="your@email.com" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone</label>
                      <input type="tel" name="phone" required placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="form-group">
                      <label>Guests</label>
                      <select name="guests">
                        {Array.from({ length: bookingRoom.maxGuests }, (_, i) => (
                          <option key={i + 1} value={i + 1}>{i + 1} Guest{i > 0 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Check-in Date</label>
                      <input type="date" name="checkIn" required />
                    </div>
                    <div className="form-group">
                      <label>Check-out Date</label>
                      <input type="date" name="checkOut" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Special Requests</label>
                    <textarea name="specialRequests" placeholder="Any special requirements or preferences..." rows={3} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Confirm Booking
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className={`toast ${toast.error ? 'error' : ''}`}>
          {toast.error ? '⚠️' : '✅'} {toast.msg}
        </div>
      )}

      {/* BACK TO TOP */}
      <button className={`back-to-top ${showBackTop ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        ↑
      </button>
    </>
  )
}

export default App
