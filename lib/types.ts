// Type definitions for the portfolio

export interface Achievement {
  id: string;
  title: string;
  category: 'academic' | 'award' | 'certification' | 'honor';
  date: string;
  description: string;
  icon?: string;
  image?: string;
  link?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  technologies: string[];
  link?: string;
  github?: string;
  featured: boolean;
  date: string;
}

export interface Photo {
  id: string;
  src: string;
  alt: string;
  category: 'personal' | 'achievements' | 'events' | 'travel';
  title: string;
}

export interface Activity {
  id: string;
  title: string;
  organization: string;
  role: string;
  startDate: string;
  endDate?: string;
  description: string;
  image?: string;
  category: 'volunteer' | 'leadership' | 'club' | 'sport';
}

export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: 'technical' | 'language' | 'soft';
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
