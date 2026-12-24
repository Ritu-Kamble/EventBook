
import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import API from './api'
import './App.css'

const events = [
  {
    id: 1,
    title: 'Java Developer Workshop',
    category: 'Technology',
    date: '20 January 2027',
    location: 'Pune, Maharashtra',
    price: 500,
    icon: '💻',
  },
  {
    id: 2,
    title: 'Music Concert',
    category: 'Music',
    date: '25 January 2027',
    location: 'Mumbai, Maharashtra',
    price: 800,
    icon: '🎵',
  },
  {
    id: 3,
    title: 'Sports Championship',
    category: 'Sports',
    date: '30 January 2027',
    location: 'Pune, Maharashtra',
    price: 300,
    icon: '🏆',
  },
]

function Home() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [role, setRole] = useState('USER')

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)

    if (token) {
      API.get('/auth/profile')
        .then((response) => {
          setRole(response.data.role || 'USER')
        })
        .catch(() => {
          localStorage.removeItem('token')
          setIsLoggedIn(false)
          setRole('USER')
        })
    }
  }, [])

  const handleLogout = async () => {
    try {
      await API.post('/auth/logout')
    } catch (error) {
      console.error('Logout API error:', error)
    } finally {
      localStorage.removeItem('token')
      setIsLoggedIn(false)
      setRole('USER')
      navigate('/login')
    }
  }

  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <Link to="/" className="logo">
          <span>🎟️</span> Event<span>Book</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <a href="#categories">Categories</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-buttons">
          {isLoggedIn ? (
            <>
              {role === 'ADMIN' ? (
                <Link to="/admin-dashboard" className="login-btn">
                  Admin Dashboard
                </Link>
              ) : (
                <Link to="/user-dashboard" className="login-btn">
                  My Dashboard
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="register-btn"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">Login</Link>
              <Link to="/register" className="register-btn">Register</Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-tag">✨ Discover. Book. Experience.</p>

          <h1>
            Find Your Next
            <span> Amazing Event</span>
          </h1>

          <p className="hero-description">
            Discover exciting events, book your tickets easily
            and create unforgettable memories with us.
          </p>

          <Link to="/events" className="explore-btn">
            Explore Events →
          </Link>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="search-box">
          <div>
            <label>Event Name</label>
            <input type="text" placeholder="Search events..." />
          </div>

          <div>
            <label>Location</label>
            <input type="text" placeholder="Enter city..." />
          </div>

          <div>
            <label>Event Category</label>
            <select defaultValue="">
              <option value="" disabled>Select category</option>
              <option>Technology</option>
              <option>Music</option>
              <option>Sports</option>
              <option>Education</option>
            </select>
          </div>

          <button className="search-btn">Search</button>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section" id="categories">
        <div className="section-heading">
          <p>EXPLORE BY CATEGORY</p>
          <h2>Popular Categories</h2>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <span>💻</span>
            <h3>Technology</h3>
          </div>

          <div className="category-card">
            <span>🎵</span>
            <h3>Music</h3>
          </div>

          <div className="category-card">
            <span>⚽</span>
            <h3>Sports</h3>
          </div>

          <div className="category-card">
            <span>📚</span>
            <h3>Education</h3>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="events-section" id="events">
        <div className="section-heading">
          <p>DON'T MISS OUT</p>
          <h2>Upcoming Events</h2>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <div className="event-card" key={event.id}>
              <div className="event-image">
                <span>{event.icon}</span>
                <small>{event.category}</small>
              </div>

              <div className="event-info">
                <h3>{event.title}</h3>
                <p>📅 {event.date}</p>
                <p>📍 {event.location}</p>

                <div className="event-bottom">
                  <h4>₹{event.price}</h4>
                  <Link to="/events" className="book-btn">
                    View Event
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <p>ABOUT EVENTBOOK</p>
        <h2>Making Event Booking Simple</h2>
        <p>
          EventBook helps users discover events, book tickets,
          manage their bookings and enjoy amazing experiences.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <h2>🎟️ EventBook</h2>
        <p>Your events, your experiences, your memories.</p>
        <p>© 2026 EventBook. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default Home
