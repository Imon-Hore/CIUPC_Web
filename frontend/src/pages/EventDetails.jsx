import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { eventsAPI } from '../services/api'
import { useAuth } from '../hooks'
import toast from 'react-hot-toast'

const EventDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)

  useEffect(() => {
    fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    try {
      setLoading(true)
      const res = await eventsAPI.getById(id)
      setEvent(res.data?.data || res.data)
      
      // Check if user is registered
      if (isAuthenticated) {
        const regsRes = await eventsAPI.getMyRegistrations()
        const registrations = regsRes.data?.data || []
        setIsRegistered(registrations.some(reg => reg.event_id === parseInt(id)))
      }
    } catch (error) {
      console.error('Failed to fetch event:', error)
      toast.error('Failed to load event details')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to register for this event')
      navigate('/login')
      return
    }

    try {
      setRegistering(true)
      await eventsAPI.register(id)
      toast.success('Successfully registered for the event!')
      setIsRegistered(true)
      fetchEvent()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to register')
    } finally {
      setRegistering(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-secondary"></div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="container-custom py-16 text-center">
        <p className="text-gray-500">Event not found</p>
        <Link to="/events" className="btn-primary mt-4">
          Back to Events
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary via-primary-dark to-secondary text-white py-16">
        <div className="container-custom">
          <Link to="/events" className="hover:text-secondary transition mb-4 inline-block">
            ← Back to Events
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold">{event.title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container-custom max-w-3xl">
          {/* Image */}
          <div className="h-96 bg-gradient-to-br from-primary to-secondary rounded-lg mb-8"></div>

          {/* Details */}
          <div className="card mb-8 p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div>
                <p className="text-gray-600 text-sm">Date</p>
                <p className="font-semibold">
                  {new Date(event.event_date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Time</p>
                <p className="font-semibold">{event.time || 'TBA'}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Capacity</p>
                <p className="font-semibold">{event.capacity || 'Unlimited'}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Registered</p>
                <p className="font-semibold">{event.registrations_count || 0}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed">{event.description}</p>
            </div>

            {/* Registration Button */}
            <div className="border-t pt-6">
              <button
                onClick={handleRegister}
                disabled={registering}
                className="btn-primary w-full py-3 font-semibold"
              >
                {registering ? 'Registering...' : 'Register Now'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EventDetails
