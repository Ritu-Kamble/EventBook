
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'

function AdminContactMessages() {
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [deletingId, setDeletingId] = useState(null)

    useEffect(() => {
        fetchContactMessages()
    }, [])

    async function fetchContactMessages() {
        try {
            setLoading(true)
            setErrorMessage('')

            const response = await API.get('/admin/contact-messages')
            setMessages(response.data)
        } catch (error) {
            console.error('Contact Messages Error:', error)

            if (error.response?.status === 403) {
                setErrorMessage('Access Denied! Only Admin can view contact messages.')
            } else if (error.response?.status === 401) {
                setErrorMessage('Session expired. Please login again.')
            } else {
                setErrorMessage(
                    error.response?.data?.message ||
                    'Unable to load Contact Messages.'
                )
            }
        } finally {
            setLoading(false)
        }
    }

    async function handleDelete(id) {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this contact message?'
        )

        if (!confirmDelete) {
            return
        }

        try {
            setDeletingId(id)
            setErrorMessage('')
            setSuccessMessage('')

            await API.delete(`/admin/contact-messages/${id}`)

            setMessages((previousMessages) =>
                previousMessages.filter((item) => item.id !== id)
            )

            setSuccessMessage(
                `Contact Message #${id} deleted successfully.`
            )
        } catch (error) {
            console.error('Delete Contact Message Error:', error)

            if (error.response?.status === 403) {
                setErrorMessage('Access Denied! Only Admin can delete messages.')
            } else if (error.response?.status === 401) {
                setErrorMessage('Session expired. Please login again.')
            } else {
                setErrorMessage(
                    error.response?.data?.message ||
                    'Unable to delete Contact Message.'
                )
            }
        } finally {
            setDeletingId(null)
        }
    }

    return (
        <div style={{
            minHeight: '100vh',
            padding: '30px',
            backgroundColor: '#f4f6f9'
        }}>
            <div style={{
                maxWidth: '1100px',
                margin: 'auto'
            }}>
                <Link to="/admin-dashboard">
                    ← Back to Admin Dashboard
                </Link>

                <h1 style={{ marginTop: '25px' }}>
                    Contact Messages
                </h1>

                <p>View and manage messages submitted by EventBook users.</p>

                <h3>Total Messages: {messages.length}</h3>

                {successMessage && (
                    <div style={{
                        padding: '12px',
                        marginTop: '15px',
                        color: '#166534',
                        backgroundColor: '#dcfce7',
                        borderRadius: '8px'
                    }}>
                        {successMessage}
                    </div>
                )}

                {loading && <p>Loading Contact Messages...</p>}

                {errorMessage && (
                    <div style={{
                        padding: '15px',
                        color: '#b91c1c',
                        backgroundColor: '#fee2e2',
                        borderRadius: '8px'
                    }}>
                        {errorMessage}
                    </div>
                )}

                {!loading && !errorMessage && messages.length === 0 && (
                    <p>No Contact Messages Found.</p>
                )}

                {!loading && messages.map((item) => (
                    <div
                        key={item.id}
                        style={{
                            backgroundColor: 'white',
                            padding: '22px',
                            marginTop: '20px',
                            borderRadius: '10px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                        }}
                    >
                        <h2>Message #{item.id}</h2>

                        <p><strong>Name:</strong> {item.name}</p>
                        <p><strong>Email:</strong> {item.email}</p>
                        <p><strong>Subject:</strong> {item.subject}</p>

                        <div style={{
                            padding: '15px',
                            backgroundColor: '#f8fafc',
                            borderRadius: '8px',
                            whiteSpace: 'pre-wrap'
                        }}>
                            <strong>Message:</strong>
                            <p>{item.message}</p>
                        </div>

                        <p>
                            <strong>Submitted At:</strong>{' '}
                            {new Date(item.submittedAt).toLocaleString('en-IN')}
                        </p>

                        <button
                            onClick={() => handleDelete(item.id)}
                            disabled={deletingId === item.id}
                            style={{
                                padding: '10px 18px',
                                backgroundColor: '#dc2626',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: deletingId === item.id
                                    ? 'not-allowed'
                                    : 'pointer',
                                opacity: deletingId === item.id ? 0.6 : 1
                            }}
                        >
                            {deletingId === item.id
                                ? 'Deleting...'
                                : '🗑️ Delete Message'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AdminContactMessages
