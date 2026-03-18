import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">About CIUPC</h3>
            <p className="text-sm text-gray-300">
              CIU Programming Club - Nurturing talent, building community, and advancing competitive programming.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-secondary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-secondary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-secondary transition">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-secondary transition">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Problem Archive
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-secondary transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tutorials
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:info@ciupc.com"
                  className="hover:text-secondary transition"
                >
                  info@ciupc.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801234567890"
                  className="hover:text-secondary transition"
                >
                  +880 1234 567 890
                </a>
              </li>
              <li className="pt-2">
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="hover:text-secondary transition"
                    title="Facebook"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5c-.563-.074-2.308-.25-4.115-.25-4.08 0-6.882 2.48-6.882 7.04v1.91z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="hover:text-secondary transition"
                    title="Twitter"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7s1.333-1.5 4.333 1.5 1.333 4.5 0 6.5" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="hover:text-secondary transition"
                    title="LinkedIn"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} CIU Programming Club. All rights reserved.</p>
          <p className="mt-2">
            Built with <span className="text-secondary">❤</span> for the programming community
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
