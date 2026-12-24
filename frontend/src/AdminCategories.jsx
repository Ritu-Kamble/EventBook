
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './api'

function AdminCategories() {
    const [categories, setCategories] = useState([])
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')

    const fetchCategories = async () => {
        try {
            const response = await API.get('/categories')
            setCategories(response.data)
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to load categories.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCategories()
    }, [])

    const resetForm = () => {
        setName('')
        setDescription('')
        setEditingId(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')

        const categoryData = {
            name: name.trim(),
            description: description.trim()
        }

        if (!categoryData.name) {
            setMessage('Category name is required.')
            return
        }

        try {
            if (editingId) {
                await API.put(`/categories/${editingId}`, categoryData)
                setMessage('Category updated successfully!')
            } else {
                await API.post('/categories', categoryData)
                setMessage('Category added successfully!')
            }

            resetForm()
            await fetchCategories()
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to save category.'
            )
        }
    }

    const handleEdit = (category) => {
        setEditingId(category.id)
        setName(category.name)
        setDescription(category.description || '')
        setMessage('')
    }

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this category?'
        )

        if (!confirmDelete) return

        try {
            await API.delete(`/categories/${id}`)
            setMessage('Category deleted successfully!')
            await fetchCategories()

            if (editingId === id) {
                resetForm()
            }
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to delete category. It may be linked to existing events.'
            )
        }
    }

    if (loading) {
        return <h2 style={{ textAlign: 'center' }}>Loading Categories...</h2>
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
            <h1>Admin Category Management</h1>

            <Link to="/admin-dashboard">Back to Dashboard</Link>

            <h2>{editingId ? 'Edit Category' : 'Add New Category'}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Category Name</label>
                    <br />
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter category name"
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Description</label>
                    <br />
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter category description"
                    />
                </div>

                <br />

                <button type="submit">
                    {editingId ? 'Update Category' : 'Add Category'}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel Edit
                    </button>
                )}
            </form>

            {message && <p>{message}</p>}

            <h2>All Categories</h2>

            {categories.length === 0 ? (
                <p>No categories available.</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table border="1" cellPadding="10" width="100%">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {categories.map((category) => (
                                <tr key={category.id}>
                                    <td>{category.id}</td>
                                    <td>{category.name}</td>
                                    <td>{category.description || '-'}</td>
                                    <td>
                                        <button onClick={() => handleEdit(category)}>
                                            Edit
                                        </button>

                                        {' '}

                                        <button onClick={() => handleDelete(category.id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default AdminCategories
