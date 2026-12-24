
import { Link, useLocation } from 'react-router-dom'
import './BookingConfirmation.css'

function BookingConfirmation() {
    const location = useLocation()
    const booking = location.state?.booking

    if (!booking) {
        return (
            <div className="confirmation-page">
                <header className="confirmation-header">
                    <Link to="/" className="confirmation-logo">
                        🎟️ EventBook
                    </Link>
                </header>

                <main className="confirmation-container">
                    <h1>Booking Details Not Found</h1>
                    <p>Please book an event to see your confirmation.</p>

                    <Link to="/events" className="explore-button">
                        Explore Events
                    </Link>
                </main>
            </div>
        )
    }

    const formatDate = (date) => {
        if (!date) return 'Not available'

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }

    return (
        <div className="confirmation-page">
            <header className="confirmation-header">
                <Link to="/" className="confirmation-logo">
                    🎟️ EventBook
                </Link>

                <Link to="/events" className="confirmation-home">
                    Explore Events
                </Link>
            </header>

            <main className="confirmation-container">
                <div className="success-icon">
                    ✓
                </div>

                <h1>Booking Confirmed!</h1>

                <p className="confirmation-message">
                    Congratulations! Your event tickets have been booked successfully.
                </p>

                <div className="confirmation-card">
                    <div className="confirmation-card-header">
                        <h2>Booking Details</h2>
                        <span>{booking.status}</span>
                    </div>

                    <div className="confirmation-details">
                        <div>
                            <strong>Booking ID</strong>
                            <p>{booking.id ?? 'Not available'}</p>
                        </div>

                        <div>
                            <strong>Booking Reference</strong>
                            <p>{booking.bookingReference || 'Not available'}</p>
                        </div>

                        <div>
                            <strong>Event Name</strong>
                            <p>{booking.event?.title || booking.eventName || 'Not available'}</p>
                        </div>

                        <div>
                            <strong>Event Date</strong>
                            <p>{formatDate(booking.event?.eventDate || booking.eventDate)}</p>
                        </div>

                        <div>
                            <strong>Location</strong>
                            <p>{booking.event?.venue || booking.eventLocation || 'Not available'}</p>
                        </div>

                        <div>
                            <strong>Tickets</strong>
                            <p>{booking.quantity}</p>
                        </div>

                        <div>
                            <strong>Total Amount</strong>
                            <p>₹{booking.totalAmount}</p>
                        </div>
                    </div>
                </div>

                <div className="confirmation-actions">
                    <Link to="/my-bookings" className="my-bookings-button">
                        View My Bookings
                    </Link>

                    <Link to="/events" className="explore-button">
                        Explore More Events
                    </Link>
                </div>
            </main>
        </div>
    )
}

export default BookingConfirmation
