# MLera Deployment Guide

## Deployment Checklist for Vercel

### Pre-Deployment

- [x] All dependencies installed and working
- [x] Build command tested locally (`npm run build`)
- [x] No TypeScript or linting errors
- [x] All pages and components functional
- [x] Dark mode toggle working
- [x] Responsive design tested on multiple screen sizes
- [x] All navigation links working
- [x] Interactive components (ML Visualization, Progress Tracker) functional

### Vercel Deployment Steps

#### Option 1: GitHub Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: MLera platform"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Build Settings** (usually auto-detected)
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at `your-project.vercel.app`

#### Option 2: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - Follow prompts:
     - Set up and deploy? **Yes**
     - Which scope? Select your account
     - Link to existing project? **No**
     - Project name? **mlera** (or your choice)
     - Directory? **./** (current directory)
     - Override settings? **No**

4. **Production Deployment**
   ```bash
   vercel --prod
   ```

### Post-Deployment

- [ ] Verify all pages load correctly
- [ ] Test dark mode toggle
- [ ] Check responsive design on mobile devices
- [ ] Verify interactive visualizations work
- [ ] Test all navigation links
- [ ] Check console for any errors
- [ ] Verify build logs for warnings

### Environment Variables

Currently, no environment variables are required. If you add features like:
- Authentication (NextAuth.js)
- Database connections
- API keys
- Analytics

Add them in Vercel Dashboard → Project Settings → Environment Variables

### Custom Domain (Optional)

1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic)

### Performance Optimization

The project is already optimized with:
- Next.js automatic code splitting
- Image optimization (when images are added)
- CSS optimization via Tailwind
- Client-side components only where needed

### Monitoring

- Check Vercel Analytics (if enabled)
- Monitor build logs for errors
- Set up error tracking (optional: Sentry, LogRocket)

### Troubleshooting

**Build Fails:**
- Check Node.js version (should be 18+)
- Verify all dependencies in package.json
- Check for TypeScript errors: `npm run build`

**Pages Not Loading:**
- Verify all routes are in `app/` directory
- Check for missing `page.tsx` files
- Verify imports are correct

**Dark Mode Not Working:**
- Ensure `ThemeProvider` wraps the app in `layout.tsx`
- Check `next-themes` is installed
- Verify `suppressHydrationWarning` on `<html>` tag

**Interactive Components Not Working:**
- Ensure components with hooks have `'use client'` directive
- Check browser console for errors
- Verify Recharts is installed

### Rollback

If deployment has issues:
1. Go to Vercel Dashboard → Deployments
2. Find previous successful deployment
3. Click "..." → "Promote to Production"

### Continuous Deployment

Vercel automatically deploys on:
- Push to main/master branch (production)
- Push to other branches (preview deployments)
- Pull requests (preview deployments)

## Support

For issues:
- Check [Next.js Documentation](https://nextjs.org/docs)
- Check [Vercel Documentation](https://vercel.com/docs)
- Review build logs in Vercel Dashboard

