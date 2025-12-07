import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const heroImages = [
  '/images/hero-football.png',
  '/images/hero-cricket.png',
  '/images/hero-tennis.png'
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        setIsTransitioning(false);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      {/* Background Image Slideshow */}
      <div className="hero-background">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`hero-bg-image ${index === currentImageIndex ? 'active' : ''} ${isTransitioning && index === currentImageIndex ? 'transitioning' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
        <div className="hero-bg-overlay" />
      </div>

      {/* Floating Sports Icons */}
      <div className="hero-floating-icons">
        <div className="floating-icon floating-icon-1">⚽</div>
        <div className="floating-icon floating-icon-2">🏏</div>
        <div className="floating-icon floating-icon-3">🎾</div>
        <div className="floating-icon floating-icon-4">🏈</div>
      </div>

      <div className="container hero-content">
        {/* Badge */}
        <div className="hero-badge animate-fade-in-up">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          #1 Turf Booking Platform
        </div>

        {/* Main Heading */}
        <h1 className="hero-title animate-fade-in-up delay-1">
          Book Your Perfect
          <br />
          Sports Turf
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle animate-fade-in-up delay-2">
          Find and reserve premium football, cricket, and tennis turfs near you. 
          Easy booking, instant confirmation, great experience.
        </p>

        {/* CTA Buttons */}
        <div className="hero-actions animate-fade-in-up delay-3">
          <a href="#turfs" className="btn btn-primary btn-lg btn-glow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Explore Turfs
          </a>
          <Link to="/register" className="btn btn-secondary btn-lg">
            Create Account
          </Link>
        </div>

        {/* Stats */}
        <div className="hero-stats animate-fade-in-up delay-4">
          <div className="hero-stat">
            <div className="hero-stat-value">50+</div>
            <div className="hero-stat-label">Premium Turfs</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">10k+</div>
            <div className="hero-stat-label">Happy Players</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">4.9★</div>
            <div className="hero-stat-label">User Rating</div>
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="hero-indicators">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`hero-indicator ${index === currentImageIndex ? 'active' : ''}`}
            onClick={() => setCurrentImageIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
