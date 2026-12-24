
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from './api'
import './Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setMessage('')
        setLoading(true)

        try {
            const response = await API.post('/auth/login', {
                email: email,
                password: password
            })

            const token =
                response.data.token ||
                response.data.accessToken ||
                response.data.jwt

            if (!token) {
                setMessage('Login response did not contain a token.')
                return
            }

            localStorage.setItem('token', token)

            // Fetch logged-in user's profile
            const profileResponse = await API.get('/auth/profile')

            const userRole = profileResponse.data.role

            setMessage('Login successful!')

            // Redirect according to user role
            if (userRole === 'ADMIN') {
                navigate('/admin-dashboard')
            } else {
                navigate('/user-dashboard')
            }

        } catch (error) {
            localStorage.removeItem('token')

            setMessage(
                error.response?.data?.message ||
                'Invalid email or password. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <h1>Welcome Back!</h1>
                <p>Login to your Event Booking account</p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>

                {message && <p>{message}</p>}

                <p className="register-link">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

                <Link to="/" className="home-link">Back to Home</Link>

            </div>
        </div>
    )
}

export default Login
