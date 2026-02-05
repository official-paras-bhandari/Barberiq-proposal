import { useState, useEffect, type ReactElement } from 'react'
import './App.css'

// Professional SVG Icons
const Icons: Record<string, ReactElement> = {
    globe: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    ),
    smartphone: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
    ),
    star: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    ),
    chart: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
    ),
    users: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    ),
    calendar: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    ),
    dollar: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
    ),
    lock: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
    ),
    handshake: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="M8 12h.01M12 12h.01M16 12h.01" />
            <path d="M9 16s.9 1 3 1 3-1 3-1" />
        </svg>
    ),
}

// Slide data with clear messaging for barbers/salons
const slides = [
    {
        id: 1,
        tag: "YOUR DIGITAL STOREFRONT",
        title: "A Beautiful Booking Page",
        titleHighlight: "for Your Clients",
        subtitle: "Professional website + booking system that brings customers to YOUR door",
        image: "/assets/customer.png",
        imageType: "phone",
        features: [
            { icon: "globe", title: "Your Own Website", desc: "Professional online presence" },
            { icon: "smartphone", title: "Easy Booking", desc: "Clients book in seconds" },
            { icon: "star", title: "Google Reviews", desc: "Automated review requests" },
        ]
    },
    {
        id: 2,
        tag: "POWERFUL MANAGEMENT",
        title: "A Smart Dashboard",
        titleHighlight: "for You",
        subtitle: "See everything at a glance - appointments, revenue, staff performance",
        image: "/assets/dashboard.png",
        imageType: "desktop",
        features: [
            { icon: "chart", title: "Daily Overview", desc: "Know your earnings instantly" },
            { icon: "users", title: "Staff Tracking", desc: "See who's performing best" },
            { icon: "calendar", title: "Easy Scheduling", desc: "Manage appointments fast" },
        ]
    },
    {
        id: 3,
        tag: "FOUNDING PARTNER OFFER",
        title: "3 Months",
        titleHighlight: "Completely FREE",
        subtitle: "We're launching in Australia and want YOU as a partner",
        image: null,
        imageType: "offer",
        features: [
            { icon: "dollar", title: "$0 for 3 Months", desc: "Try everything free" },
            { icon: "lock", title: "$29/month After", desc: "Locked in for life" },
            { icon: "handshake", title: "No Contracts", desc: "Cancel anytime" },
        ]
    }
]

function App() {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)

    const nextSlide = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentSlide((prev) => (prev + 1) % slides.length)
        setTimeout(() => setIsAnimating(false), 500)
    }

    const prevSlide = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
        setTimeout(() => setIsAnimating(false), 500)
    }

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                nextSlide()
            } else if (e.key === 'ArrowLeft') {
                prevSlide()
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isAnimating])

    const slide = slides[currentSlide]

    return (
        <div className="app-container">
            {/* Background gradient effects */}
            <div className="bg-gradient-1" />
            <div className="bg-gradient-2" />

            {/* Header with logo */}
            <header className="header">
                <div className="logo-container">
                    <img src="/barberiq-logo.png" alt="BarberIQ" className="logo-img" />
                    <span className="logo-text">BARBERIQ</span>
                </div>
            </header>

            {/* Main content */}
            <main className="main-content">
                <div className={`slide-content ${isAnimating ? 'animating' : ''}`}>
                    {/* Left side - Text content */}
                    <div className="text-section">
                        <span className="slide-tag">{slide.tag}</span>

                        <h1 className="slide-title">
                            {slide.title}
                            <br />
                            <span className="title-highlight">{slide.titleHighlight}</span>
                        </h1>

                        <p className="slide-subtitle">{slide.subtitle}</p>

                        {/* Feature cards */}
                        <div className="features-grid">
                            {slide.features.map((feature, index) => (
                                <div key={index} className="feature-card">
                                    <span className="feature-icon">{Icons[feature.icon]}</span>
                                    <div className="feature-text">
                                        <h3>{feature.title}</h3>
                                        <p>{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right side - Large image showcase */}
                    <div className="image-section">
                        {slide.imageType === "phone" && (
                            <div className="phone-mockup">
                                <div className="phone-frame">
                                    <div className="phone-notch" />
                                    <img src={slide.image!} alt="Customer booking" className="phone-screen" />
                                </div>
                                <div className="phone-glow" />
                            </div>
                        )}

                        {slide.imageType === "desktop" && (
                            <div className="desktop-mockup">
                                <div className="desktop-frame">
                                    <div className="desktop-header">
                                        <div className="desktop-dots">
                                            <span className="dot red" />
                                            <span className="dot yellow" />
                                            <span className="dot green" />
                                        </div>
                                    </div>
                                    <img src={slide.image!} alt="Dashboard" className="desktop-screen" />
                                </div>
                                <div className="desktop-glow" />
                            </div>
                        )}

                        {slide.imageType === "offer" && (
                            <div className="offer-showcase">
                                <div className="offer-card">
                                    <div className="offer-badge">LIMITED OFFER</div>
                                    <div className="offer-price">
                                        <span className="price-currency">$</span>
                                        <span className="price-amount">0</span>
                                        <span className="price-period">/month</span>
                                    </div>
                                    <div className="offer-duration">for 3 months</div>
                                    <div className="offer-divider" />
                                    <div className="offer-after">
                                        <span>Then only</span>
                                        <strong>$29/month</strong>
                                        <span>forever</span>
                                    </div>
                                    <button className="offer-cta">Get Started Today</button>
                                </div>
                                <div className="offer-glow" />
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Navigation */}
            <nav className="navigation">
                <div className="slide-indicators">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={`indicator ${currentSlide === index ? 'active' : ''}`}
                            onClick={() => {
                                if (!isAnimating) {
                                    setIsAnimating(true)
                                    setCurrentSlide(index)
                                    setTimeout(() => setIsAnimating(false), 500)
                                }
                            }}
                        />
                    ))}
                </div>

                <div className="nav-buttons">
                    <button className="nav-btn" onClick={prevSlide} disabled={isAnimating}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button className="nav-btn" onClick={nextSlide} disabled={isAnimating}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Footer */}
            <footer className="footer">
                <span>© 2026 BarberIQ • The Ultimate Partnership for Professionals</span>
            </footer>
        </div>
    )
}

export default App
