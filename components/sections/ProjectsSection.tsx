'use client'

import { motion } from 'framer-motion'
import { projects } from '@/data/portfolio'
import { SlideUp, HoverScale } from '@/components/ui/motion'

export const ProjectsSection = () => {
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <SlideUp>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-dark-400 text-lg">Turning ideas into innovative solutions</p>
          </div>
        </SlideUp>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group rounded-xl overflow-hidden bg-dark-800 border border-primary-500/20 hover:border-primary-500/50 transition-all"
            >
              {/* Project image */}
              <div className="h-48 bg-gradient-to-br from-primary-500/20 to-primary-600/20 relative overflow-hidden flex items-center justify-center">
                <div className="text-6xl">📱</div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Project info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-dark-400 text-sm mb-4">{project.shortDescription}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-500/10 border border-primary-500/30 rounded-full text-xs text-primary-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 text-xs text-dark-400">+{project.technologies.length - 3}</span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex-1 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-semibold transition-colors text-center"
                    >
                      View Live
                    </motion.a>
                  )}
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex-1 py-2 border border-primary-500/50 text-primary-400 rounded-lg text-sm font-semibold hover:bg-primary-500/10 transition-colors text-center"
                    >
                      GitHub
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all projects button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-primary-500 text-primary-400 rounded-lg font-semibold hover:bg-primary-500/10 transition-all"
          >
            View All Projects →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
