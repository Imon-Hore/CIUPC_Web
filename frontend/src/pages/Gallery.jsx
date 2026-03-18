import { useEffect, useState } from 'react'
import { galleryAPI } from '../services/api'

const Gallery = () => {
  const [gallery, setGallery] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    fetchGallery()
  }, [])

  const fetchGallery = async () => {
    try {
      setLoading(true)
      const res = await galleryAPI.getAll()
      setGallery(res.data?.data || [])
    } catch (error) {
      console.error('Failed to fetch gallery:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-primary-dark to-secondary text-white py-16 sm:py-24">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-lg text-gray-200">
            Explore memories from our past events and activities
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container-custom">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-secondary"></div>
            </div>
          ) : gallery.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedImage(item)}
                    className="relative overflow-hidden rounded-lg cursor-pointer group h-64"
                  >
                    <div className="w-full h-full bg-gradient-to-br from-primary to-secondary"></div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition duration-300 flex items-center justify-center">
                      <h3 className="text-white font-semibold text-center px-4 group-hover:opacity-100 opacity-0 transition">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* Image Modal */}
              {selectedImage && (
                <div
                  className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
                  onClick={() => setSelectedImage(null)}
                >
                  <div
                    className="bg-white rounded-lg max-w-2xl w-full p-6"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="h-96 bg-gradient-to-br from-primary to-secondary rounded mb-4"></div>
                    <h2 className="text-2xl font-bold mb-2">{selectedImage.title}</h2>
                    <p className="text-gray-600">{selectedImage.description}</p>
                    {selectedImage.category && (
                      <div className="mt-4">
                        <span className="inline-block bg-secondary text-white px-3 py-1 rounded-full text-sm">
                          {selectedImage.category}
                        </span>
                      </div>
                    )}
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="mt-6 w-full btn-primary"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No gallery items yet</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Gallery
