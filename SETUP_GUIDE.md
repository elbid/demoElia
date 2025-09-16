# 🚀 Mappy Setup Guide

This guide will walk you through setting up your own instance of Mappy, a personal GPX track manager.

## Prerequisites

- A [Supabase](https://supabase.com) account (free tier works great!)
- Basic familiarity with copying and pasting (that's it!)

## Step-by-Step Setup

### 1. Get Your Own Copy

**Option A: Use GitHub Template (Recommended)**
1. Click the "Use this template" button on the main repository page
2. Choose a name for your repository (e.g., "my-mappy")
3. Set it to Public or Private as you prefer
4. Click "Create repository from template"

**Option B: Fork the Repository**
1. Click the "Fork" button on the main repository page
2. This creates a copy under your GitHub account

### 2. Deploy Your App

**Option A: Deploy with Lovable (Easiest)**
1. Go to [Lovable.dev](https://lovable.dev)
2. Sign up for a free account
3. Click "Import from GitHub"
4. Select your Mappy repository
5. Lovable will automatically build and deploy your app!

**Option B: Deploy with Vercel**
1. Go to [Vercel.com](https://vercel.com)
2. Sign up and connect your GitHub account
3. Click "New Project" and select your Mappy repository
4. Vercel will automatically deploy it

**Option C: Deploy with Netlify**
1. Go to [Netlify.com](https://netlify.com)
2. Sign up and connect your GitHub account
3. Click "New site from Git" and select your repository
4. Set build command to `npm run build` and publish directory to `dist`

### 3. Create Your Supabase Project

1. Go to [Supabase.com](https://supabase.com)
2. Sign up for a free account
3. Click "New Project"
4. Choose your organization
5. Fill in project details:
   - **Name**: "Mappy" (or any name you like)
   - **Database Password**: Choose a strong password
   - **Region**: Choose the region closest to you
6. Click "Create new project"
7. Wait 2-3 minutes for your project to be ready

### 4. Set Up Your Database

1. In your Supabase dashboard, go to the **SQL Editor** (in the left sidebar)
2. Click "New Query"
3. Open the [`supabase/setup.sql`](./supabase/setup.sql) file from your repository
4. Copy the entire contents and paste it into the SQL editor
5. Click "Run" (the play button)
6. You should see "Success. No rows returned" - this means it worked!

### 5. Set Up File Storage

1. In your Supabase dashboard, go to **Storage** (in the left sidebar)
2. Click "Create a new bucket"
3. Name it exactly: `gpx-files`
4. Leave it **Private** (not public)
5. Click "Create bucket"

6. Now set up storage policies:
   - Go back to the **SQL Editor**
   - Open the [`supabase/storage-policies.sql`](./supabase/storage-policies.sql) file
   - Copy the entire contents and paste it into a new query
   - Click "Run"

### 6. Get Your Supabase Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these three values:
   - **Project URL** (something like `https://abcdefgh.supabase.co`)
   - **Project ID** (the part before `.supabase.co`)
   - **anon public key** (the long string under "Project API keys")

### 7. Configure Your App

**If using Lovable:**
1. In your Lovable project, go to Settings → Environment Variables
2. Add these three variables:
   ```
   VITE_SUPABASE_URL = your_project_url_here
   VITE_SUPABASE_PUBLISHABLE_KEY = your_anon_key_here
   VITE_SUPABASE_PROJECT_ID = your_project_id_here
   ```
3. Save the settings

**If using Vercel:**
1. In your Vercel dashboard, go to your project settings
2. Go to "Environment Variables"
3. Add the same three variables as above

**If using Netlify:**
1. In your Netlify dashboard, go to Site settings → Environment variables
2. Add the same three variables as above

### 8. Test Your App

1. Open your deployed app URL
2. Click "Sign Up" and create your account
3. Try uploading a GPX file
4. Verify everything works!

## 🎉 You're Done!

Your personal Mappy instance is now ready! You can:

- Upload and organize your GPX tracks
- View them on interactive maps
- Mark tracks as planned, completed, or wishlist
- Add notes and completion dates
- Access your tracks from anywhere

## 🆘 Troubleshooting

**"User already exists" when signing up:**
- This is normal! Mappy is designed for single-user use. Only one account per instance.

**App shows "connecting to database" forever:**
- Check that your environment variables are correctly set
- Verify your Supabase project URL and keys are correct
- Make sure you ran both SQL scripts

**Can't upload GPX files:**
- Verify you created the `gpx-files` storage bucket
- Check that you ran the storage policies SQL script
- Make sure the bucket is set to Private, not Public

**Maps not loading:**
- This is usually a temporary network issue
- Try refreshing the page
- Check your internet connection

## 🔄 Updating Your App

When the original Mappy repository gets updates:

1. Go to your repository on GitHub
2. Click "Sync fork" or "Fetch upstream"
3. Your deployment platform will automatically redeploy with the updates

## 💡 Tips

- **Backup your data**: Export your tracks regularly from the Supabase dashboard
- **Custom domain**: Most platforms let you connect a custom domain for a professional look
- **Mobile app**: Add your Mappy URL to your phone's home screen for a native app experience

## 📝 Need Help?

- Check the main [README.md](./README.md) for more technical details
- Create an issue on the GitHub repository
- The Supabase documentation is excellent for database questions

Happy track mapping! 🗺️