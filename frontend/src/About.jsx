
import { Link } from 'react-router-dom'
import './About.css'

function About() {
    return (
        <div className="about-page">
            <header className="about-header">
                <Link to="/" className="about-logo">
                    🎟️ EventBook
                </Link>

                <Link to="/events" className="about-events-link">
                    Explore Events
                </Link>
            </header>

            <section className="about-hero">
                <h1>About EventBook</h1>
                <p>Your one-stop platform for discovering and booking amazing events.</p>
            </section>

            <section className="about-content">
                <div className="about-card">
                    <h2>Who We Are</h2>
                    <p>
                        EventBook is an online event booking platform designed
                        to make discovering and booking events simple and convenient.
                        Users can explore different events, view event details,
                        book tickets and manage their bookings in one place.
                    </p>
                </div>

                <div className="about-card">
                    <h2>Our Mission</h2>
                    <p>
                        Our mission is to connect people with exciting events
                        through a simple, secure and user-friendly booking experience.
                    </p>
                </div>

                <div className="about-card">
                    <h2>What We Offer</h2>
                    <ul>
                        <li>Explore upcoming events.</li>
                        <li>Search events by category and location.</li>
                        <li>Book event tickets online.</li>
                        <li>View and manage your bookings.</li>
                        <li>Secure user authentication.</li>
                    </ul>
                </div>
            </section>

            <section className="about-footer">
                <h2>Discover Events. Create Memories.</h2>
                <Link to="/events">Explore Events</Link>
            </section>
        </div>
    )
}

export default About

