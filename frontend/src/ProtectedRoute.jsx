
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import API from './api'

function ProtectedRoute({ children, allowedRole }) {
    const [loading, setLoading] = useState(true)
    const [authorized, setAuthorized] = useState(false)
    const [role, setRole] = useState('')

    useEffect(() => {
        const checkAuthentication = async () => {
            const token = localStorage.getItem('token')

            if (!token) {
                setAuthorized(false)
                setLoading(false)
                return
            }

            try {
                const response = await API.get('/auth/profile')
                const userRole = response.data.role

                setRole(userRole)

                if (!allowedRole || userRole === allowedRole) {
                    setAuthorized(true)
                } else {
                    setAuthorized(false)
                }
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem('token')
                }

                setAuthorized(false)
            } finally {
                setLoading(false)
            }
        }

        checkAuthentication()
    }, [allowedRole])

    if (loading) {
        return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>
            Checking Authentication...
        </h2>
    }

    if (!localStorage.getItem('token') || !authorized) {
        if (role && allowedRole && role !== allowedRole) {
            return <Navigate to="/user-dashboard" replace />
        }

        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute
