
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'
import './AdminDashboard.css'

function AdminDashboard() {
    const [dashboard, setDashboard] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchDashboard()
    }, [])

    const fetchDashboard = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await API.get('/admin/dashboard')
            setDashboard(response.data)
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load Admin Dashboard. Please login as Admin.'
            )
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="admin-dashboard">
                <h2>Loading Admin Dashboard...</h2>
            </div>
        )
    }

    if (error) {
        return (
            <div className="admin-dashboard">
                <h2>Admin Dashboard Error</h2>
                <p>{error}</p>
                <Link to="/login">Go to Login</Link>
            </div>
        )
    }

    const stats = [
        { title: 'Total Users', value: dashboard.totalUsers, icon: '👥' },
        { title: 'Total Events', value: dashboard.totalEvents, icon: '🎉' },
        { title: 'Active Events', value: dashboard.activeEvents, icon: '📅' },
        { title: 'Total Bookings', value: dashboard.totalBookings, icon: '🎟️' },
        { title: 'Confirmed Bookings', value: dashboard.confirmedBookings, icon: '✅' },
        { title: 'Cancelled Bookings', value: dashboard.cancelledBookings, icon: '❌' },
        { title: 'Upcoming Events', value: dashboard.upcomingEvents, icon: '⏳' }
    ]

    return (
        <div className="admin-dashboard">

            <header className="admin-header">
                <h1>Admin Dashboard</h1>
                <Link to="/">Back to Home</Link>
            </header>

            <section className="admin-welcome">
                <h2>Welcome, Admin!</h2>
                <p>Manage users, events and bookings from one place.</p>
            </section>

            <section className="admin-stats">
                {stats.map((stat, index) => (
                    <div className="admin-stat-card" key={index}>
                        <span>{stat.icon}</span>
                        <h3>{stat.title}</h3>
                        <h2>{stat.value ?? 0}</h2>
                    </div>
                ))}
            </section>

            <section className="admin-management">
                <h2>Management Options</h2>

                <div className="admin-links">
                    <Link to="/admin-events">Manage Events</Link>
                    <Link to="/admin-categories">Manage Categories</Link>
                    <Link to="/admin-bookings">Manage Bookings</Link>
                    <Link to="/admin-event-statistics">Event Statistics</Link>
                    <Link to="/admin-upcoming-events">Upcoming Events</Link>
                    <Link to="/admin-contact-messages">
                        📩 Manage Contact Messages
                    </Link>
                    <Link to="/events">View All Events</Link>
                    <Link to="/contact">Contact Support</Link>
                </div>
            </section>

        </div>
    )
}

export default AdminDashboard
