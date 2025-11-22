'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { photos } from '@/data/portfolio'

type PhotoCategory = 'all' | 'personal' | 'achievements' | 'events' | 'travel'

export const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState<PhotoCategory>('all')

  const categories: { label: string; value: PhotoCategory }[] = [
    { label: 'All', value: 'all' },
    { label: 'Personal', value: 'personal' },
    { label: 'Achievements', value: 'achievements' },
    { label: 'Events', value: 'events' },
    { label: 'Travel', value: 'travel' },
  ]

  const filteredPhotos = photos.filter(
    (photo) => activeFilter === 'all' || photo.category === activeFilter
  )

  return (
    <section id="gallery" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              Photo Gallery
            </span>
          </h2>
          <p className="text-dark-400 text-lg">Moments that matter and experiences that shape me</p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.value}
              onClick={() => setActiveFilter(category.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeFilter === category.value
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/50'
                  : 'bg-dark-800 text-dark-300 border border-dark-700 hover:border-primary-500/50'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
          }}
        >
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="group relative h-64 rounded-lg overflow-hidden bg-gradient-to-br from-primary-500/10 to-primary-600/10 border border-primary-500/20 hover:border-primary-500/50 transition-all cursor-pointer"
            >
              {/* Placeholder for image */}
              <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-dark-800 to-dark-700">
                {photo.category === 'personal' && '📸'}
                {photo.category === 'achievements' && '🏆'}
                {photo.category === 'events' && '🎉'}
                {photo.category === 'travel' && '✈️'}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-semibold mb-1">{photo.title}</h3>
                <p className="text-primary-400 text-sm capitalize">{photo.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
