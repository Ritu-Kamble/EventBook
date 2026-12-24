
import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import API from './api'

function TicketBooking() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [quantity, setQuantity] = useState(1)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleBooking = async (e) => {
        e.preventDefault()

        if (quantity < 1) {
            setMessage('Please select at least one ticket.')
            return
        }

        setLoading(true)
        setMessage('')

        try {
            const response = await API.post(
                `/bookings?eventId=${id}&quantity=${quantity}`
            )

            navigate('/booking-confirmation', {
                state: {
                    booking: response.data
                }
            })

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Booking failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ maxWidth: '600px', margin: '50px auto', padding: '25px' }}>
            <h1>🎟️ Book Your Tickets</h1>

            <p>Event ID: {id}</p>

            <form onSubmit={handleBooking}>
                <label>Number of Tickets</label>

                <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    required
                />

                {message && (
                    <p style={{ color: 'red' }}>{message}</p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? 'Booking...' : 'Confirm Booking'}
                </button>
            </form>

            <p>
                <Link to={`/events/${id}`}>Back to Event Details</Link>
            </p>
        </div>
    )
}

export default TicketBooking
