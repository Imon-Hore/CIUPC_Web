import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks'
import toast from 'react-hot-toast'

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Logged out successfully')
      navigate('/')
      setMenuOpen(false)
    } catch (error) {
      toast.error('Failed to logout')
    }
  }

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-bold text-xl flex items-center gap-2">
            <img
              src="/ciupc_logo.png"
              alt="CIUPC Logo"
              className="h-10 w-10"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
            <span className="hidden sm:inline">CIUPC</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-secondary transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-secondary transition">
              About
            </Link>
            <Link to="/events" className="hover:text-secondary transition">
              Events
            </Link>
            <Link to="/gallery" className="hover:text-secondary transition">
              Gallery
            </Link>
            <Link to="/contact" className="hover:text-secondary transition">
              Contact
            </Link>

            {/* Auth Menu */}
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm">Hi, {user?.name?.split(' ')[0]}</span>
                <Link to="/dashboard" className="btn-secondary text-sm">
                  Dashboard
                </Link>
                {user?.role === 'admin' || user?.role === 'super_admin' ? (
                  <Link to="/admin" className="btn-accent text-sm">
                    Admin
                  </Link>
                ) : null}
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              to="/"
              className="block px-4 py-2 hover:bg-primary-dark rounded transition"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block px-4 py-2 hover:bg-primary-dark rounded transition"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/events"
              className="block px-4 py-2 hover:bg-primary-dark rounded transition"
              onClick={() => setMenuOpen(false)}
            >
              Events
            </Link>
            <Link
              to="/gallery"
              className="block px-4 py-2 hover:bg-primary-dark rounded transition"
              onClick={() => setMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="block px-4 py-2 hover:bg-primary-dark rounded transition"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>

            {/* Mobile Auth Menu */}
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="block px-4 py-2 bg-secondary text-primary rounded font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Dashboard
                </Link>
                {user?.role === 'admin' || user?.role === 'super_admin' ? (
                  <Link
                    to="/admin"
                    className="block px-4 py-2 bg-accent text-white rounded font-medium"
                    onClick={() => setMenuOpen(false)}
                  >
                    Admin Panel
                  </Link>
                ) : null}
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 bg-red-500 text-white rounded font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 bg-secondary text-primary rounded font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 bg-primary-light text-white rounded font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
