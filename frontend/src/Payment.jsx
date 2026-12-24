
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import API from './api'
import './Payment.css'

function Payment() {
    const { bookingId } = useParams()
    const navigate = useNavigate()

    const [booking, setBooking] = useState(null)
    const [payment, setPayment] = useState(null)
    const [loading, setLoading] = useState(true)
    const [processing, setProcessing] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchBooking()
    }, [bookingId])

    const fetchBooking = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await API.get(`/bookings/${bookingId}`)
            setBooking(response.data)
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load booking details.'
            )
        } finally {
            setLoading(false)
        }
    }

    const handlePayment = async (paymentStatus) => {
        try {
            setProcessing(true)
            setError('')

            const response = await API.post('/payments/process', {
                bookingId: Number(bookingId),
                paymentStatus
            })

            setPayment(response.data)

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Payment processing failed.'
            )
        } finally {
            setProcessing(false)
        }
    }

    if (loading) {
        return <h2>Loading Payment Details...</h2>
    }

    if (error && !booking) {
        return (
            <div className="payment-page">
                <h2>{error}</h2>
                <Link to="/my-bookings">Back to My Bookings</Link>
            </div>
        )
    }

    if (!booking) return null

    return (
        <div className="payment-page">

            <div className="payment-card">

                <h1>🎟️ EventBook Payment</h1>

                <p className="payment-subtitle">
                    Review your booking and complete simulated payment.
                </p>

                <div className="payment-details">

                    <h2>Booking Summary</h2>

                    <p>
                        <strong>Booking ID:</strong> {booking.id}
                    </p>

                    <p>
                        <strong>Reference:</strong> {booking.bookingReference}
                    </p>

                    <p>
                        <strong>Event:</strong> {booking.event?.title || 'Event'}
                    </p>

                    <p>
                        <strong>Tickets:</strong> {booking.quantity}
                    </p>

                    <p>
                        <strong>Booking Status:</strong> {booking.status}
                    </p>

                    <h2 className="payment-amount">
                        Total Amount: ₹{booking.totalAmount}
                    </h2>

                </div>

                {error && (
                    <p className="payment-error">{error}</p>
                )}

                {payment ? (
                    <div className="payment-result">

                        <h2>
                            {payment.paymentStatus === 'SUCCESS'
                                ? '✅ Payment Successful!'
                                : '❌ Payment Failed'}
                        </h2>

                        <p>
                            Payment ID: {payment.paymentId}
                        </p>

                        <p>
                            Transaction ID: {payment.transactionReference}
                        </p>

                        <p>
                            Status: {payment.paymentStatus}
                        </p>

                        <p>{payment.message}</p>

                        <button onClick={() => navigate('/my-bookings')}>
                            Go to My Bookings
                        </button>

                    </div>
                ) : booking.status !== 'CONFIRMED' ? (
                    <p className="payment-error">
                        Only confirmed bookings can be paid.
                    </p>
                ) : (
                    <div className="payment-actions">

                        <h3>Choose Simulated Payment Result</h3>

                        <button
                            className="success-payment-btn"
                            disabled={processing}
                            onClick={() => handlePayment('SUCCESS')}
                        >
                            {processing ? 'Processing...' : 'Pay Successfully'}
                        </button>

                        <button
                            className="failed-payment-btn"
                            disabled={processing}
                            onClick={() => handlePayment('FAILED')}
                        >
                            Simulate Failed Payment
                        </button>

                    </div>
                )}

                <Link to="/my-bookings" className="back-bookings">
                    Back to My Bookings
                </Link>

            </div>

        </div>
    )
}

export default Payment
