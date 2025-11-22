'use client'

import { motion } from 'framer-motion'
import { activities } from '@/data/portfolio'

export const ActivitiesSection = () => {
  const activitiesByCategory = {
    leadership: activities.filter((a) => a.category === 'leadership'),
    volunteer: activities.filter((a) => a.category === 'volunteer'),
    club: activities.filter((a) => a.category === 'club'),
    sport: activities.filter((a) => a.category === 'sport'),
  }

  const categoryIcons = {
    leadership: '👨‍💼',
    volunteer: '🤝',
    club: '🎓',
    sport: '⚽',
  }

  return (
    <section id="activities" className="py-24 px-4">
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
              Extracurricular Activities
            </span>
          </h2>
          <p className="text-dark-400 text-lg">Leadership, passion, and community involvement</p>
        </motion.div>

        {/* Activities by category */}
        <div className="space-y-16">
          {Object.entries(activitiesByCategory).map(([category, categoryActivities]) => {
            if (categoryActivities.length === 0) return null

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl">{categoryIcons[category as keyof typeof categoryIcons]}</span>
                  <h3 className="text-2xl font-bold text-white capitalize">{category}</h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-primary-500/20 to-transparent" />
                </div>

                <div className="space-y-4">
                  {categoryActivities.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 10 }}
                      className="group p-6 rounded-lg bg-gradient-to-r from-dark-800/50 to-dark-900/50 border border-primary-500/20 hover:border-primary-500/50 transition-all cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors">
                            {activity.title}
                          </h4>
                          <p className="text-primary-400 font-medium">{activity.organization}</p>
                          <p className="text-sm text-dark-400 mt-1">{activity.role}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-dark-500">{activity.startDate}</p>
                          {activity.endDate && <p className="text-xs text-dark-500">{activity.endDate}</p>}
                        </div>
                      </div>
                      <p className="text-dark-300 text-sm leading-relaxed">{activity.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
