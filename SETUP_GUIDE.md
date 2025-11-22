# Setup Guide - Personal Portfolio Website

## Step 1: Initial Setup

### Install Dependencies
```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion
- TypeScript
- And more...

### Install Node Modules
If npm install doesn't work, try:
```bash
npm install --legacy-peer-deps
```

## Step 2: Configure Your Information

### 1. Edit `data/portfolio.ts`
Update all the portfolio content with YOUR information:

```typescript
export const personalInfo = {
  name: 'Your Name',
  title: 'Your Title',
  email: 'your.email@example.com',
  phone: '+1 (XXX) XXX-XXXX',
  location: 'Your City, State',
  bio: 'Your bio...',
  profileImage: '/images/profile.jpg',
}
```

### 2. Add Your Achievements
Replace the sample achievements with YOUR actual achievements:
- Academic honors
- Awards
- Certifications
- Recognitions

### 3. Add Your Projects
Update the projects array with YOUR projects:
- Project title and description
- Technologies used
- Links to live demo and GitHub
- Project images

### 4. Update Activities
Fill in YOUR extracurricular activities:
- Leadership positions
- Volunteer work
- Club memberships
- Sports

### 5. Set Social Links
Update `socialLinks` with YOUR social media profiles

## Step 3: Add Images

### Create Placeholder Images for Now
1. Create directories:
   ```
   public/
   ├── images/
   │   ├── profile.jpg          (Your profile photo)
   │   ├── projects/
   │   │   ├── project1.jpg
   │   │   ├── project2.jpg
   │   │   └── project3.jpg
   │   └── gallery/
   │       ├── photo1.jpg
   │       ├── photo2.jpg
   │       └── ...more photos
   ```

### Recommended Image Specifications
- **Profile Image**: 400x400px, squared
- **Project Images**: 600x400px
- **Gallery Images**: 600x400px (will fill container)
- **Format**: JPG or PNG
- **Optimization**: Compress before uploading

### Using Placeholder Images (Temporary)
The site will work with placeholder emoji/icons until you add real images.

## Step 4: Environment Variables

### Create `.env.local` file:
```bash
cp .env.example .env.local
```

### Update with your values:
```
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/yourname
NEXT_PUBLIC_GITHUB_URL=https://github.com/yourname
NEXT_PUBLIC_CONTACT_EMAIL=your.email@example.com
NEXT_PUBLIC_SITE_URL=https://yourportfolio.com
```

## Step 5: Test Locally

### Start Development Server
```bash
npm run dev
```

### View in Browser
Open: http://localhost:3000

### Test Responsiveness
- Use browser DevTools (F12)
- Test on mobile (F12 → Toggle device toolbar)
- Test on tablet view
- Check all sections scroll smoothly

### Test Interactions
- Hover over buttons and cards
- Click navigation links
- Test form inputs
- Check animations play

## Step 6: Customize Styling (Optional)

### Change Colors
Edit `tailwind.config.ts`:
- Modify primary colors in the `colors` section
- Adjust animation timing
- Change font families

### Modify Animations
Edit component files to adjust:
- Animation duration (`duration`)
- Animation delay (`delay`)
- Animation type (fade, slide, scale, etc.)

### Add New Sections
1. Create new component in `components/sections/`
2. Add section to `app/page.tsx`
3. Add navigation link to `components/common/Navbar.tsx`

## Step 7: Build for Production

### Build
```bash
npm run build
```

### Test Production Build
```bash
npm start
```

## Step 8: Deploy

### Option 1: Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to https://vercel.com
3. Import repository
4. Click Deploy
5. Vercel handles everything automatically!

### Option 2: Deploy to Other Platforms
- **Netlify**: Upload build folder
- **AWS**: Use Amplify
- **Google Cloud**: Use App Engine
- **Any Node.js host**: Deploy build folder

### Domain Setup
1. Buy domain (Namecheap, GoDaddy, etc.)
2. Configure DNS to point to your hosting
3. Update `NEXT_PUBLIC_SITE_URL` environment variable

## File Structure Reference

```
My Website/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   └── favicon.ico
├── components/
│   ├── common/
│   │   ├── Navbar.tsx           # Navigation bar
│   │   └── Footer.tsx           # Footer
│   ├── sections/
│   │   ├── HeroSection.tsx      # Hero/Landing section
│   │   ├── AboutSection.tsx     # About me
│   │   ├── AchievementsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ActivitiesSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── motion.tsx           # Animation components
│       └── components.tsx       # UI components
├── data/
│   └── portfolio.ts             # All your content
├── lib/
│   ├── types.ts                 # TypeScript types
│   ├── utils.ts                 # Helper functions
│   └── env.ts                   # Environment config
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── projects/
│   │   └── gallery/
│   └── icons/
├── styles/
│   └── globals.css
├── tailwind.config.ts           # Tailwind configuration
├── next.config.js               # Next.js configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies
└── README.md
```

## Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Module Not Found Errors
```bash
rm -rf node_modules
npm install
```

### TypeScript Errors
Make sure types are installed:
```bash
npm install -D @types/react @types/react-dom
```

### Styling Not Loading
Clear Tailwind cache:
```bash
rm -rf .next
npm run dev
```

### Images Not Showing
Check:
- Image path is correct in `public/images/`
- Image format is JPG or PNG
- No spaces or special characters in filenames

## Next Steps

1. ✅ Follow setup steps above
2. ✅ Customize with your information
3. ✅ Add your photos
4. ✅ Test locally
5. ✅ Deploy to Vercel
6. ✅ Share with college admissions!

## Pro Tips

1. **Keep Content Fresh**: Update achievements regularly
2. **Quality Matters**: Use high-quality images
3. **Mobile First**: Test on mobile before sharing
4. **SEO Optimization**: Fill in all metadata
5. **Performance**: Compress images before uploading
6. **Professional Tone**: Keep writing professional but personable
7. **Proof Read**: Check for typos and grammar
8. **Ask Feedback**: Show to friends and teachers

## Need Help?

- Check Next.js docs: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs
- Framer Motion docs: https://www.framer.com/motion/
- TypeScript docs: https://www.typescriptlang.org/docs/

Good luck! 🚀
