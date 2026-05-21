import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlay, FaTimes } from 'react-icons/fa'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

const VideoTestimonialCards = () => {
  const [selectedVideo, setSelectedVideo] = useState(null)

  const videoTestimonials = [
    {
      id: 1,
      name: 'Vikram Singh',
      result: 'Lost 18kg in 90 days',
      thumbnail: 'vikram'
    },
    {
      id: 2,
      name: 'Anita Desai',
      result: 'Transformed in 4 months',
      thumbnail: 'anita'
    },
    {
      id: 3,
      name: 'Rahul Mehta',
      result: '110kg to 85kg journey',
      thumbnail: 'rahul'
    },
    {
      id: 4,
      name: 'Priya Sharma',
      result: 'Body recomposition expert',
      thumbnail: 'priya'
    },
    {
      id: 5,
      name: 'Amit Kumar',
      result: '6-pack transformation',
      thumbnail: 'amit'
    }
  ]

  const openVideoModal = (testimonial) => {
    setSelectedVideo(testimonial)
  }

  const closeVideoModal = () => {
    setSelectedVideo(null)
  }

  return (
    <>
      <Swiper
        slidesPerView={1.2}
        spaceBetween={16}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        className="py-8"
      >
        {videoTestimonials.map((testimonial, index) => (
          <SwiperSlide key={testimonial.id}>
            <motion.div
              className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              onClick={() => openVideoModal(testimonial)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-gray-700">
                {/* Play Button */}
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                    <FaPlay className="text-white ml-1" />
                  </div>
                </motion.div>

                {/* Pulse Ring Animation */}
                <motion.div 
                  className="absolute inset-0 rounded-full border-2 border-red-500 opacity-0"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0, 0.5, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="font-heading font-bold text-white mb-1">
                  {testimonial.name}
                </div>
                <div className="text-red-500 text-xs uppercase tracking-wider">
                  {testimonial.result}
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideoModal}
          >
            <motion.div
              className="relative max-w-4xl w-full aspect-video bg-gray-900 rounded-lg overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white z-10"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(239, 68, 68, 0.8)' }}
                onClick={closeVideoModal}
              >
                <FaTimes />
              </motion.button>

              {/* YouTube Embed (using fake URL as requested) */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaPlay className="text-white text-2xl ml-1" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2">
                    {selectedVideo.name}'s Transformation
                  </h3>
                  <p className="text-gray-400">
                    Video testimonial - {selectedVideo.result}
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    (YouTube embed would go here)
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export { VideoTestimonialCards }