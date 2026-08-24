# Deployment Checklist

Before deploying to Vercel, make sure you complete these steps:

## ✅ Pre-Deployment Checklist

### 1. Customize Content
- [ ] Update **Home.jsx** with your name and role
- [ ] Fill in **About.jsx** with your bio, skills, education, and experience
- [ ] Update **Contact.jsx** with your real contact information
- [ ] Replace **data/projects.js** with your 6+ actual projects
- [ ] Update **Navbar.jsx** branding/logo if desired

### 2. Test Locally
```bash
# Make sure dev server works
npm run dev
# Visit http://localhost:5173 and test:
# - All navigation links work
# - Projects page shows all 6+ projects
# - Clicking a project shows its detail page
# - Contact form displays correctly
# - 404 page appears for invalid URLs
```

### 3. Build Test
```bash
# Make sure production build succeeds
npm run build

# Test the production build locally
npm run preview
# Visit http://localhost:4173 and test all routes again
```

### 4. Verify Files
- [ ] `vercel.json` exists in project root
- [ ] All 6 page components exist in `src/pages/`
- [ ] `Navbar.jsx` exists in `src/components/`
- [ ] `projects.js` exists in `src/data/` with 6+ projects
- [ ] No console errors when running locally

## 🚀 Deployment Steps

### Option 1: Deploy via Vercel Website (Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio setup"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite settings:
     - Framework Preset: **Vite**
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Click "Deploy"

3. **Wait for Deployment**
   - Vercel builds and deploys automatically
   - You'll get a URL like: `your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

## 🧪 Post-Deployment Testing

After deployment, test these URLs directly (by typing in browser, not clicking):

- [ ] `yoursite.vercel.app` - Home page loads
- [ ] `yoursite.vercel.app/about` - About page loads (not 404)
- [ ] `yoursite.vercel.app/projects` - Projects page loads
- [ ] `yoursite.vercel.app/projects/1` - First project detail loads
- [ ] `yoursite.vercel.app/contact` - Contact page loads
- [ ] `yoursite.vercel.app/invalid-route` - Shows 404 page

**If any route shows 404:** Your `vercel.json` might not be in the right place or formatted correctly.

## 🔧 Troubleshooting

### Problem: All routes except `/` show 404
**Solution:** 
- Verify `vercel.json` is in the **project root** (not inside `src/`)
- Check the file has the correct rewrite rule
- Redeploy after fixing

### Problem: Projects don't show
**Solution:**
- Check `src/data/projects.js` exports a default array
- Verify each project has `id`, `title`, `description`, `link`
- Check browser console for errors

### Problem: Project detail page shows "Project Not Found"
**Solution:**
- Verify project IDs are numbers in `projects.js`
- Check `ProjectDetail.jsx` uses `Number(id)` for comparison
- Ensure project IDs start at 1 (or match your URL structure)

### Problem: Navigation doesn't work
**Solution:**
- Verify `BrowserRouter` wraps `<App />` in `main.jsx`
- Check all navigation uses `<Link>` or `<NavLink>`, not `<a>` tags
- Ensure `react-router-dom` is installed

### Problem: Active nav link doesn't highlight
**Solution:**
- Verify `NavLink` uses `className={({ isActive }) => ...}` pattern
- Check `.active` class exists in `Navbar.css`

## 📱 Final Checks

- [ ] Site works on mobile (responsive design)
- [ ] All links work when clicked
- [ ] All links work when entered directly in browser
- [ ] Page refreshes don't break the site
- [ ] No console errors in production
- [ ] Custom content (not placeholder text) is visible

## 🎓 Submission

For your lab submission, you'll need:

1. **GitHub Repository URL**
2. **Live Vercel Deployment URL** 
3. **Written Assessment** - Use `ASSESSMENT_GUIDE.md` to prepare

---

Good luck! 🚀
