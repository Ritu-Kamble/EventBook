
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'

function AdminEventStatistics() {
    const [statistics, setStatistics] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchStatistics()
    }, [])

    const fetchStatistics = async () => {
        try {
            const response = await API.get('/admin/event-statistics')
            setStatistics(response.data)
            setError('')
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load Event Statistics. Please login as Admin.'
            )
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <h2 style={{ textAlign: 'center' }}>Loading Event Statistics...</h2>
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', margin: '40px' }}>
                <h2>Event Statistics Error</h2>
                <p>{error}</p>
                <Link to="/admin-dashboard">Back to Dashboard</Link>
            </div>
        )
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '20px' }}>
            <h1>Admin Event Statistics</h1>
            <p>View booking and ticket statistics for every event.</p>

            <Link to="/admin-dashboard">Back to Dashboard</Link>

            {statistics.length === 0 ? (
                <p>No event statistics available.</p>
            ) : (
                <div style={{ overflowX: 'auto', marginTop: '25px' }}>
                    <table border="1" cellPadding="10" width="100%">
                        <thead>
                            <tr>
                                <th>Event ID</th>
                                <th>Event Name</th>
                                <th>Total Bookings</th>
                                <th>Confirmed</th>
                                <th>Cancelled</th>
                                <th>Tickets Booked</th>
                                <th>Available Tickets</th>
                            </tr>
                        </thead>

                        <tbody>
                            {statistics.map((item) => (
                                <tr key={item.eventId}>
                                    <td>{item.eventId}</td>
                                    <td>{item.eventTitle}</td>
                                    <td>{item.totalBookings}</td>
                                    <td>{item.confirmedBookings}</td>
                                    <td>{item.cancelledBookings}</td>
                                    <td>{item.ticketsBooked}</td>
                                    <td>{item.availableTickets}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default AdminEventStatistics
