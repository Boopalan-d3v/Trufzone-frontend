import { Link } from 'react-router-dom';

interface TurfCardProps {
  turf: {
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
  };
}

const TurfCard = ({ turf }: TurfCardProps) => {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i} className="star empty">★</span>);
    }
    return stars;
  };

  return (
    <div className="turf-card">
      {/* Image Section */}
      <div className="turf-card-image">
        {turf.imageUrl ? (
          <img src={turf.imageUrl} alt={turf.name} loading="lazy" />
        ) : (
          <div className="turf-card-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="12" cy="12" r="3" />
              <path d="M3 12h6M15 12h6M12 3v6M12 15v6" />
            </svg>
          </div>
        )}
        
        {/* Price Badge */}
        <span className="turf-card-price">
          ₹{turf.pricePerHour}/hr
        </span>

        {/* Distance Badge */}
        {turf.distance !== null && turf.distance !== undefined && (
          <span className="turf-card-distance">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {turf.distance} km
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="turf-card-body">
        <h3 className="turf-card-name">{turf.name}</h3>
        
        <div className="turf-card-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {turf.location}
        </div>

        {/* Rating */}
        {turf.rating && (
          <div className="turf-card-rating">
            <div className="rating-stars">
              {renderStars(turf.rating)}
            </div>
            <span className="rating-value">{turf.rating.toFixed(1)}</span>
            {turf.totalReviews && (
              <span className="rating-count">({turf.totalReviews} reviews)</span>
            )}
          </div>
        )}

        {/* Sports Tags */}
        {turf.sports && turf.sports.length > 0 && (
          <div className="turf-card-sports">
            {turf.sports.slice(0, 3).map((sport, index) => (
              <span key={index} className="turf-card-sport-tag">
                {sport}
              </span>
            ))}
            {turf.sports.length > 3 && (
              <span className="turf-card-sport-tag more">+{turf.sports.length - 3}</span>
            )}
          </div>
        )}

        {/* Amenities Preview */}
        {turf.amenities && turf.amenities.length > 0 && (
          <div className="turf-card-amenities">
            {turf.amenities.slice(0, 3).map((amenity, index) => (
              <span key={index} className="amenity-tag">
                {amenity}
              </span>
            ))}
          </div>
        )}

        <Link to={`/book/${turf._id}`} className="btn btn-primary btn-book">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          Book Now
        </Link>
      </div>
    </div>
  );
};

export default TurfCard;
