'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { personalInfo, socialLinks } from '@/data/portfolio'
import { FadeIn, SlideUp } from '@/components/ui/motion'

export const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      </div>

      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Text content */}
        <motion.div className="flex-1 z-10" variants={itemVariants}>
          <motion.div
            className="inline-block mb-4 px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-primary-400 text-sm font-medium">Welcome to my portfolio</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-2xl md:text-3xl text-dark-300 mb-6">
            {personalInfo.title}
          </motion.p>

          <motion.p variants={itemVariants} className="text-dark-400 text-lg mb-8 leading-relaxed max-w-xl">
            {personalInfo.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 transform hover:scale-105">
              Explore My Work
            </button>
            <button className="px-8 py-3 border-2 border-primary-500 text-primary-400 rounded-lg font-semibold hover:bg-primary-500/10 transition-all duration-300">
              Get in Touch
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex gap-6 mt-10">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full border-2 border-primary-500/30 flex items-center justify-center text-primary-400 hover:border-primary-500 hover:bg-primary-500/10 transition-colors"
                aria-label={link.name}
              >
                <span className="text-xs font-bold">{link.name[0]}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Image/Profile section */}
        <motion.div
          className="flex-1 z-10"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <div className="relative w-80 h-80 lg:w-96 lg:h-96">
            {/* Animated border */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500 p-1"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <div className="w-full h-full rounded-2xl bg-dark-800 p-1" />
            </motion.div>

            {/* Profile image placeholder */}
            <div className="absolute inset-1 rounded-2xl bg-gradient-to-br from-primary-500/20 via-dark-800 to-dark-900 overflow-hidden border border-primary-500/30 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">👨‍💻</div>
                <p className="text-dark-400">Your photo here</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg
          className="w-6 h-6 text-primary-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  )
}
