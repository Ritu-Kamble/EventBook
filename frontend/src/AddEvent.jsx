
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from './api'

function AddEvent() {
    const navigate = useNavigate()

    const [categories, setCategories] = useState([])
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        eventDate: '',
        eventTime: '',
        venue: '',
        price: '',
        totalTickets: '',
        categoryId: ''
    })

    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await API.get('/categories')
                setCategories(response.data)
            } catch (error) {
                setMessage('Unable to load categories.')
            }
        }

        fetchCategories()
    }, [])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')

        if (!formData.categoryId) {
            setMessage('Please select an event category.')
            return
        }

        setLoading(true)

        try {
            await API.post(
                `/events?categoryId=${formData.categoryId}`,
                {
                    title: formData.title,
                    description: formData.description,
                    eventDate: formData.eventDate,
                    eventTime: formData.eventTime,
                    venue: formData.venue,
                    price: Number(formData.price),
                    totalTickets: Number(formData.totalTickets)
                }
            )

            alert('Event created successfully!')
            navigate('/admin-events')
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to create event. Please check your details.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ maxWidth: '650px', margin: '40px auto', padding: '25px' }}>
            <h1>Add New Event</h1>

            <p>Create a new event for users.</p>

            <form onSubmit={handleSubmit}>
                <label>Event Title</label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Category</label>
                <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>

                <br /><br />

                <label>Event Date</label>
                <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Event Time</label>
                <input
                    type="time"
                    name="eventTime"
                    value={formData.eventTime}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Venue</label>
                <input
                    type="text"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Ticket Price (₹)</label>
                <input
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Total Tickets</label>
                <input
                    type="number"
                    name="totalTickets"
                    min="1"
                    value={formData.totalTickets}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                {message && (
                    <p style={{ color: 'red' }}>{message}</p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating Event...' : 'Create Event'}
                </button>
            </form>

            <br />

            <Link to="/admin-events">Back to Event Management</Link>
        </div>
    )
}

export default AddEvent
