# Deployment Guide

## Deploy to Vercel (Easiest)

### Option 1: Vercel CLI (Quick)

```bash
# Install Vercel
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

Your app will be live at: `https://your-app.vercel.app`

### Option 2: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New" → "Project"
4. Import your repository
5. Click "Deploy" (Vercel auto-detects Nuxt)

**Done!** Every git push will auto-deploy.

## Other Deployment Options

### Netlify

```bash
npm run generate
netlify deploy --prod --dir=.output/public
```

### Cloudflare Pages

```bash
npm run generate
wrangler pages publish .output/public
```

## Build Settings (All Platforms)

- **Build Command**: `npm run generate`
- **Output Directory**: `.output/public`
- **Node Version**: 20.x
- **Environment Variables**: None needed (client-side only)

## Test Your Deployment

After deploying, verify these work:

✅ Create normal order → appears in PENDING
✅ Create VIP order → appears before normal orders
✅ Add bot → starts processing immediately
✅ Wait 10s → order moves to COMPLETE
✅ Filter orders → click All/Normal/VIP buttons
✅ Remove bot → order returns to PENDING

## Update Your PR

After deploying, add your URL to the Pull Request description:

```markdown
**Live Demo:** https://your-app.vercel.app
```
