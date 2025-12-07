import { useState, useEffect } from 'react';
import axios from 'axios';

interface LocationSelectorProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  onUseLocation: () => void;
  isLocating?: boolean;
}

const LocationSelector = ({ 
  selectedCity, 
  onCityChange, 
  onUseLocation, 
  isLocating = false 
}: LocationSelectorProps) => {
  const [cities, setCities] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/turfs/cities');
        setCities(res.data);
      } catch (err) {
        console.error('Failed to fetch cities:', err);
        // Fallback cities
        setCities(['Chennai', 'Bangalore', 'Mumbai', 'Hyderabad']);
      }
    };
    fetchCities();
  }, []);

  return (
    <div className="location-selector">
      <button 
        className="location-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span className="location-text">{selectedCity || 'Select City'}</span>
        <svg 
          width="14" 
          height="14" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="location-dropdown">
          <button 
            className="location-option location-option-detect"
            onClick={() => {
              onUseLocation();
              setIsOpen(false);
            }}
            disabled={isLocating}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
              <line x1="12" y1="2" x2="12" y2="6" />
              <line x1="12" y1="18" x2="12" y2="22" />
              <line x1="2" y1="12" x2="6" y2="12" />
              <line x1="18" y1="12" x2="22" y2="12" />
            </svg>
            {isLocating ? 'Detecting...' : 'Use My Location'}
          </button>
          
          <div className="location-divider" />
          
          {cities.map((city) => (
            <button
              key={city}
              className={`location-option ${selectedCity === city ? 'active' : ''}`}
              onClick={() => {
                onCityChange(city);
                setIsOpen(false);
              }}
            >
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationSelector;
