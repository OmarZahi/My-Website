# ⚡ Quick Start Guide (5 Minutes)

## 🚀 Get Your Portfolio Running Right Now

### Step 1: Install Dependencies (2 minutes)
```bash
cd "My Website"
npm install
```

### Step 2: Start Development Server (1 minute)
```bash
npm run dev
```

### Step 3: View in Browser (1 minute)
Open browser to: **http://localhost:3000**

You should see a beautiful dark-themed portfolio with smooth animations! 🎉

## 📝 Customize Your Content (First Thing to Do!)

### Edit `data/portfolio.ts`
This ONE file contains all your portfolio content:

```typescript
// 1. Update your info
export const personalInfo = {
  name: 'YOUR NAME HERE',
  title: 'YOUR TITLE HERE',
  email: 'your.email@example.com',
  // ... more fields
}

// 2. Add your social links
export const socialLinks = [
  { name: 'LinkedIn', url: 'YOUR_LINKEDIN_URL', icon: 'linkedin' },
  // ... more links
]

// 3. Add your achievements
export const achievements = [
  {
    id: '1',
    title: 'YOUR ACHIEVEMENT',
    category: 'award',
    // ... more fields
  }
]

// 4. Add your projects
export const projects = [
  {
    id: '1',
    title: 'YOUR PROJECT',
    // ... more fields
  }
]

// 5. Add your activities
export const activities = [
  {
    id: '1',
    title: 'YOUR ACTIVITY',
    // ... more fields
  }
]

// 6. Add your skills
export const skills = [
  { name: 'YOUR SKILL', level: 'expert', category: 'technical' },
]
```

## 🖼️ Add Your Photos

Place your images in these folders:

```
public/
├── images/
│   ├── profile.jpg           ← Your profile photo (400x400)
│   ├── projects/
│   │   ├── project1.jpg      ← Project screenshots
│   │   └── project2.jpg
│   └── gallery/
│       ├── photo1.jpg        ← Your best photos
│       └── photo2.jpg
```

## 🎨 Customize Colors (Optional)

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    400: '#38bdf8',  // Light
    500: '#0ea5e9',  // Main (change this!)
    600: '#0284c7',  // Dark
  }
}
```

Popular colors:
- **Blue** (#0ea5e9): Professional
- **Purple** (#a855f7): Creative
- **Green** (#10b981): Growth
- **Orange** (#f97316): Energy

## ✅ Ready to Deploy?

### Deploy to Vercel (Easiest, Free)
```bash
# 1. Push to GitHub
git add .
git commit -m "My portfolio"
git push

# 2. Go to https://vercel.com
# 3. Click "New Project"
# 4. Import your GitHub repo
# 5. Click "Deploy"
# Done! 🎉
```

Your site goes live in ~2 minutes!

## 📚 Full Guides

- **Complete Setup**: See `SETUP_GUIDE.md`
- **Styling & Design**: See `CUSTOMIZATION_GUIDE.md`
- **Publishing**: See `DEPLOYMENT_GUIDE.md`
- **Project Overview**: See `PROJECT_SUMMARY.md`

## 🎯 Section Breakdown

### What's Included

| Section | Purpose | File |
|---------|---------|------|
| **Hero** | First impression | `HeroSection.tsx` |
| **About** | Your story | `AboutSection.tsx` |
| **Achievements** | Awards & honors | `AchievementsSection.tsx` |
| **Projects** | Your work | `ProjectsSection.tsx` |
| **Skills** | What you can do | `SkillsSection.tsx` |
| **Gallery** | Your photos | `GallerySection.tsx` |
| **Activities** | Leadership & clubs | `ActivitiesSection.tsx` |
| **Contact** | Get in touch | `ContactSection.tsx` |

## 🎬 Key Features

✨ **Smooth Animations** - Beautiful transitions as you scroll  
📱 **Mobile Perfect** - Works great on phones  
🎨 **Modern Design** - Dark theme with vibrant colors  
⚡ **Fast Loading** - Optimized for speed  
🔍 **SEO Ready** - Will show up in search results  
♿ **Accessible** - Works for everyone  

## 🆘 Troubleshooting

**"Can't connect to localhost:3000"**
→ Wait 10 seconds, then refresh. If still broken:
```bash
npm run dev -- -p 3001
```

**"npm install won't work"**
→ Try:
```bash
npm install --legacy-peer-deps
```

**"Images not showing"**
→ Make sure files are in `/public/images/` and names match exactly

**"Styling looks broken"**
→ Clear cache:
```bash
rm -rf .next
npm run dev
```

## 📞 Need Help?

1. Check the relevant guide (SETUP, CUSTOMIZATION, or DEPLOYMENT)
2. Google the error message
3. Check Next.js documentation: https://nextjs.org/docs

## 💪 You're Ready!

Your portfolio is ready to be personalized. Just:
1. ✅ Update `data/portfolio.ts`
2. ✅ Add photos to `public/images/`
3. ✅ Deploy to Vercel
4. ✅ Share with colleges!

**Time estimate:** 2-3 hours total  
**Result:** Professional portfolio that impresses 🌟

Good luck! 🚀

---

**Pro Tips:**
- Keep content authentic (be yourself!)
- Use high-quality photos
- Update regularly
- Test on mobile before sharing
- Get feedback from teachers/friends
