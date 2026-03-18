import { useEffect, useState } from 'react'
import { useAuth } from '../hooks'
import { adminAPI, registrationsAPI } from '../services/api'
import toast from 'react-hot-toast'

const AdminDashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalMembers: 0,
    pendingApprovals: 0,
    totalEvents: 0,
    totalPayments: 0
  })
  const [activeTab, setActiveTab] = useState('overview')
  const [gmRegistrations, setGmRegistrations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminData()
  }, [activeTab])

  const fetchAdminData = async () => {
    try {
      setLoading(true)

      // Fetch dashboard stats
      const dashRes = await adminAPI.getDashboardStats()
      if (dashRes.data?.data) {
        setStats({
          totalMembers: dashRes.data.data.members || 0,
          pendingApprovals: dashRes.data.data.pendingApprovals || 0,
          totalEvents: dashRes.data.data.events || 0,
          totalPayments: dashRes.data.data.payments || 0
        })
      }

      // Fetch pending GM registrations
      if (activeTab === 'approvals') {
        const gmRes = await registrationsAPI.getGMRegistrations()
        setGmRegistrations(gmRes.data?.data || [])
      }
    } catch (error) {
      console.error('Failed to fetch admin data:', error)
      toast.error('Failed to load admin data')
    } finally {
      setLoading(false)
    }
  }

  const handleApproval = async (id, approved) => {
    try {
      await registrationsAPI.verifyGMPayment(id, { verified: approved })
      toast.success(approved ? 'Approved successfully' : 'Rejected successfully')
      fetchAdminData()
    } catch (error) {
      toast.error('Failed to update registration')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage club operations, members, and events</p>
        </div>

        {/* Stats Cards */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Members</h3>
              <p className="text-4xl font-bold text-primary">{stats.totalMembers}</p>
            </div>
            <div className="card p-6 bg-gradient-to-br from-yellow-50 to-yellow-100">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Pending Approvals</h3>
              <p className="text-4xl font-bold text-yellow-600">{stats.pendingApprovals}</p>
            </div>
            <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Events</h3>
              <p className="text-4xl font-bold text-green-600">{stats.totalEvents}</p>
            </div>
            <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100">
              <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Payments</h3>
              <p className="text-4xl font-bold text-purple-600">৳{stats.totalPayments}</p>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b">
          {['overview', 'members', 'events', 'approvals', 'payments'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-semibold border-b-2 transition ${
                activeTab === tab
                  ? 'text-primary border-primary'
                  : 'text-gray-600 border-transparent hover:text-primary'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="card p-6">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-secondary"></div>
            </div>
          ) : activeTab === 'overview' ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">Quick Stats</h2>
                <p className="text-gray-600">
                  Club is running smoothly with {stats.totalMembers} active members and {stats.totalEvents} events.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded">
                  <h3 className="font-bold mb-2">Latest Activity</h3>
                  <p className="text-gray-600 text-sm">
                    Review member activities, event registrations, and payments
                  </p>
                </div>
                <div className="bg-green-50 p-6 rounded">
                  <h3 className="font-bold mb-2">System Health</h3>
                  <p className="text-green-700 font-semibold">✓ All systems operational</p>
                </div>
              </div>
            </div>
          ) : activeTab === 'members' ? (
            <div>
              <h2 className="text-2xl font-bold mb-4">Members Management</h2>
              <p className="text-gray-600">Member management features coming soon...</p>
            </div>
          ) : activeTab === 'events' ? (
            <div>
              <h2 className="text-2xl font-bold mb-4">Events Management</h2>
              <p className="text-gray-600">Event management features coming soon...</p>
            </div>
          ) : activeTab === 'approvals' ? (
            <div>
              <h2 className="text-2xl font-bold mb-4">GM Registration Approvals</h2>
              {gmRegistrations.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Member</th>
                        <th className="text-left py-3 px-4">Email</th>
                        <th className="text-left py-3 px-4">Payment Method</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gmRegistrations.map((reg) => (
                        <tr key={reg.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{reg.user?.name}</td>
                          <td className="py-3 px-4">{reg.user?.email}</td>
                          <td className="py-3 px-4">{reg.payment_method}</td>
                          <td className="py-3 px-4">
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">
                              Pending
                            </span>
                          </td>
                          <td className="py-3 px-4 space-x-2">
                            <button
                              onClick={() => handleApproval(reg.id, true)}
                              className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleApproval(reg.id, false)}
                              className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No pending approvals</p>
              )}
            </div>
          ) : activeTab === 'payments' ? (
            <div>
              <h2 className="text-2xl font-bold mb-4">Payments Management</h2>
              <p className="text-gray-600">Payment management features coming soon...</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
