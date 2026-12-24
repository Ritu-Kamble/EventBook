
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './Home'
import Login from './Login'
import Register from './Register'
import Events from './Events'
import EventDetails from './EventDetails'
import TicketBooking from './TicketBooking'
import BookingConfirmation from './BookingConfirmation'
import MyBookings from './MyBookings'
import UserDashboard from './UserDashboard'
import AdminDashboard from './AdminDashboard'
import About from './About'
import Contact from './Contact'
import AdminEvents from './AdminEvents'
import AddEvent from './AddEvent'
import EditEvent from './EditEvent'
import AdminCategories from './AdminCategories'
import AdminBookings from './AdminBookings'
import AdminEventStatistics from './AdminEventStatistics'
import AdminUpcomingEvents from './AdminUpcomingEvents'
import AdminContactMessages from './AdminContactMessages'
import Payment from './Payment'
import ProtectedRoute from './ProtectedRoute'

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                {/* User Protected Pages */}
                <Route
                    path="/events"
                    element={
                        <ProtectedRoute>
                            <Events />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/events/:id"
                    element={
                        <ProtectedRoute>
                            <EventDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/book/:id"
                    element={
                        <ProtectedRoute>
                            <TicketBooking />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/booking-confirmation"
                    element={
                        <ProtectedRoute>
                            <BookingConfirmation />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-bookings"
                    element={
                        <ProtectedRoute>
                            <MyBookings />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payment/:bookingId"
                    element={
                        <ProtectedRoute>
                            <Payment />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user-dashboard"
                    element={
                        <ProtectedRoute>
                            <UserDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Admin Protected Pages */}
                <Route
                    path="/admin-dashboard"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-events"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminEvents />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-events/add"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AddEvent />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-events/edit/:id"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <EditEvent />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-categories"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminCategories />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-bookings"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminBookings />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-event-statistics"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminEventStatistics />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-upcoming-events"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminUpcomingEvents />
                        </ProtectedRoute>
                    }
                />

                {/* Admin Contact Messages */}
                <Route
                    path="/admin-contact-messages"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminContactMessages />
                        </ProtectedRoute>
                    }
                />

                {/* Page Not Found */}
                <Route
                    path="*"
                    element={<h1 style={{ textAlign: 'center' }}>404 - Page Not Found</h1>}
                />

            </Routes>
        </BrowserRouter>
    )
}

export default App
