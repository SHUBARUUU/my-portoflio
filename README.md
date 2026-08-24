# React Router Portfolio Site - CCS112 Lab Activity 3

A single-page application portfolio website built with Vite + React and `react-router-dom` for client-side routing.

## 🚀 Quick Start

```bash
# Install dependencies (if not already done)
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── main.jsx              # Entry point with BrowserRouter
├── App.jsx               # Route configuration with Navbar
├── components/
│   └── Navbar.jsx        # Navigation with NavLink
├── pages/
│   ├── Home.jsx          # Landing page with CTA
│   ├── About.jsx         # Bio, skills, experience
│   ├── Projects.jsx      # Project list (maps from data)
│   ├── ProjectDetail.jsx # Individual project view
│   ├── Contact.jsx       # Contact info and form
│   └── NotFound.jsx      # 404 page
└── data/
    └── projects.js       # Project data array (6+ items)
```

## 🛣️ Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Landing page with name, role, and CTA button |
| `/about` | About | Biography, skills, education, experience |
| `/projects` | Projects | Grid of all projects (minimum 6) |
| `/projects/:id` | ProjectDetail | Detailed view of a single project |
| `/contact` | Contact | Contact information and message form |
| `*` | NotFound | 404 page (must be last route) |

## 🔑 Key Implementation Details

### 1. **BrowserRouter Setup (main.jsx)**

```jsx
<BrowserRouter>
  <App />
</BrowserRouter>
```

**Why?** BrowserRouter enables client-side routing by wrapping the entire app. This allows navigation between pages without full page reloads and makes React Router hooks (like `useParams`) available throughout the app.

### 2. **Route Configuration (App.jsx)**

```jsx
<>
  <Navbar />  {/* Rendered ONCE, appears on all pages */}
  <Routes>
    <Route path="/" element={<Home />} />
    {/* ... other routes ... */}
    <Route path="*" element={<NotFound />} />  {/* Must be last! */}
  </Routes>
</>
```

**Why Navbar is outside Routes?** Placing `<Navbar />` before `<Routes>` ensures it appears on every page without duplicating the code in each page component.

**Why NotFound is last?** The `*` path catches ALL unmatched routes. If placed earlier, it would match before other routes could be tested.

### 3. **NavLink for Navigation (Navbar.jsx)**

```jsx
<NavLink 
  to="/about" 
  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
>
  About
</NavLink>
```

**Why NavLink instead of `<a>`?** 
- `<a href="/about">` triggers a full page reload
- `<NavLink to="/about">` uses client-side navigation (instant, no reload)
- NavLink provides `isActive` prop for styling the current page link

### 4. **Type Mismatch Gotcha (ProjectDetail.jsx)**

```jsx
const { id } = useParams();  // Returns STRING
const project = projects.find(p => p.id === Number(id));  // Convert to number!
```

**Critical issue:** `useParams()` ALWAYS returns strings, but `projects.js` uses numeric IDs. Without type conversion (`Number(id)` or `String(project.id)`), the comparison will always fail.

### 5. **Dynamic Project Rendering (Projects.jsx)**

```jsx
{projects.map((project) => (
  <Link to={`/projects/${project.id}`} key={project.id}>
    <h2>{project.title}</h2>
    <p>{project.description}</p>
  </Link>
))}
```

**Why `.map()` instead of hardcoding?** Using `.map()` makes the code maintainable - add/edit projects in `data/projects.js` without touching the component code.

### 6. **Vercel Deployment Config (vercel.json)**

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**Why this is required:**

1. React Router handles routing CLIENT-SIDE (in the browser)
2. When you visit `/projects` directly or refresh the page:
   - Vercel's server looks for a file at `/projects`
   - No such file exists (it's a route, not a file!)
   - Without the rewrite rule → 404 error
3. The rewrite rule tells Vercel: "For ANY URL, serve `index.html`"
4. `index.html` loads your React app → React Router takes over → correct page renders

**Local development works without this** because Vite's dev server automatically handles this. Production servers like Vercel need explicit configuration.

## 📝 Customization Checklist

Replace placeholder content with your own:

- [ ] **Home.jsx**: Update name, role, and description
- [ ] **About.jsx**: Add your bio, skills, education, experience
- [ ] **Contact.jsx**: Update contact information (email, LinkedIn, GitHub)
- [ ] **projects.js**: Replace with your 6+ real projects
- [ ] **Navbar.jsx**: Update portfolio name/branding

## 🎨 Styling

Each page component has its own CSS file for clean separation:
- `Home.css`, `About.css`, `Projects.css`, `ProjectDetail.css`, `Contact.css`, `NotFound.css`
- Consistent color scheme: `#61dafb` (accent), `#282c34` (background)
- Fully responsive design with mobile breakpoints

## 🚢 Deployment to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel auto-detects Vite and uses the correct build settings
4. Deploy! The `vercel.json` rewrite rule ensures all routes work correctly.

## 📚 Tech Stack

- **React 19.2.8** - UI library
- **React Router DOM 7.18.2** - Client-side routing
- **Vite 8.2.0** - Build tool and dev server
- **Vercel** - Deployment platform (configured with vercel.json)

## 🎓 Learning Resources

- [React Router Docs](https://reactrouter.com/)
- [Vite Documentation](https://vite.dev/)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

Built for CCS112 Lab Activity 3
