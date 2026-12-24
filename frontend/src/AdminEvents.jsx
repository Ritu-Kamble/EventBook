
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'

function AdminEvents() {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')

    const fetchEvents = async () => {
        try {
            const response = await API.get('/events')
            setEvents(response.data)
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to load events. Please login as Admin.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEvents()
    }, [])

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this event?'
        )

        if (!confirmDelete) return

        try {
            await API.delete(`/events/${id}`)
            setMessage('Event deleted successfully!')
            await fetchEvents()
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to delete event.'
            )
        }
    }

    if (loading) {
        return <h2 style={{ textAlign: 'center' }}>Loading Events...</h2>
    }

    return (
        <div style={{ maxWidth: '1150px', margin: '40px auto', padding: '20px' }}>
            <h1>Admin Event Management</h1>

            <p>Manage all events from this page.</p>

            <Link to="/admin-dashboard">Back to Dashboard</Link>

            <div style={{ margin: '20px 0' }}>
                <Link to="/admin-events/add">
                    <button>Add New Event</button>
                </Link>
            </div>

            {message && <p>{message}</p>}

            {events.length === 0 ? (
                <p>No events available.</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table border="1" cellPadding="10" width="100%">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Event Name</th>
                                <th>Date</th>
                                <th>Venue</th>
                                <th>Price</th>
                                <th>Available Tickets</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {events.map((event) => (
                                <tr key={event.id}>
                                    <td>{event.id}</td>
                                    <td>{event.title}</td>
                                    <td>{event.eventDate}</td>
                                    <td>{event.venue}</td>
                                    <td>₹{event.price}</td>
                                    <td>{event.availableTickets}</td>
                                    <td>{event.status}</td>

                                    <td>
                                        <Link to={`/admin-events/edit/${event.id}`}>
                                            <button>Edit</button>
                                        </Link>

                                        {' '}

                                        <button
                                            onClick={() => handleDelete(event.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default AdminEvents
