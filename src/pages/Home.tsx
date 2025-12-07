import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import TurfCard from '../components/TurfCard';
import LoadingSpinner from '../components/LoadingSpinner';
import LocationSelector from '../components/LocationSelector';
import SportCategoryBar from '../components/SportCategoryBar';
import useGeolocation from '../hooks/useGeolocation';

interface Turf {
  _id: string;
  name: string;
  location: string;
  city?: string;
  pricePerHour: number;
  imageUrl?: string;
  sports?: string[];
  rating?: number;
  totalReviews?: number;
  distance?: number | null;
  amenities?: string[];
}

// Hero background images for slideshow
const heroImages = [
  '/images/hero-football.png',
  '/images/hero-cricket.png',
  '/images/hero-badminton.png',
  '/images/hero-tennis.png',
];

const Home = () => {
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSport, setSelectedSport] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const { latitude, longitude, loading: geoLoading, refetch } = useGeolocation();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Hero image slideshow - change every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchTurfs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCity) params.append('city', selectedCity);
      if (selectedSport) params.append('sport', selectedSport);
      if (searchQuery) params.append('search', searchQuery);
      if (latitude && longitude) {
        params.append('lat', latitude.toString());
        params.append('lng', longitude.toString());
      }
      
      const res = await axios.get(`http://localhost:5000/api/turfs?${params.toString()}`);
      setTurfs(res.data);
    } catch (err) {
      console.error('Failed to fetch turfs:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedCity, selectedSport, searchQuery, latitude, longitude]);

  useEffect(() => {
    fetchTurfs();
  }, [fetchTurfs]);

  const handleUseLocation = () => {
    refetch();
    setSelectedCity('');
  };

  const nearbyTurfs = turfs.filter(t => t.distance !== null && t.distance !== undefined && t.distance <= 10);
  const otherTurfs = turfs.filter(t => t.distance === null || t.distance === undefined || t.distance > 10);

  return (
    <div className="home-page">
      {/* PlaySpots-Style Hero with Image Slideshow */}
      <section className="hero-playspots">
        {/* Background Image Slideshow */}
        <div className="hero-slideshow">
          {heroImages.map((img, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentImageIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
          <div className="hero-overlay-dark" />
        </div>

        {/* Slide Indicators */}
        <div className="slide-indicators">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="container hero-wrapper">
          <div className="hero-inner">
            <p className={`hero-tagline ${isVisible ? 'animate-in' : ''}`}>
              YOUR NEAREST
            </p>
            <h1 className={`hero-headline ${isVisible ? 'animate-in delay-1' : ''}`}>
              Sports Community
            </h1>
            <p className={`hero-subline ${isVisible ? 'animate-in delay-2' : ''}`}>
              IS JUST A TAP AWAY
            </p>

            {/* CTA Buttons */}
            <div className={`hero-cta-group ${isVisible ? 'animate-in delay-3' : ''}`}>
              <a href="#turfs" className="cta-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Book Venue
              </a>
              <button className="cta-secondary">
                Get Listed
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Green Filter Bar */}
      <section className="filter-bar-playspots">
        <div className="container">
          <div className="filter-bar-inner">
            {/* Location */}
            <LocationSelector
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
              onUseLocation={handleUseLocation}
              isLocating={geoLoading}
            />
            
            {/* Search */}
            <div className="filter-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search turfs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Location Status */}
            {latitude && longitude && (
              <div className="location-status-bar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Location On
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sport Categories */}
      <section className="sport-categories-section">
        <div className="container">
          <SportCategoryBar
            selectedSport={selectedSport}
            onSportChange={setSelectedSport}
          />
        </div>
      </section>

      {/* Turfs Section */}
      <section id="turfs" className="turfs-main-section">
        <div className="container">
          {loading ? (
            <div className="loading-state">
              <LoadingSpinner />
              <p>Finding venues near you...</p>
            </div>
          ) : (
            <>
              {/* Nearby Section */}
              {nearbyTurfs.length > 0 && (
                <div className="turfs-block">
                  <div className="block-header">
                    <h2>📍 Near You</h2>
                    <span className="turfs-count">{nearbyTurfs.length} venues</span>
                  </div>
                  <div className="turfs-grid">
                    {nearbyTurfs.map((turf, i) => (
                      <div key={turf._id} className="turf-animate" style={{ animationDelay: `${i * 0.08}s` }}>
                        <TurfCard turf={turf} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* All Turfs */}
              <div className="turfs-block">
                <div className="block-header">
                  <h2>
                    {selectedCity ? `🏟️ Venues in ${selectedCity}` : 
                     selectedSport ? `🏟️ ${selectedSport} Venues` : 
                     '🏟️ All Venues'}
                  </h2>
                  <span className="turfs-count">{turfs.length} available</span>
                </div>
                
                {turfs.length > 0 ? (
                  <div className="turfs-grid">
                    {(nearbyTurfs.length > 0 ? otherTurfs : turfs).map((turf, i) => (
                      <div key={turf._id} className="turf-animate" style={{ animationDelay: `${i * 0.08}s` }}>
                        <TurfCard turf={turf} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-results">
                    <span className="no-results-icon">🔍</span>
                    <h3>No venues found</h3>
                    <p>Try a different location or sport</p>
                    <button 
                      className="btn-clear-filters"
                      onClick={() => {
                        setSelectedCity('');
                        setSelectedSport('');
                        setSearchQuery('');
                      }}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
