import { useEffect, useState } from 'react'
import { useAuth } from '../hooks'
import { api } from '../services/api'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { user } = useAuth()
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [gmStatus, setGmStatus] = useState(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)

      // Fetch event registrations
      const regRes = await api.get('/user/event-registrations')
      setRegistrations(regRes.data.data || [])

      // Fetch GM status
      try {
        const gmRes = await api.get('/gm-registration/status')
        setGmStatus(gmRes.data.data)
      } catch (error) {
        // GM registration not found, that's ok
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome, {user?.name}!</h1>
          <p className="text-gray-600">Manage your CIUPC membership and event registrations</p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Membership Status */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-600 text-sm mb-2">Membership Status</h3>
            <p className="text-2xl font-bold">
              {user?.membership_status === 'active' ? (
                <span className="text-green-600">Active</span>
              ) : user?.membership_status === 'pending' ? (
                <span className="text-yellow-600">Pending</span>
              ) : (
                <span className="text-red-600">Inactive</span>
              )}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Role: <span className="font-semibold capitalize">{user?.role}</span>
            </p>
            {user?.membership_status !== 'active' && (
              <Link
                to="/gm-registration"
                className="text-secondary hover:underline text-sm font-semibold mt-4 inline-block"
              >
                Upgrade to Member →
              </Link>
            )}
          </div>

          {/* Email */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-600 text-sm mb-2">Email Address</h3>
            <p className="text-lg font-medium">{user?.email}</p>
            <p className="text-sm text-gray-500 mt-2">
              Department: <span className="font-semibold">{user?.department || 'N/A'}</span>
            </p>
          </div>

          {/* Phone */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-600 text-sm mb-2">Contact</h3>
            <p className="text-lg font-medium">{user?.phone || 'Not set'}</p>
            <p className="text-sm text-gray-500 mt-2">
              Year: <span className="font-semibold">{user?.year_semester || 'N/A'}</span>
            </p>
          </div>
        </div>

        {/* Event Registrations */}
        <div className="card p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">My Event Registrations</h2>
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-secondary"></div>
            </div>
          ) : registrations.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Event</th>
                    <th className="text-left py-3 px-4 font-semibold">Date</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((reg) => (
                    <tr key={reg.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{reg.event?.title || 'N/A'}</td>
                      <td className="py-3 px-4">
                        {new Date(reg.event?.event_date).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded text-sm font-medium ${
                            reg.attendance_status === 'present'
                              ? 'bg-green-100 text-green-800'
                              : reg.attendance_status === 'absent'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {reg.attendance_status || 'Pending'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => toast.info('View details coming soon')}
                          className="text-secondary hover:underline text-sm"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              You haven't registered for any events yet.{' '}
              <Link to="/events" className="text-secondary font-semibold hover:underline">
                Browse events
              </Link>
            </p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/events"
            className="card p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-4xl mb-4">📅</div>
            <h3 className="font-bold text-lg mb-2">Browse Events</h3>
            <p className="text-gray-600">Explore and register for upcoming events</p>
          </Link>

          <Link
            to="/gallery"
            className="card p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-4xl mb-4">📸</div>
            <h3 className="font-bold text-lg mb-2">Gallery</h3>
            <p className="text-gray-600">View past events and activities</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
