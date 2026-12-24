
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import API from './api'
import './EventDetails.css'

function EventDetails() {
    const { id } = useParams()

    const [event, setEvent] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchEventDetails()
    }, [id])

    const fetchEventDetails = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await API.get(`/events/${id}`)
            setEvent(response.data)

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load event details. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (date) => {
        if (!date) return 'Date not available'

        return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }

    const formatTime = (time) => {
        if (!time) return 'Time not available'

        const [hours, minutes] = time.split(':')
        const date = new Date()
        date.setHours(Number(hours), Number(minutes))

        return date.toLocaleTimeString('en-IN', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        })
    }

    if (loading) {
        return (
            <div className="event-not-found">
                <h2>Loading Event Details...</h2>
            </div>
        )
    }

    if (error || !event) {
        return (
            <div className="event-not-found">
                <h1>Event Not Found</h1>
                <p>{error || 'This event does not exist.'}</p>
                <Link to="/events">Back to Events</Link>
            </div>
        )
    }

    return (
        <div className="event-details-page">
            <header className="details-header">
                <Link to="/" className="details-logo">
                    🎟️ EventBook
                </Link>

                <Link to="/events" className="back-events">
                    Back to Events
                </Link>
            </header>

            <main className="details-container">
                <div className="details-banner">
                    <span>🎉</span>
                </div>

                <div className="details-content">
                    <span className="details-category">
                        {event.category?.name || 'Event'}
                    </span>

                    <h1>{event.title}</h1>

                    <p className="details-description">
                        {event.description || 'No description available.'}
                    </p>

                    <div className="details-information">
                        <div>
                            <strong>📅 Event Date</strong>
                            <p>{formatDate(event.eventDate)}</p>
                        </div>

                        <div>
                            <strong>🕒 Event Time</strong>
                            <p>{formatTime(event.eventTime)}</p>
                        </div>

                        <div>
                            <strong>📍 Location</strong>
                            <p>{event.venue}</p>
                        </div>

                        <div>
                            <strong>🎟️ Available Tickets</strong>
                            <p>{event.availableTickets}</p>
                        </div>
                    </div>

                    <div className="details-booking">
                        <h2>₹{event.price}</h2>

                        {event.availableTickets > 0 ? (
                            <Link
                                to={`/book/${event.id}`}
                                className="details-book-button"
                            >
                                Book Tickets
                            </Link>
                        ) : (
                            <button disabled>
                                Sold Out
                            </button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default EventDetails
