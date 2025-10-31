# Closet Compiler - Digital Wardrobe App

A modern, Stylebook-inspired digital wardrobe application built with React and Tailwind CSS. Organize your clothing, create outfits, track your style stats, and plan your packing lists—all in one beautiful app.

## Features

- 🏠 **Home Dashboard** - Quick access to all features
- 👚 **Closet** - Organize clothing by category (Tops, Bottoms, Outerwear, Accessories, Shoes)
- 👗 **Looks** - Create and save outfit combinations
- ✨ **Drag & Drop Outfit Builder** - Interactive canvas to create outfits by dragging items from your closet (CORE FEATURE)
- 📅 **Calendar** - Track daily outfits and view style history
- 🧳 **Packing Lists** - Plan clothing for trips
- 📊 **Style Stats** - Analytics including wardrobe value, color distribution, and most worn items
- 💡 **Inspiration** - Browse outfit ideas in a Pinterest-style grid

## Main Feature: Drag & Drop Outfit Creator

The core functionality of this app is the **Outfit Builder**, which allows you to:

1. **Click "Create New Look"** on the Looks page
2. **Select items** from your closet by clicking on them
3. **Drag and rearrange** items on the canvas to arrange your outfit
4. **Remove items** by clicking the X button on any item
5. **Name your outfit** and save it to your collection
6. **View saved outfits** in your Looks gallery

The builder uses `@dnd-kit` for smooth drag-and-drop interactions and saves all outfits to localStorage.

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling with @tailwindcss/vite plugin
- **React Router DOM** - Navigation
- **Lucide React** - Icons
- **@dnd-kit** - Drag and drop functionality for outfit builder
- **React Calendar** - Calendar component
- **React Chart.js 2** - Charts and analytics
- **Chart.js** - Charting library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Quick Deploy to Netlify

This app is ready to deploy to Netlify! 

```bash
# Test build
npm run build

# Push to GitHub and deploy via Netlify Dashboard
```

**📋 Step-by-step guide:** See [DEPLOY_CHECKLIST.md](./DEPLOY_CHECKLIST.md)  
**📚 Detailed instructions:** See [DEPLOYMENT.md](./DEPLOYMENT.md)

**Important:** After deploying, set environment variables in Netlify Dashboard:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Project Structure

```
src/
├── assets/
│   ├── sample-clothes/
│   └── icons/
├── components/
│   ├── Navbar.jsx
│   ├── Header.jsx
│   ├── ItemCard.jsx
│   ├── LookCard.jsx
│   ├── CalendarView.jsx
│   └── StatCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── Closet.jsx
│   ├── Looks.jsx
│   ├── Calendar.jsx
│   ├── Packing.jsx
│   ├── Stats.jsx
│   └── Inspiration.jsx
├── data/
│   ├── items.js
│   ├── looks.js
│   └── stats.js
├── App.jsx
├── main.jsx
└── index.css
```

## Features Details

### Data Persistence
All data is stored in `localStorage`, so your wardrobe and looks persist across browser sessions.

### Responsive Design
The app is fully responsive and optimized for both desktop and mobile devices.

### Mock Data
Currently using mock data stored in `src/data/`. In a future version, this will be replaced with a backend API.

## Supabase Integration

This app is configured to work with Supabase! See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for complete setup instructions.

**Quick Setup:**
1. Create `.env.local` with your Supabase credentials
2. Run `supabase-schema.sql` in your Supabase SQL Editor
3. Restart the dev server

**Status:**
- ✅ Supabase client configured
- ✅ Helper functions created
- ✅ Database schema ready
- ⏳ Frontend integration (next step)

## Future Enhancements

- [ ] Connect all pages to Supabase (in progress)
- [ ] User authentication with Supabase Auth
- [ ] Image upload to Supabase Storage
- [ ] Background removal for uploaded clothing images
- [ ] Outfit recommendation AI
- [ ] Cost per wear analytics
- [ ] Pinterest-style inspiration board with save/share
- [ ] Real-time collaboration
- [ ] Dark mode toggle

## License

MIT
