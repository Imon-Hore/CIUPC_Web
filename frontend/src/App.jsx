import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useAuth } from './hooks'
import './index.css'

// Layout Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PrivateRoute from './components/PrivateRoute'
import AdminRoute from './components/AdminRoute'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Gallery from './pages/Gallery'
import GmRegistration from './pages/GmRegistration'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'

function App() {
  const { token } = useAuth()

  useEffect(() => {
    // Check authentication status on app mount
    const storedToken = localStorage.getItem('auth_token')
    if (storedToken) {
      // Token exists, user is logged in
    }
  }, [])

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Member Routes */}
            <Route
              path="/gm-registration"
              element={
                <PrivateRoute>
                  <GmRegistration />
                </PrivateRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />

            {/* Protected Admin Routes */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />

            {/* Catch-all - 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 4000,
          style: {
            background: '#0f172a',
            color: '#fff',
            fontSize: '14px',
            borderRadius: '8px',
            padding: '16px'
          },
          success: {
            style: {
              background: '#06b6d4'
            }
          },
          error: {
            style: {
              background: '#ef4444'
            }
          }
        }}
      />
    </Router>
  )
}

export default App
