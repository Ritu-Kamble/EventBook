
import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Contact.css'

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const [loading, setLoading] = useState(false)
    const [statusMessage, setStatusMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')

    function handleChange(event) {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value,
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        setLoading(true)
        setStatusMessage('')
        setErrorMessage('')

        try {
            const response = await fetch('http://localhost:8081/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            if (!response.ok) {
                const errorData = await response.text()
                throw new Error(errorData || 'Unable to submit your message.')
            }

            const result = await response.json()

            setStatusMessage(
                `Thank you! Your message has been submitted successfully. Reference ID: ${result.id}`
            )

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
            })
        } catch (error) {
            console.error('Contact form error:', error)
            setErrorMessage(
                'Sorry! Unable to submit your message. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="contact-page">
            <header className="contact-header">
                <Link to="/" className="contact-logo">
                    🎟️ EventBook
                </Link>

                <Link to="/events" className="contact-events-link">
                    Explore Events
                </Link>
            </header>

            <section className="contact-heading">
                <h1>Contact Us</h1>
                <p>Have a question? We would love to hear from you.</p>
            </section>

            <main className="contact-container">
                <div className="contact-information">
                    <h2>Get In Touch</h2>

                    <p>
                        Contact our team if you need help with event bookings
                        or have any questions about EventBook.
                    </p>

                    <div className="contact-info-item">
                        <h3>📧 Email</h3>
                        <p>support@eventbook.com</p>
                    </div>

                    <div className="contact-info-item">
                        <h3>📞 Phone</h3>
                        <p>+91 9876543210</p>
                    </div>

                    <div className="contact-info-item">
                        <h3>📍 Location</h3>
                        <p>Pune, Maharashtra, India</p>
                    </div>
                </div>

                <div className="contact-form-card">
                    <h2>Send Us a Message</h2>

                    {statusMessage && (
                        <p role="status" style={{ color: 'green' }}>
                            {statusMessage}
                        </p>
                    )}

                    {errorMessage && (
                        <p role="alert" style={{ color: 'red' }}>
                            {errorMessage}
                        </p>
                    )}

                    <form onSubmit={handleSubmit}>
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Enter subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />

                        <label>Message</label>
                        <textarea
                            name="message"
                            placeholder="Write your message..."
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default Contact
