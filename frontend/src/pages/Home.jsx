import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { eventsAPI, clubAPI } from '../services/api'
import toast from 'react-hot-toast'

const Home = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    upcomingEvents: 0,
    totalEvents: 0,
    activeProjects: 0
  })
  const [recentEvents, setRecentEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Fetch club stats from health endpoint
        const healthRes = await clubAPI.getHealth()
        if (healthRes.data?.stats) {
          setStats({
            totalMembers: healthRes.data.stats.members || 0,
            upcomingEvents: healthRes.data.stats.upcomingEvents || 0,
            totalEvents: healthRes.data.stats.totalEvents || 0,
            activeProjects: healthRes.data.stats.projects || 0
          })
        }

        // Fetch recent events
        const eventsRes = await eventsAPI.getAll()
        const events = (eventsRes.data?.data || []).slice(0, 3)
        setRecentEvents(events)
      } catch (error) {
        console.error('Failed to fetch home data:', error)
        // Silently fail - use default values
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-primary-dark to-secondary text-white py-20 sm:py-32">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Welcome to CIUPC
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8">
              CIU Programming Club - Building excellence in competitive programming and fostering innovation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/events" className="btn-primary">
                Explore Events
              </Link>
              <Link to="/register" className="btn-secondary">
                Join Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="text-4xl font-bold text-secondary mb-2">
                {stats.totalMembers}+
              </div>
              <p className="text-gray-600">Active Members</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-secondary mb-2">
                {stats.totalEvents}+
              </div>
              <p className="text-gray-600">Events Organized</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-secondary mb-2">
                {stats.upcomingEvents}
              </div>
              <p className="text-gray-600">Upcoming Events</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-secondary mb-2">
                {stats.activeProjects}+
              </div>
              <p className="text-gray-600">Active Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Events Section */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-12">Latest Events</h2>
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-secondary"></div>
            </div>
          ) : recentEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {recentEvents.map((event) => (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className="card hover:shadow-lg transition transform hover:scale-105"
                >
                  <div className="h-40 bg-gradient-to-r from-primary to-secondary rounded mb-4"></div>
                  <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="text-sm text-gray-500">
                    {new Date(event.event_date).toLocaleDateString()}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No events at the moment</p>
          )}
          <div className="text-center">
            <Link to="/events" className="btn-primary">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary text-primary py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join CIUPC and become part of a thriving programming community
          </p>
          <Link to="/register" className="btn-primary bg-primary text-white hover:bg-primary-dark">
            Register as Member
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
