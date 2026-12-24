
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'

function AdminBookings() {
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')

    const fetchBookings = async () => {
        try {
            const response = await API.get('/admin/bookings')
            setBookings(response.data)
            setMessage('')
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to load bookings. Please login as Admin.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBookings()
    }, [])

    if (loading) {
        return <h2 style={{ textAlign: 'center' }}>Loading Bookings...</h2>
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '20px' }}>
            <h1>Admin Booking Management</h1>

            <p>View all user bookings and their status.</p>

            <Link to="/admin-dashboard">Back to Dashboard</Link>

            {message && (
                <p style={{ color: 'red', marginTop: '20px' }}>
                    {message}
                </p>
            )}

            {!message && bookings.length === 0 ? (
                <p>No bookings available.</p>
            ) : (
                !message && (
                    <div style={{ overflowX: 'auto', marginTop: '20px' }}>
                        <table border="1" cellPadding="10" width="100%">
                            <thead>
                                <tr>
                                    <th>Booking ID</th>
                                    <th>Reference</th>
                                    <th>User</th>
                                    <th>Event</th>
                                    <th>Quantity</th>
                                    <th>Total Amount</th>
                                    <th>Booking Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {bookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td>{booking.id}</td>
                                        <td>{booking.bookingReference}</td>
                                        <td>
                                            {booking.user?.fullName || 'N/A'}
                                            <br />
                                            {booking.user?.email || ''}
                                        </td>
                                        <td>{booking.event?.title || 'N/A'}</td>
                                        <td>{booking.quantity}</td>
                                        <td>₹{booking.totalAmount}</td>
                                        <td>{booking.bookingDate}</td>
                                        <td>{booking.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )
            )}
        </div>
    )
}

export default AdminBookings
