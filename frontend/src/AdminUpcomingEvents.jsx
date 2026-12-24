
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'

function AdminUpcomingEvents() {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchUpcomingEvents()
    }, [])

    const fetchUpcomingEvents = async () => {
        try {
            const response = await API.get('/admin/upcoming-events')
            setEvents(response.data)
            setError('')
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load upcoming events. Please login as Admin.'
            )
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <h2 style={{ textAlign: 'center' }}>
                Loading Upcoming Events...
            </h2>
        )
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', margin: '40px' }}>
                <h2>Upcoming Events Error</h2>
                <p>{error}</p>
                <Link to="/admin-dashboard">Back to Dashboard</Link>
            </div>
        )
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '20px' }}>
            <h1>Admin Upcoming Events</h1>
            <p>View all upcoming active events.</p>

            <Link to="/admin-dashboard">Back to Dashboard</Link>

            {events.length === 0 ? (
                <p style={{ marginTop: '20px' }}>
                    No upcoming events available.
                </p>
            ) : (
                <div style={{ overflowX: 'auto', marginTop: '25px' }}>
                    <table border="1" cellPadding="10" width="100%">
                        <thead>
                            <tr>
                                <th>Event ID</th>
                                <th>Event Name</th>
                                <th>Event Date</th>
                                <th>Event Time</th>
                                <th>Venue</th>
                                <th>Price</th>
                                <th>Total Tickets</th>
                                <th>Available Tickets</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {events.map((event) => (
                                <tr key={event.id}>
                                    <td>{event.id}</td>
                                    <td>{event.title}</td>
                                    <td>{event.eventDate}</td>
                                    <td>{event.eventTime}</td>
                                    <td>{event.venue}</td>
                                    <td>₹{event.price}</td>
                                    <td>{event.totalTickets}</td>
                                    <td>{event.availableTickets}</td>
                                    <td>{event.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default AdminUpcomingEvents
