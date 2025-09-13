# ResQ - Emergency Response Platform

A comprehensive disaster preparedness platform built with React, TypeScript, and Tailwind CSS.

## Features

### 🏠 Home Page
- Hero section with animated background
- Feature highlights with navigation links
- Statistics and call-to-action buttons

### 🚀 Platform Features
- **Virtual Drills** - Immersive VR disaster simulation training
- **Gamified Learning** - Learn through engaging games and challenges
- **AI Voice Agent** - Voice-activated emergency response system
- **Post-Disaster Reflection** - Learn from past experiences and improve
- **Myth Busting** - Separate fact from fiction in disaster prep
- **Interactive Education** - Engaging educational content and modules
- **Emergency Communication** - Real-time alerts and communication tools
- **Admin Dashboard** - Manage and monitor preparedness activities

### 🎨 UI Enhancements
- Modern gradient backgrounds
- Smooth animations and transitions
- Responsive design for all devices
- Interactive navigation with dropdown menus
- Glass morphism effects
- Custom hover animations

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Individual page components
├── App.tsx             # Main app with routing
├── main.tsx            # App entry point
└── index.css           # Global styles and animations
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server

## Navigation

The app now features proper routing with separate pages for each feature:

- `/` - Home page
- `/features` - Features overview
- `/about` - About page
- `/contact` - Contact page
- `/drills` - Virtual Drills
- `/learning` - Gamified Learning
- `/voice` - AI Voice Agent
- `/emergency` - Emergency Communication
- `/education` - Interactive Education
- `/myths` - Myth Busting
- `/reflection` - Post-Disaster Reflection
- `/admin` - Admin Dashboard

## Customization

The app uses Tailwind CSS for styling with custom animations and effects defined in `src/index.css`. You can easily customize colors, fonts, and animations by modifying the Tailwind configuration or adding custom CSS.
