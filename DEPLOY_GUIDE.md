# FxMath Momentum EA - Documentation Site

This folder contains the source code for the documentation website.

## 🚀 Deployment Guide (Cloudflare Pages)

This site is built with pure HTML/CSS/JS for maximum performance and easy hosting. You can deploy it completely free on Cloudflare Pages.

### Step 1: Prepare the Folder

Ensure this `docs_site` folder contains:
- `index.html` (Main entry point)
- `assets/` folder (Containing styles.css, script.js, and images)

### Step 2: Push to GitHub (Recommended)

1. Create a new repository on GitHub (e.g., `fxmath-docs`)
2. Push the contents of this `docs_site` folder to the repository
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/fxmath-docs.git
   git push -u origin main
   ```

### Step 3: Deploy on Cloudflare Pages

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Go to **Workers & Pages** > **Create Application** > **Pages** > **Connect to Git**
3. Select your GitHub repository (`fxmath-docs`)
4. **Build settings:**
   - **Framework preset:** `None` (it's a static site)
   - **Build command:** (Leave empty)
   - **Build output directory:** (Leave empty or `/` if root)
5. Click **Save and Deploy**

### Step 4: Success! 

Cloudflare will provide a URL (e.g., `fxmath-docs.pages.dev`). Your professional documentation site is now live! 🌍

---

### Alternative: Drag & Drop Deployment

If you don't want to use Git:

1. Go to **Cloudflare Pages**
2. Select **Create Application** > **Direct Upload**
3. Drag and drop this entire `docs_site` folder
4. Click **Deploy Site**

Done! 🎉
