# 🚀 Deployment Options for Mappy

This document covers all the ways you can deploy your Mappy instance.

## Quick Deployment Options

### 1. Lovable (Recommended for Beginners)

**Pros**: Automatic builds, easy environment variables, GitHub integration
**Best for**: Non-technical users, quick setup

1. Go to [Lovable.dev](https://lovable.dev)
2. Sign up for free
3. Click "Import from GitHub"
4. Select your Mappy repository
5. Add environment variables in Settings
6. Your app is live instantly!

### 2. Vercel (Recommended for Developers)

**Pros**: Excellent performance, automatic deployments, great free tier
**Best for**: Developers, production use

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/mappy)

1. Click the button above or go to [Vercel.com](https://vercel.com)
2. Connect your GitHub account
3. Select your Mappy repository
4. Add environment variables:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_key
   VITE_SUPABASE_PROJECT_ID=your_project_id
   ```
5. Deploy!

### 3. Netlify

**Pros**: Simple setup, great for static sites, generous free tier
**Best for**: Static hosting, simple deployments

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/mappy)

1. Click the button above or go to [Netlify.com](https://netlify.com)
2. Connect your GitHub account
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Add environment variables in Site settings
5. Deploy!

## Advanced Deployment Options

### 4. Railway

**Pros**: Simple deployment, database hosting, fair pricing

1. Go to [Railway.app](https://railway.app)
2. Connect your GitHub repository
3. Add environment variables
4. Deploy with zero configuration

### 5. DigitalOcean App Platform

**Pros**: Professional hosting, scalable, integrated with DO services

1. Go to [DigitalOcean Apps](https://cloud.digitalocean.com/apps)
2. Create new app from GitHub repository
3. Configure build settings
4. Add environment variables
5. Deploy

### 6. AWS Amplify

**Pros**: AWS integration, powerful features, scalable

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Connect your GitHub repository
3. Configure build settings
4. Add environment variables
5. Deploy

### 7. GitHub Pages (Static Only)

**Pros**: Free, integrated with GitHub, simple
**Cons**: Limited to static hosting, requires build process

1. Enable GitHub Pages in repository settings
2. Use GitHub Actions to build and deploy
3. Add environment variables as repository secrets

## Self-Hosting Options

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### VPS Deployment

1. Set up a VPS (Ubuntu/Debian recommended)
2. Install Node.js and nginx
3. Clone your repository
4. Build the application
5. Configure nginx to serve the static files
6. Set up SSL with Let's Encrypt

### Home Server / Self-Hosted

1. Set up a home server or NAS
2. Install Docker or Node.js
3. Configure port forwarding
4. Set up dynamic DNS
5. Configure SSL certificates

## Environment Variables Setup

For all deployment methods, you'll need these environment variables:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_key_here
VITE_SUPABASE_PROJECT_ID=your_project_id_here
```

### Getting Supabase Credentials

1. Go to your Supabase project dashboard
2. Navigate to Settings → API
3. Copy the values:
   - **Project URL**: Use as `VITE_SUPABASE_URL`
   - **Project ID**: Extract from URL or use as `VITE_SUPABASE_PROJECT_ID`
   - **anon public key**: Use as `VITE_SUPABASE_PUBLISHABLE_KEY`

## Performance Optimization

### Build Optimization

Add to your build script for better performance:

```json
{
  "scripts": {
    "build": "vite build --mode production",
    "build:analyze": "vite build --mode production && npx vite-bundle-analyzer dist"
  }
}
```

### CDN Setup

For better global performance:

1. **Vercel**: Automatic global CDN
2. **Netlify**: Automatic global CDN
3. **CloudFlare**: Add CloudFlare in front of any deployment
4. **AWS CloudFront**: For AWS deployments

## Custom Domain Setup

### Free Options
- **Freenom**: Free domains (.tk, .ml, .ga, .cf)
- **GitHub Student Pack**: Free .me domain
- **Some hosting providers**: Include free subdomains

### Paid Options
- **Namecheap**: Affordable domains
- **Google Domains**: Simple management
- **Cloudflare**: Domain + CDN combo

### DNS Configuration

Point your domain to your deployment:

1. **A Record**: Point to your server's IP
2. **CNAME**: Point to your hosting platform's URL
3. **Cloudflare**: Add as a proxy for additional features

## SSL/HTTPS Setup

Most modern platforms handle this automatically:

- ✅ **Automatic**: Vercel, Netlify, Lovable, Railway
- ⚙️ **Configurable**: DigitalOcean, AWS
- 🔧 **Manual**: VPS, self-hosted (use Let's Encrypt)

## Monitoring & Analytics

### Performance Monitoring
- **Vercel Analytics**: Built-in for Vercel deployments
- **Google Analytics**: Add tracking code
- **Plausible**: Privacy-focused analytics

### Error Monitoring
- **Sentry**: Comprehensive error tracking
- **LogRocket**: Session replay and monitoring
- **Console logs**: Built into most hosting platforms

## Backup & Disaster Recovery

### Data Backup
- **Supabase**: Regular database backups in dashboard
- **File Storage**: Download GPX files regularly
- **Repository**: GitHub already backs up your code

### Disaster Recovery Plan
1. Keep Supabase credentials secure and backed up
2. Regular exports of your track data
3. Document your deployment process
4. Consider multiple deployment environments

## Scaling Considerations

### Traffic Growth
- **Vercel/Netlify**: Automatic scaling
- **Railway/DO**: Easy to scale up
- **AWS**: Enterprise-level scaling

### Data Growth
- **Supabase**: Generous free tier, easy to upgrade
- **Storage**: Monitor GPX file storage usage
- **Database**: Consider archiving old tracks if needed

## Cost Analysis

### Free Tier Limits
- **Vercel**: 100GB bandwidth/month
- **Netlify**: 100GB bandwidth/month
- **Lovable**: Check current limits
- **Supabase**: 500MB database, 1GB storage

### Paid Upgrades
- Most platforms: $5-20/month for small-medium usage
- Custom domains: $10-15/year
- Supabase Pro: $25/month for heavy usage

Choose the deployment method that best fits your technical comfort level and requirements!