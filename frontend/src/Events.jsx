
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'
import './Events.css'

function Events() {
    const [events, setEvents] = useState([])
    const [categories, setCategories] = useState([])

    const [search, setSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [venue, setVenue] = useState('')
    const [selectedDate, setSelectedDate] = useState('')

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchEvents()
        fetchCategories()
    }, [])

    const fetchEvents = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await API.get('/events')
            setEvents(response.data)
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load events. Please login and try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const fetchCategories = async () => {
        try {
            const response = await API.get('/categories')
            setCategories(response.data)
        } catch (error) {
            console.error('Unable to load categories:', error)
        }
    }

    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const matchesSearch = event.title
                ?.toLowerCase()
                .includes(search.toLowerCase())

            const matchesCategory =
                !selectedCategory ||
                String(event.category?.id) === selectedCategory

            const matchesVenue = event.venue
                ?.toLowerCase()
                .includes(venue.toLowerCase())

            const matchesDate =
                !selectedDate || event.eventDate === selectedDate

            return (
                matchesSearch &&
                matchesCategory &&
                matchesVenue &&
                matchesDate
            )
        })
    }, [events, search, selectedCategory, venue, selectedDate])

    const clearFilters = () => {
        setSearch('')
        setSelectedCategory('')
        setVenue('')
        setSelectedDate('')
    }

    const formatDate = (date) => {
        if (!date) return 'Date not available'

        return new Date(`${date}T00:00:00`).toLocaleDateString(
            'en-IN',
            {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }
        )
    }

    return (
        <div className="events-page">

            <header className="events-header">
                <Link to="/" className="events-logo">
                    🎟️ EventBook
                </Link>

                <Link to="/login" className="events-login">
                    Login
                </Link>
            </header>

            <section className="events-heading">
                <h1>Explore All Events</h1>
                <p>Discover exciting events and book your tickets.</p>
            </section>

            {/* Search and Filter Section */}

            <section className="events-filters">

                <h2>Search & Filter Events</h2>

                <div className="filter-grid">

                    <input
                        type="text"
                        placeholder="Search event name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>

                        {categories.map((category) => (
                            <option
                                key={category.id}
                                value={category.id}
                            >
                                {category.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="text"
                        placeholder="Search venue..."
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                    />

                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />

                </div>

                <button
                    type="button"
                    className="clear-filter-btn"
                    onClick={clearFilters}
                >
                    Clear Filters
                </button>

            </section>

            {loading && <p>Loading Events...</p>}

            {error && (
                <div>
                    <p>{error}</p>
                    <Link to="/login">Go to Login</Link>
                </div>
            )}

            {!loading && !error && (
                <>
                    <p className="events-result-count">
                        Showing {filteredEvents.length} of {events.length} Events
                    </p>

                    {filteredEvents.length === 0 ? (
                        <p>No Events Found. Try different filters.</p>
                    ) : (
                        <section className="events-list">

                            {filteredEvents.map((event) => (
                                <div className="listing-card" key={event.id}>

                                    <div className="listing-image">
                                        🎉
                                    </div>

                                    <div className="listing-info">

                                        <span className="listing-category">
                                            {event.category?.name || 'Event'}
                                        </span>

                                        <h2>{event.title}</h2>

                                        <p>
                                            📅 {formatDate(event.eventDate)}
                                        </p>

                                        <p>
                                            📍 {event.venue}
                                        </p>

                                        <p>
                                            🎟️ Available Tickets: {event.availableTickets}
                                        </p>

                                        <div className="listing-bottom">

                                            <h3>₹{event.price}</h3>

                                            <Link
                                                to={`/events/${event.id}`}
                                                className="listing-book"
                                            >
                                                View Details
                                            </Link>

                                        </div>

                                    </div>

                                </div>
                            ))}

                        </section>
                    )}
                </>
            )}

        </div>
    )
}

export default Events
