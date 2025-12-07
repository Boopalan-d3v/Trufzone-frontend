import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useToast } from '../components/Toast';
import LoadingSpinner from '../components/LoadingSpinner';

interface Turf {
  _id: string;
  name: string;
  location: string;
  pricePerHour: number;
  imageUrl?: string;
  sports?: string[];
}

// Time slots definition
const TIME_SLOTS = [
  { value: '06:00-07:00', label: '6:00 AM - 7:00 AM' },
  { value: '07:00-08:00', label: '7:00 AM - 8:00 AM' },
  { value: '08:00-09:00', label: '8:00 AM - 9:00 AM' },
  { value: '09:00-10:00', label: '9:00 AM - 10:00 AM' },
  { value: '16:00-17:00', label: '4:00 PM - 5:00 PM' },
  { value: '17:00-18:00', label: '5:00 PM - 6:00 PM' },
  { value: '18:00-19:00', label: '6:00 PM - 7:00 PM' },
  { value: '19:00-20:00', label: '7:00 PM - 8:00 PM' },
  { value: '20:00-21:00', label: '8:00 PM - 9:00 PM' },
  { value: '21:00-22:00', label: '9:00 PM - 10:00 PM' },
];

const BookingPage = () => {
  const { turfId } = useParams<{ turfId: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [turf, setTurf] = useState<Turf | null>(null);
  const [date, setDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];
  
  // Get max date (30 days from now)
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  // Fetch turf details
  useEffect(() => {
    const fetchTurf = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/turfs/${turfId}`);
        setTurf(res.data);
      } catch (err) {
        console.error('Failed to fetch turf:', err);
        showToast('error', 'Error', 'Failed to load turf details');
      } finally {
        setLoading(false);
      }
    };
    fetchTurf();
  }, [turfId]);

  // Fetch booked slots when date changes
  useEffect(() => {
    if (date && turfId) {
      const fetchBookedSlots = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/bookings/slots/${turfId}/${date}`);
          setBookedSlots(res.data.bookedSlots || []);
        } catch (err) {
          console.error('Failed to fetch booked slots:', err);
          setBookedSlots([]);
        }
      };
      fetchBookedSlots();
    }
  }, [date, turfId]);

  const handleBooking = async () => {
    if (!user) {
      showToast('warning', 'Login Required', 'Please login to book a slot');
      navigate('/login');
      return;
    }

    if (!date || !selectedSlot) {
      showToast('warning', 'Incomplete Selection', 'Please select date and time slot');
      return;
    }

    setBooking(true);

    try {
      await axios.post('http://localhost:5000/api/bookings', {
        user: user._id,
        turf: turfId,
        date,
        timeSlot: selectedSlot,
        email: user.email,
        userName: user.name
      });
      
      showToast('success', '🎉 Booking Confirmed!', `Check your email for the ticket!`);
      navigate('/my-bookings');
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Booking failed. Please try again.';
      showToast('error', 'Booking Failed', errorMsg);
    } finally {
      setBooking(false);
    }
  };

  // Format date for display
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!turf) {
    return (
      <div className="container" style={{ padding: 'var(--space-8)' }}>
        <div className="empty-state">
          <h3>Turf not found</h3>
          <p>The turf you're looking for doesn't exist.</p>
          <Link to="/" className="btn btn-primary">Browse Turfs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      {/* Breadcrumb */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <Link to="/" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
          ← Back to Turfs
        </Link>
      </div>

      {/* Header */}
      <div className="booking-header">
        <h1>Book {turf.name}</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }}>
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {turf.location}
        </p>
      </div>

      <div className="booking-grid">
        {/* Left Column - Selection */}
        <div>
          {/* Date Selection */}
          <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
            <div className="card-body">
              <h4 style={{ marginBottom: 'var(--space-4)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Select Date
              </h4>
              <input
                type="date"
                className="form-input date-input-styled"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setSelectedSlot('');
                }}
                min={today}
                max={maxDateStr}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  fontSize: '16px',
                  border: '2px solid var(--color-border)',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  backgroundColor: 'white',
                  color: date ? 'var(--color-text-primary)' : 'var(--color-text-dim)'
                }}
              />
              {date && (
                <p style={{ marginTop: 'var(--space-2)', color: 'var(--color-accent-primary)', fontWeight: '500' }}>
                  📅 {formatDate(date)}
                </p>
              )}
            </div>
          </div>

          {/* Time Slot Selection */}
          <div className="card">
            <div className="card-body">
              <h4 style={{ marginBottom: 'var(--space-4)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Select Time Slot
              </h4>
              
              {!date ? (
                <p style={{ color: 'var(--color-text-dim)', fontSize: 'var(--font-size-sm)' }}>
                  Please select a date first
                </p>
              ) : (
                <div className="time-slots">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = bookedSlots.includes(slot.value);
                    const isSelected = selectedSlot === slot.value;
                    
                    return (
                      <button
                        key={slot.value}
                        type="button"
                        className={`time-slot ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                        onClick={() => !isBooked && setSelectedSlot(slot.value)}
                        disabled={isBooked}
                      >
                        {slot.label}
                        {isBooked && <span style={{ display: 'block', fontSize: '0.7rem' }}>Booked</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Summary */}
        <div>
          <div className="booking-summary">
            <h4 style={{ marginBottom: 'var(--space-5)' }}>Booking Summary</h4>
            
            <div className="booking-summary-row">
              <span className="booking-summary-label">Turf</span>
              <span className="booking-summary-value">{turf.name}</span>
            </div>
            
            <div className="booking-summary-row">
              <span className="booking-summary-label">Date</span>
              <span className="booking-summary-value">
                {date ? formatDate(date) : '—'}
              </span>
            </div>
            
            <div className="booking-summary-row">
              <span className="booking-summary-label">Time Slot</span>
              <span className="booking-summary-value">
                {selectedSlot ? TIME_SLOTS.find(s => s.value === selectedSlot)?.label : '—'}
              </span>
            </div>
            
            <div className="booking-summary-row">
              <span className="booking-summary-label">Duration</span>
              <span className="booking-summary-value">1 Hour</span>
            </div>
            
            <div className="booking-summary-row" style={{ borderTop: '2px solid var(--color-border)', paddingTop: 'var(--space-4)', marginTop: 'var(--space-2)' }}>
              <span className="booking-summary-label" style={{ fontWeight: '600', color: 'var(--color-text-primary)' }}>Total Amount</span>
              <span className="booking-summary-value" style={{ fontSize: 'var(--font-size-xl)', color: 'var(--color-accent-primary)' }}>
                ₹{turf.pricePerHour}
              </span>
            </div>

            {user?.email && (
              <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--color-accent-light)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)' }}>
                <span style={{ color: 'var(--color-accent-primary)' }}>📧 Confirmation will be sent to:</span>
                <br />
                <strong>{user.email}</strong>
              </div>
            )}

            <button
              className="btn btn-primary w-full btn-lg"
              style={{ marginTop: 'var(--space-6)' }}
              onClick={handleBooking}
              disabled={!date || !selectedSlot || booking}
            >
              {booking ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="loading-spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></span>
                  Processing...
                </span>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  Confirm Booking
                </>
              )}
            </button>

            {!user && (
              <p style={{ 
                textAlign: 'center', 
                marginTop: 'var(--space-4)', 
                fontSize: 'var(--font-size-sm)', 
                color: 'var(--color-text-muted)' 
              }}>
                <Link to="/login">Login</Link> to complete your booking
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
