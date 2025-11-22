'use client'

import { motion } from 'framer-motion'
import { skills } from '@/data/portfolio'

export const SkillsSection = () => {
  const skillCategories = {
    technical: skills.filter((s) => s.category === 'technical'),
    language: skills.filter((s) => s.category === 'language'),
    soft: skills.filter((s) => s.category === 'soft'),
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'expert':
        return 'from-primary-600 to-primary-500'
      case 'advanced':
        return 'from-primary-500 to-primary-400'
      case 'intermediate':
        return 'from-primary-400 to-primary-300'
      default:
        return 'from-primary-300 to-primary-200'
    }
  }

  const getLevelPercentage = (level: string) => {
    switch (level) {
      case 'expert':
        return 95
      case 'advanced':
        return 85
      case 'intermediate':
        return 70
      default:
        return 50
    }
  }

  return (
    <section className="py-24 px-4">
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
              Skills & Expertise
            </span>
          </h2>
          <p className="text-dark-400 text-lg">Technical, languages, and soft skills</p>
        </motion.div>

        {/* Skills by category */}
        <div className="space-y-12">
          {Object.entries(skillCategories).map(([category, categorySkills]) => {
            if (categorySkills.length === 0) return null

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-white mb-8 capitalize">{category} Skills</h3>

                <div className="grid md:grid-cols-2 gap-8">
                  {categorySkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <div className="mb-2 flex justify-between">
                        <span className="text-white font-semibold">{skill.name}</span>
                        <span className="text-primary-400 text-sm capitalize">{skill.level}</span>
                      </div>

                      {/* Skill bar */}
                      <div className="relative h-3 bg-dark-800 rounded-full overflow-hidden border border-dark-700">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${getLevelPercentage(skill.level)}%` }}
                          transition={{ delay: index * 0.05 + 0.2, duration: 0.6 }}
                          viewport={{ once: true }}
                          className={`h-full bg-gradient-to-r ${getLevelColor(skill.level)} rounded-full`}
                        />
                      </div>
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
