# Mappy - Personal GPX Track Manager 🗺️

A beautiful, personal GPX track manager for organizing and visualizing your hiking, biking, and outdoor adventure routes. Built with React, TypeScript, and Supabase.


## ✨ Features

- 📁 **Track Management**: Upload, organize, and manage your GPX files
- 🗺️ **Interactive Maps**: Visualize your tracks on beautiful interactive maps
- 📊 **Track Status**: Mark tracks as planned, completed, or wishlist items
- 📝 **Notes & Details**: Add personal notes and completion dates
- 🎨 **Beautiful UI**: Modern, responsive design with dark/light mode
- 🔒 **Personal Instance**: Single-user design for your personal track collection
- 📱 **Mobile Friendly**: Works great on all devices

## 🚀 Quick Start

### Option 1: Use This Template (Recommended)

1. **Create Your Copy**
   - Click the "Use this template" button above
   - Name your repository (e.g., "my-mappy")
   - Set it to Public or Private as preferred

2. **Deploy to Lovable** (Easiest)
   - Go to [Lovable](https://lovable.dev)
   - Click "Import from GitHub"
   - Select your new repository
   - Lovable will automatically set up everything for you!

3. **Set Up Supabase** (Required for data persistence)
   - Follow the [Supabase Setup Guide](#supabase-setup) below
   - Update your environment variables
   - Run the database migrations

### Option 2: Manual Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/rosapadelletti/appmappy
   cd your-mappy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase** (see guide below)

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

## 🗄️ Supabase Setup

### 1. Create a Supabase Project

1. Go to [Supabase](https://supabase.com)
2. Click "New Project"
3. Choose your organization and set project details
4. Wait for the project to be created

### 2. Get Your Project Credentials

1. Go to Project Settings → API
2. Copy your:
   - Project URL
   - Anon (public) key

### 3. Set Up the Database

1. Go to the SQL Editor in your Supabase dashboard
2. Copy and paste the SQL from [`supabase/setup.sql`](./supabase/setup.sql)
3. Click "Run" to create the tables and policies

### 4. Configure Storage

1. Go to Storage in your Supabase dashboard
2. Create a new bucket called `gpx-files`
3. Set it to Private (not public)
4. Go to Storage → Policies
5. Copy and paste the storage policies from [`supabase/storage-policies.sql`](./supabase/storage-policies.sql)
6. Click "Run" to apply the policies

### 5. Update Environment Variables

Update your `.env` file:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_key_here
VITE_SUPABASE_PROJECT_ID=your_project_id_here
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── AuthPage.tsx    # Authentication interface
│   ├── MapInterface.tsx # Map visualization
│   └── ...
├── hooks/              # Custom React hooks
│   ├── useAuth.ts      # Authentication logic
│   ├── useTracks.ts    # Track management
│   └── ...
├── integrations/       # External service integrations
│   └── supabase/       # Supabase client and types
├── pages/              # Page components
└── lib/                # Utility functions
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: Radix UI, shadcn/ui
- **Styling**: Tailwind CSS
- **Maps**: Leaflet, React-Leaflet
- **GPX Processing**: leaflet-gpx
- **Backend**: Supabase (Auth, Database, Storage)
- **Deployment**: Vercel, Netlify, or any static host

## 🔧 Configuration

### Authentication

This app is designed as a single-user instance. The first user to sign up becomes the owner. Additional signups are prevented by database triggers.

### File Storage

GPX files are stored in Supabase Storage with proper security policies ensuring only the authenticated user can access their files.

### Database Schema

- **profiles**: User profile information
- **tracks**: GPX track metadata and file references

See [`supabase/setup.sql`](./supabase/setup.sql) for the complete schema.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command to `npm run build`
4. Set publish directory to `dist`
5. Add your environment variables
6. Deploy!

### Deploy to Lovable

1. Connect your GitHub repository to Lovable
2. Lovable will automatically deploy your app
3. Add your environment variables in Lovable dashboard

## 🤝 Contributing

This is a personal project template, but contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this for your personal projects!

## 🆘 Troubleshooting

### Common Issues

**"User already exists" error when signing up**
- This app is designed for single-user use. Only one account can be created per instance.

**Maps not loading**
- Check your internet connection
- Verify Leaflet CSS is properly loaded

**GPX files not uploading**
- Check your Supabase storage bucket configuration
- Verify storage policies are correctly applied
- Ensure file size is under the limit

**Environment variables not working**
- Make sure your `.env` file is in the root directory
- Verify all required variables are set
- Restart your development server after changes

### Getting Help

- Check the [Issues](https://github.com/yourusername/your-mappy/issues) page
- Create a new issue if you find a bug
- Join the discussions for questions and feature requests

## 🙏 Acknowledgments

- Built with [Lovable](https://lovable.dev)
- Map tiles from OpenStreetMap
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)

---

**Enjoy tracking your adventures with Mappy! 🗺️**
