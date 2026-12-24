
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import API from './api'

function EditEvent() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')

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

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventResponse, categoryResponse] = await Promise.all([
                    API.get(`/events/${id}`),
                    API.get('/categories')
                ])

                const event = eventResponse.data

                setCategories(categoryResponse.data)

                setFormData({
                    title: event.title || '',
                    description: event.description || '',
                    eventDate: event.eventDate || '',
                    eventTime: event.eventTime || '',
                    venue: event.venue || '',
                    price: event.price ?? '',
                    totalTickets: event.totalTickets ?? '',
                    categoryId: event.category?.id?.toString() || ''
                })
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    'Unable to load event details.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [id])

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
            setMessage('Please select a category.')
            return
        }

        setSaving(true)

        try {
            await API.put(
                `/events/${id}?categoryId=${formData.categoryId}`,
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

            alert('Event updated successfully!')
            navigate('/admin-events')
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to update event. Please check your details.'
            )
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <h2 style={{ textAlign: 'center' }}>Loading Event...</h2>
    }

    return (
        <div style={{ maxWidth: '650px', margin: '40px auto', padding: '25px' }}>
            <h1>Edit Event</h1>
            <p>Update event information.</p>

            {message && <p style={{ color: 'red' }}>{message}</p>}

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

                <button type="submit" disabled={saving}>
                    {saving ? 'Updating Event...' : 'Update Event'}
                </button>
            </form>

            <br />

            <Link to="/admin-events">Back to Event Management</Link>
        </div>
    )
}

export default EditEvent
