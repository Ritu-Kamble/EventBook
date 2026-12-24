
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from './api'
import './MyBookings.css'

function MyBookings() {
    const [bookings, setBookings] = useState([])
    const [paymentStatuses, setPaymentStatuses] = useState({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    const navigate = useNavigate()

    useEffect(() => {
        fetchBookings()
    }, [])

    const fetchBookings = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await API.get('/bookings/my')
            const userBookings = response.data

            setBookings(userBookings)

            // Fetch payment status for every booking
            const statusResults = await Promise.all(
                userBookings.map(async (booking) => {
                    try {
                        const paymentResponse = await API.get(
                            `/payments/status/${booking.id}`
                        )

                        return [booking.id, paymentResponse.data]

                    } catch {
                        return [booking.id, 'UNKNOWN']
                    }
                })
            )

            setPaymentStatuses(
                Object.fromEntries(statusResults)
            )

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load your bookings. Please login again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (date) => {
        if (!date) return 'Date not available'

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }

    const handleCancel = async (bookingId) => {
        const confirmed = window.confirm(
            'Are you sure you want to cancel this booking?'
        )

        if (!confirmed) return

        try {
            setMessage('')

            await API.put(`/bookings/${bookingId}/cancel`)

            setMessage('Booking cancelled successfully!')

            await fetchBookings()

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to cancel booking.'
            )
        }
    }

    const handlePayment = (bookingId) => {
        navigate(`/payment/${bookingId}`)
    }

    return (
        <div className="my-bookings-page">

            <header className="bookings-header">
                <Link to="/" className="bookings-logo">
                    🎟️ EventBook
                </Link>

                <Link to="/events" className="browse-events">
                    Browse Events
                </Link>
            </header>

            <section className="bookings-heading">
                <h1>My Bookings</h1>
                <p>View and manage your event ticket bookings.</p>
            </section>

            <section className="bookings-container">

                {loading && <h2>Loading Bookings...</h2>}

                {error && (
                    <div className="no-bookings">
                        <p>{error}</p>
                        <Link to="/login">Go to Login</Link>
                    </div>
                )}

                {message && <p>{message}</p>}

                {!loading && !error && bookings.length === 0 && (
                    <div className="no-bookings">
                        <h2>No Bookings Found</h2>
                        <p>You have not booked any events yet.</p>
                        <Link to="/events">Explore Events</Link>
                    </div>
                )}

                {!loading && !error && bookings.map((booking) => {
                    const paymentStatus =
                        paymentStatuses[booking.id] || 'UNKNOWN'

                    return (
                        <div className="booking-card" key={booking.id}>

                            <div className="booking-card-top">
                                <div>
                                    <span className="booking-label">
                                        Booking Reference
                                    </span>

                                    <h3>{booking.bookingReference}</h3>
                                </div>

                                <span className="booking-status">
                                    {booking.status}
                                </span>
                            </div>

                            <div className="booking-card-body">

                                <h2>
                                    {booking.event?.title || 'Event'}
                                </h2>

                                <p>
                                    📅 {formatDate(booking.event?.eventDate)}
                                </p>

                                <p>
                                    📍 {booking.event?.venue || 'Location not available'}
                                </p>

                                <p>
                                    🎟️ Tickets: {booking.quantity}
                                </p>

                                <p>
                                    💳 Payment Status: <strong>{paymentStatus}</strong>
                                </p>

                            </div>

                            <div className="booking-card-bottom">

                                <h3>₹{booking.totalAmount}</h3>

                                <div className="booking-actions">

                                    {booking.status === 'CONFIRMED' ? (
                                        <>
                                            {paymentStatus === 'SUCCESS' ? (
                                                <span className="paid-status">
                                                    PAID ✓
                                                </span>
                                            ) : paymentStatus === 'FAILED' ||
                                                paymentStatus === 'NOT_PAID' ? (
                                                <button
                                                    className="pay-now-btn"
                                                    onClick={() => handlePayment(booking.id)}
                                                >
                                                    {paymentStatus === 'FAILED'
                                                        ? 'Retry Payment'
                                                        : 'Pay Now'}
                                                </button>
                                            ) : (
                                                <span>Checking Payment...</span>
                                            )}

                                            <button
                                                onClick={() => handleCancel(booking.id)}
                                            >
                                                Cancel Booking
                                            </button>
                                        </>
                                    ) : (
                                        <span>Booking Cancelled</span>
                                    )}

                                </div>

                            </div>

                        </div>
                    )
                })}

            </section>
        </div>
    )
}

export default MyBookings
