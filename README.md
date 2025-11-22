# Personal Portfolio Website

A modern, fully-featured personal portfolio website built with cutting-edge technologies to showcase achievements, projects, and journey for US college admissions.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Smooth Animations**: Framer Motion for fluid, eye-catching interactions
- **Responsive Design**: Fully mobile-optimized and responsive
- **Dark Theme**: Beautiful gradient-based dark theme optimized for visual appeal
- **Sections Included**:
  - Hero section with animated background
  - About/Personal story section
  - Achievements and awards showcase with filtering
  - Featured projects showcase
  - Photo gallery with categories
  - Extracurricular activities timeline
  - Contact form and social links
  - Professional navigation and footer

## 📁 Project Structure

```
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── common/              # Shared components (Navbar, Footer)
│   ├── sections/            # Page sections
│   └── ui/                  # UI utilities and animations
├── data/                    # Portfolio content and data
│   └── portfolio.ts         # All portfolio information
├── lib/                     # Utilities and types
│   ├── types.ts            # TypeScript type definitions
│   └── utils.ts            # Helper functions
├── styles/                  # Global styles
└── public/                  # Static assets
    ├── images/             # Photos and images
    └── icons/              # Icon files
```

## 🎨 Design Highlights

- **Color Scheme**: Professional dark theme with vibrant primary colors
- **Animations**: Smooth transitions, fade-ins, scale effects, and scroll animations
- **Typography**: Clear hierarchy and readable font sizes
- **Spacing**: Consistent padding and margins throughout
- **Interactive Elements**: Hover effects, button animations, and smooth scrolling

## 🛠️ Tech Stack

### Core
- **Next.js 14** - Modern React framework with app router
- **React 18** - Latest React features
- **TypeScript** - Type-safe development

### Styling & Animation
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Advanced animation library
- **tailwindcss-animate** - Pre-built animations

### Forms & Validation
- **React Hook Form** - Efficient form handling
- **Zod** - Schema validation

### Other
- **Axios** - HTTP client
- **clsx** - Class name utility

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "My Website"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization Guide

### Update Personal Information
Edit `data/portfolio.ts`:
- `personalInfo` - Your name, email, location, etc.
- `socialLinks` - Your social media links
- `achievements` - Your awards and certifications
- `projects` - Your featured projects
- `activities` - Your extracurricular activities
- `skills` - Your technical and soft skills

### Add Images
Place images in `public/images/`:
- Profile picture: `public/images/profile.jpg`
- Project images: `public/images/projects/`
- Gallery photos: `public/images/gallery/`

### Modify Colors
Edit `tailwind.config.ts` to change the color scheme. Primary colors are customizable in the `colors` section.

### Add Sections
New sections can be created in `components/sections/` and imported into `app/page.tsx`.

## 📦 Build & Deploy

### Build for production:
```bash
npm run build
```

### Start production server:
```bash
npm start
```

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy

Alternatively, deploy anywhere that supports Node.js apps.

## 🎯 Best Practices Implemented

- ✅ Server-side rendering for optimal performance
- ✅ Image optimization with Next.js Image component
- ✅ TypeScript for type safety
- ✅ Responsive design mobile-first approach
- ✅ SEO optimization with metadata
- ✅ Smooth animations that enhance UX
- ✅ Accessible components
- ✅ Clean, organized code structure

## 🔧 Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript

## 💡 Tips for Maximum Impact

1. **High-Quality Photos**: Use professional, well-lit photos
2. **Clear Descriptions**: Write compelling project descriptions
3. **Regular Updates**: Keep achievements and projects current
4. **SEO Optimization**: Add meta descriptions and keywords
5. **Mobile Testing**: Test thoroughly on mobile devices
6. **Performance**: Optimize image sizes for faster loading
7. **Social Links**: Ensure all social links are correct
8. **Professional Tone**: Maintain a professional yet personable voice

## 🚀 Future Enhancements

- [ ] Blog section with markdown support
- [ ] Dark/Light theme toggle
- [ ] Email backend integration
- [ ] CMS integration (Contentful, Sanity)
- [ ] Analytics integration
- [ ] Search functionality
- [ ] Comments on projects
- [ ] Newsletter subscription

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For questions or suggestions, feel free to reach out through the contact form on the website or via social media links.

---

Built with ❤️ using Next.js, Tailwind CSS & Framer Motion
