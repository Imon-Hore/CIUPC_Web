const About = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-primary-dark to-secondary text-white py-16 sm:py-24">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About CIUPC</h1>
          <p className="text-lg text-gray-200">
            Learn more about our programming club and mission
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container-custom max-w-3xl">
          <div className="prose prose-lg">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-gray-700 mb-8">
              CIU Programming Club is dedicated to nurturing talent in competitive programming,
              fostering innovation, and building a strong community of developers.
            </p>

            <h2 className="text-3xl font-bold mb-6">What We Do</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
              <li>Host regular coding contests and challenges</li>
              <li>Conduct workshops on programming topics</li>
              <li>Facilitate mentorship and peer learning</li>
              <li>Organize collaborative projects</li>
              <li>Build a supportive community for learners</li>
            </ul>

            <h2 className="text-3xl font-bold mb-6">Our History</h2>
            <p className="text-gray-700 mb-8">
              Founded with a vision to create a platform for programming enthusiasts, our club
              has grown to become one of the most active programming communities, with members
              participating in national and international competitions.
            </p>

            <h2 className="text-3xl font-bold mb-6">Leadership</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="card text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold">President</h3>
                <p className="text-sm text-gray-600">Club Leader</p>
              </div>
              <div className="card text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-secondary to-accent rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold">Vice President</h3>
                <p className="text-sm text-gray-600">Event Coordinator</p>
              </div>
              <div className="card text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-accent to-orange-400 rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold">Treasurer</h3>
                <p className="text-sm text-gray-600">Finance Manager</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
