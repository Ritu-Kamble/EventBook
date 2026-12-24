
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'
import './UserDashboard.css'

function UserDashboard() {
    const [user, setUser] = useState(null)
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            setLoading(true)
            setError('')

            const [profileResponse, bookingsResponse] = await Promise.all([
                API.get('/auth/profile'),
                API.get('/bookings/my')
            ])

            setUser(profileResponse.data)
            setBookings(bookingsResponse.data)

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load dashboard. Please login again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const totalBookings = bookings.length

    const upcomingEvents = bookings.filter((booking) => {
        const eventDate = booking.event?.eventDate

        return (
            booking.status === 'CONFIRMED' &&
            eventDate &&
            new Date(`${eventDate}T00:00:00`) >= today
        )
    }).length

    const cancelledBookings = bookings.filter(
        booking => booking.status === 'CANCELLED'
    ).length

    const stats = [
        { title: 'Total Bookings', value: totalBookings, icon: '🎟️' },
        { title: 'Upcoming Events', value: upcomingEvents, icon: '📅' },
        { title: 'Cancelled Bookings', value: cancelledBookings, icon: '❌' }
    ]

    if (loading) {
        return <div className="dashboard-container">
            <h2>Loading Dashboard...</h2>
        </div>
    }

    if (error) {
        return <div className="dashboard-container">
            <h2>Dashboard Error</h2>
            <p>{error}</p>
            <Link to="/login">Go to Login</Link>
        </div>
    }

    return (
        <div className="dashboard-container">

            <header className="dashboard-header">
                <h1>User Dashboard</h1>
                <Link to="/">Back to Home</Link>
            </header>

            <section className="welcome-section">
                <h2>Welcome, {user?.fullName || 'User'}!</h2>
                <p>Manage your event bookings from one place.</p>
            </section>

            <section className="profile-card">
                <h2>My Profile</h2>

                <p>
                    <strong>Name:</strong> {user?.fullName}
                </p>

                <p>
                    <strong>Email:</strong> {user?.email}
                </p>

                <p>
                    <strong>Phone:</strong> {user?.phone || 'Not provided'}
                </p>

                <Link to="/my-bookings">View My Bookings</Link>
            </section>

            <section className="stats-container">
                {stats.map((stat, index) => (
                    <div className="stat-card" key={index}>
                        <span>{stat.icon}</span>
                        <h3>{stat.title}</h3>
                        <h2>{stat.value}</h2>
                    </div>
                ))}
            </section>

            <section className="dashboard-actions">
                <h2>Quick Actions</h2>

                <Link to="/events">Explore Events</Link>
                <Link to="/my-bookings">Booking History</Link>
                <Link to="/contact">Contact Support</Link>
            </section>

        </div>
    )
}

export default UserDashboard
