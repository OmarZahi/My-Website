import { Achievement, Project, Photo, Activity, Skill, SocialLink } from '@/lib/types'

// Your personal information
export const personalInfo = {
  name: 'Omar Zahi',
  title: 'Student | Creator | Innovator',
  email: 'your.email@example.com',
  phone: '+1 (XXX) XXX-XXXX',
  location: 'Your City, State',
  bio: 'Passionate about technology, innovation, and making a positive impact in the world. I believe in continuous learning and challenging myself to grow every day.',
  profileImage: '/images/profile.jpg', // Update this path
}

// Social media links
export const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile', icon: 'linkedin' },
  { name: 'GitHub', url: 'https://github.com/yourprofile', icon: 'github' },
  { name: 'Instagram', url: 'https://instagram.com/yourprofile', icon: 'instagram' },
  { name: 'Twitter', url: 'https://twitter.com/yourprofile', icon: 'twitter' },
  { name: 'Email', url: 'mailto:your.email@example.com', icon: 'email' },
]

// Academic and personal achievements
export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'National Science Olympiad Gold Medal',
    category: 'award',
    date: '2024',
    description: 'Achieved first place in the National Science Olympiad competition in the Physics category.',
    icon: '🏆',
  },
  {
    id: '2',
    title: 'Advanced Placement Scholar',
    category: 'academic',
    date: '2024',
    description: 'Scored 5 on 4 AP exams including AP Calculus, Physics, and Computer Science.',
    icon: '📚',
  },
  {
    id: '3',
    title: 'President, Computer Science Club',
    category: 'honor',
    date: '2023-2024',
    description: 'Led the school\'s Computer Science Club, organizing hackathons and coding competitions.',
    icon: '👨‍💼',
  },
  {
    id: '4',
    title: 'Full Stack Web Development Certification',
    category: 'certification',
    date: '2023',
    description: 'Completed comprehensive certification in modern web development with React and Node.js.',
    icon: '💻',
  },
  {
    id: '5',
    title: 'Valedictorian',
    category: 'honor',
    date: '2024',
    description: 'Graduated as valedictorian with a 4.0 GPA.',
    icon: '🎓',
  },
  {
    id: '6',
    title: 'Google Code In Finalist',
    category: 'award',
    date: '2023',
    description: 'Selected as a finalist among hundreds of international contestants for the Google Code In competition.',
    icon: '🥈',
  },
]

// Featured projects
export const projects: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Study Assistant',
    shortDescription: 'Smart learning companion with personalized study plans',
    description: 'A full-stack web application that uses machine learning to generate personalized study plans based on user learning patterns and weak areas. Features real-time progress tracking, adaptive quizzes, and collaborative learning.',
    image: '/images/projects/study-ai.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js', 'Socket.io'],
    link: 'https://example.com/study-ai',
    github: 'https://github.com/yourprofile/study-ai',
    featured: true,
    date: '2024',
  },
  {
    id: '2',
    title: 'Community Service Platform',
    shortDescription: 'Connect volunteers with local opportunities',
    description: 'Platform connecting thousands of volunteers with meaningful local service opportunities. Includes volunteer matching algorithm, impact tracking, and community leaderboards.',
    image: '/images/projects/volunteer.jpg',
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'Firebase'],
    link: 'https://example.com/volunteer',
    github: 'https://github.com/yourprofile/volunteer-platform',
    featured: true,
    date: '2024',
  },
  {
    id: '3',
    title: 'Real-time Collaboration Tool',
    shortDescription: 'Modern alternative to traditional project management',
    description: 'Collaborative workspace for teams with real-time document editing, video conferencing, and task management. Built with modern web technologies and optimized for performance.',
    image: '/images/projects/collab.jpg',
    technologies: ['React', 'WebSockets', 'Node.js', 'Redis'],
    github: 'https://github.com/yourprofile/collab-tool',
    featured: true,
    date: '2023',
  },
  {
    id: '4',
    title: 'Mobile App - Fitness Tracker',
    shortDescription: 'Track workouts and health metrics',
    description: 'Cross-platform mobile application for tracking fitness activities, health metrics, and social challenges.',
    image: '/images/projects/fitness.jpg',
    technologies: ['React Native', 'Firebase', 'Redux'],
    github: 'https://github.com/yourprofile/fitness-tracker',
    featured: false,
    date: '2023',
  },
]

// Photo gallery
export const photos: Photo[] = [
  {
    id: '1',
    src: '/images/gallery/photo1.jpg',
    alt: 'National Science Competition',
    category: 'achievements',
    title: 'Science Olympiad Finals',
  },
  {
    id: '2',
    src: '/images/gallery/photo2.jpg',
    alt: 'Team hackathon project',
    category: 'events',
    title: 'Hackathon Victory',
  },
  {
    id: '3',
    src: '/images/gallery/photo3.jpg',
    alt: 'Travel photography',
    category: 'travel',
    title: 'Exploring New Horizons',
  },
  {
    id: '4',
    src: '/images/gallery/photo4.jpg',
    alt: 'Community service',
    category: 'personal',
    title: 'Volunteering in Community',
  },
  {
    id: '5',
    src: '/images/gallery/photo5.jpg',
    alt: 'Leadership event',
    category: 'events',
    title: 'Leadership Conference',
  },
  {
    id: '6',
    src: '/images/gallery/photo6.jpg',
    alt: 'Personal milestone',
    category: 'achievements',
    title: 'Award Ceremony',
  },
]

// Extracurricular activities
export const activities: Activity[] = [
  {
    id: '1',
    title: 'President & Founder',
    organization: 'Tech Innovation Club',
    role: 'President',
    startDate: 'Sep 2022',
    endDate: 'Present',
    description: 'Founded and led a club dedicated to exploring emerging technologies. Organized monthly workshops, hackathons, and guest speaker sessions attended by 200+ members.',
    category: 'leadership',
  },
  {
    id: '2',
    title: 'Volunteer Coordinator',
    organization: 'Local Food Bank',
    role: 'Volunteer Coordinator',
    startDate: 'Jan 2023',
    description: 'Coordinated weekly volunteering efforts, managing 50+ volunteers and organizing food distribution to 1000+ families in need.',
    category: 'volunteer',
  },
  {
    id: '3',
    title: 'Team Captain',
    organization: 'Debate Team',
    role: 'Captain',
    startDate: 'Sep 2021',
    endDate: 'May 2024',
    description: 'Led debate team to state championships. Mentored junior members and represented school in regional and national competitions.',
    category: 'club',
  },
  {
    id: '4',
    title: 'Varsity Player',
    organization: 'School Basketball',
    role: 'Forward',
    startDate: 'Sep 2021',
    endDate: 'May 2024',
    description: 'Played varsity basketball for 3 years, leading team to district finals. Developed leadership and teamwork skills.',
    category: 'sport',
  },
  {
    id: '5',
    title: 'Research Assistant',
    organization: 'University Research Lab',
    role: 'Research Assistant',
    startDate: 'Jun 2023',
    description: 'Assisted professors in AI and machine learning research. Co-authored paper on neural networks published in peer-reviewed journal.',
    category: 'volunteer',
  },
]

// Skills
export const skills: Skill[] = [
  // Technical
  { name: 'JavaScript/TypeScript', level: 'expert', category: 'technical' },
  { name: 'React', level: 'expert', category: 'technical' },
  { name: 'Next.js', level: 'advanced', category: 'technical' },
  { name: 'Node.js', level: 'advanced', category: 'technical' },
  { name: 'Python', level: 'advanced', category: 'technical' },
  { name: 'SQL & NoSQL', level: 'advanced', category: 'technical' },
  { name: 'Tailwind CSS', level: 'expert', category: 'technical' },
  { name: 'Git & GitHub', level: 'advanced', category: 'technical' },

  // Languages
  { name: 'English', level: 'expert', category: 'language' },
  { name: 'Spanish', level: 'advanced', category: 'language' },
  { name: 'Arabic', level: 'advanced', category: 'language' },

  // Soft Skills
  { name: 'Leadership', level: 'advanced', category: 'soft' },
  { name: 'Communication', level: 'expert', category: 'soft' },
  { name: 'Problem Solving', level: 'expert', category: 'soft' },
  { name: 'Teamwork', level: 'advanced', category: 'soft' },
]
