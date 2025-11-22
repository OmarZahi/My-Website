'use client'

import { motion } from 'framer-motion'
import { SlideUp } from '@/components/ui/motion'
import { personalInfo } from '@/data/portfolio'

export const AboutSection = () => {
  const stats = [
    { label: 'Years Learning', value: '10+' },
    { label: 'Projects Built', value: '50+' },
    { label: 'Achievements', value: '20+' },
    { label: 'Impact Made', value: '1000+' },
  ]

  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <SlideUp>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <p className="text-dark-400 text-lg">A journey of growth, learning, and making an impact</p>
          </div>
        </SlideUp>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Story */}
          <SlideUp delay={0.1}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">My Story</h3>
              <p className="text-dark-300 leading-relaxed">
                From a young age, I've been fascinated by technology and its potential to solve real-world problems.
                My journey started with curiosity and has evolved into a passion for innovation and excellence.
              </p>
              <p className="text-dark-300 leading-relaxed">
                Whether it's coding, leading projects, or volunteering, I believe in pushing boundaries and making
                meaningful contributions to my community and the world.
              </p>
              <p className="text-dark-300 leading-relaxed">
                I'm committed to continuous learning, personal growth, and turning ambitious ideas into reality.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-semibold transition-colors"
              >
                Download CV
              </motion.button>
            </div>
          </SlideUp>

          {/* Values */}
          <SlideUp delay={0.2}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">My Values</h3>
              <div className="space-y-4">
                {[
                  { title: 'Excellence', desc: 'Pursuing excellence in everything I do' },
                  { title: 'Innovation', desc: 'Always seeking new ways to solve problems' },
                  { title: 'Impact', desc: 'Making a positive difference in the world' },
                  { title: 'Growth', desc: 'Continuously learning and improving' },
                ].map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-lg bg-primary-500/10 border border-primary-500/30 hover:border-primary-500/60 transition-colors"
                  >
                    <h4 className="font-semibold text-primary-400 mb-2">{value.title}</h4>
                    <p className="text-dark-400 text-sm">{value.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </SlideUp>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-xl bg-gradient-to-r from-primary-500/10 via-primary-600/5 to-primary-500/10 border border-primary-500/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                {stat.value}
              </div>
              <p className="text-dark-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
