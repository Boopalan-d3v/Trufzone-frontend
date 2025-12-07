import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useToast } from '../components/Toast';
import LoadingSpinner from '../components/LoadingSpinner';

interface Booking {
  _id: string;
  turf: {
    _id: string;
    name: string;
    location: string;
    pricePerHour: number;
  };
  date: string;
  timeSlot: string;
  status: string;
  createdAt: string;
}

const MyBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState<string | null>(null);
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/bookings/${user._id}`);
        // Sort by date descending (newest first)
        const sorted = res.data.sort((a: Booking, b: Booking) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setBookings(sorted);
      } catch (err) {
        console.error('Failed to fetch bookings:', err);
        showToast('error', 'Error', 'Failed to load bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user?._id]);

  const handleCancel = async (bookingId: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    setCancelling(bookingId);
    
    try {
      await axios.delete(`http://localhost:5000/api/bookings/${bookingId}`);
      setBookings(prev => prev.filter(b => b._id !== bookingId));
      showToast('success', 'Booking Cancelled', 'Your booking has been cancelled');
    } catch (err) {
      showToast('error', 'Error', 'Failed to cancel booking');
    } finally {
      setCancelling(null);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isUpcoming = (dateStr: string) => {
    return new Date(dateStr) >= new Date(new Date().toDateString());
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container" style={{ padding: 'var(--space-8)', maxWidth: '900px' }}>
      {/* Header */}
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ marginBottom: 'var(--space-2)' }}>My Bookings</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>
          Manage your turf reservations
        </p>
      </div>

      {/* Bookings List */}
      {bookings.length > 0 ? (
        <div className="bookings-list">
          {bookings.map((booking) => {
            const upcoming = isUpcoming(booking.date);
            
            return (
              <div key={booking._id} className="booking-item">
                {/* Icon */}
                <div className="booking-item-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2v20M2 12h20" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>

                {/* Details */}
                <div className="booking-item-details">
                  <div className="booking-item-turf">{booking.turf?.name || 'Unknown Turf'}</div>
                  <div className="booking-item-info">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px', verticalAlign: 'middle' }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {formatDate(booking.date)} • {booking.timeSlot}
                  </div>
                  <div className="booking-item-info" style={{ marginTop: '4px' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px', verticalAlign: 'middle' }}>
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {booking.turf?.location || 'Location unavailable'}
                  </div>
                </div>

                {/* Status & Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-3)' }}>
                  <span className={`booking-status ${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                  
                  {upcoming && booking.status === 'Confirmed' && (
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleCancel(booking._id)}
                      disabled={cancelling === booking._id}
                      style={{ color: 'var(--color-error)' }}
                    >
                      {cancelling === booking._id ? 'Cancelling...' : 'Cancel'}
                    </button>
                  )}
                  
                  {!upcoming && (
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-dim)' }}>
                      Completed
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-primary)" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h3>No bookings yet</h3>
          <p>Start by exploring available turfs and book your first slot!</p>
          <Link to="/" className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Explore Turfs
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
