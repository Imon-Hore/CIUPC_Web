import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { eventsAPI } from '../services/api'

const Events = () => {
  const [events, setEvents] = useState([])
  const [allEvents, setAllEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchEvents()
  }, [])

  useEffect(() => {
    filterEvents()
  }, [filter, allEvents])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const res = await eventsAPI.getAll()
      const data = res.data?.data || []
      setAllEvents(data)
      setEvents(data)
    } catch (error) {
      console.error('Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterEvents = () => {
    if (filter === 'all') {
      setEvents(allEvents)
    } else if (filter === 'upcoming') {
      const upcoming = allEvents.filter(event => {
        const eventDate = new Date(event.event_date)
        return eventDate > new Date()
      })
      setEvents(upcoming)
    } else if (filter === 'past') {
      const past = allEvents.filter(event => {
        const eventDate = new Date(event.event_date)
        return eventDate <= new Date()
      })
      setEvents(past)
    }
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-primary-dark to-secondary text-white py-16 sm:py-24">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Events</h1>
          <p className="text-lg text-gray-200">
            Join our exciting events and workshops
          </p>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16">
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded transition ${
                filter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-2 rounded transition ${
                filter === 'upcoming'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setFilter('past')}
              className={`px-4 py-2 rounded transition ${
                filter === 'past'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              Past
            </button>
          </div>

          {/* Events Grid */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-secondary"></div>
            </div>
          ) : events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className="card hover:shadow-xl transition transform hover:scale-105"
                >
                  <div className="h-48 bg-gradient-to-br from-primary to-secondary rounded-t mb-4"></div>
                  <h3 className="font-bold text-xl mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="space-y-2 text-sm text-gray-500">
                    <div>
                      📅 {new Date(event.event_date).toLocaleDateString()}
                    </div>
                    {event.location && <div>📍 {event.location}</div>}
                    <div>
                      👥 {event.registrations_count || 0} registered
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <span className="text-secondary font-semibold">View Details →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No events found</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Events
