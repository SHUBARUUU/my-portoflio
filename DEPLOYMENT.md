# Deployment Guide

## Why vercel.json is Required

The `vercel.json` file contains a critical rewrite rule:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**Why this is necessary:**

1. **Client-side routing problem**: React Router handles routing on the CLIENT side (in the browser), not on the server.

2. **Direct URL visits fail without this**: When someone visits `https://yoursite.com/projects` directly or refreshes the page:
   - Vercel's server tries to find a file at `/projects`
   - No such file exists (it's a React Router route, not a real file)
   - Without the rewrite rule, Vercel returns a 404 error

3. **The solution**: The rewrite rule tells Vercel:
   - "For ANY URL path (`/(.*)`), serve the `/index.html` file"
   - This loads your React app
   - React Router then takes over and renders the correct component based on the URL

4. **Why it works on localhost**: The Vite dev server already handles this automatically during development, but production deployments need explicit configuration.

**In summary**: Without this rule, only the home page (`/`) would work. Any direct visit or refresh on routes like `/projects`, `/about`, or `/projects/1` would show a 404 error.
