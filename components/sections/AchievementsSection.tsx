'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { achievements } from '@/data/portfolio'
import { SlideUp } from '@/components/ui/motion'

type CategoryFilter = 'all' | 'academic' | 'award' | 'certification' | 'honor'

export const AchievementsSection = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all')

  const categories: { label: string; value: CategoryFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Academic', value: 'academic' },
    { label: 'Awards', value: 'award' },
    { label: 'Certifications', value: 'certification' },
    { label: 'Honors', value: 'honor' },
  ]

  const filteredAchievements = achievements.filter(
    (achievement) => activeFilter === 'all' || achievement.category === activeFilter
  )

  return (
    <section id="achievements" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <SlideUp>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                Achievements & Awards
              </span>
            </h2>
            <p className="text-dark-400 text-lg">Recognition and milestones on my journey</p>
          </div>
        </SlideUp>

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

        {/* Achievements grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
        >
          <AnimatePresence mode="wait">
            {filteredAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, translateY: -5 }}
                className="group p-6 rounded-lg bg-gradient-to-br from-dark-800/50 to-dark-900/50 border border-primary-500/20 hover:border-primary-500/50 transition-all cursor-pointer"
              >
                <div className="flex gap-4">
                  <div className="text-4xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="text-xs text-primary-400 font-semibold uppercase tracking-wider mb-1">
                      {achievement.category}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-dark-300 mb-3">{achievement.description}</p>
                    <p className="text-xs text-dark-500">{achievement.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
