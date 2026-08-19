# KAIRO - Technical Decisions

## Tech Stack
- **Framework**: React + Vite
- **Styling**: Custom CSS with CSS variables (Tailwind CSS v4 style imports)
- **Routing**: React Router (client-side routing)
- **State Management**: React built-in state (useState, useContext)
- **Build Tool**: Vite

## Architecture
- **Frontend-only**: No backend, API, database, or authentication
- **Local Data**: Fictional anime catalogue stored in `src/data/anime.js`
- **Local Artwork**: Anime posters and hero images in `public/images/`
- **Content Source**: `CONTENT.md` serves as approved content source

## Key Features
- Dynamic routing for anime detail pages (`/anime/:slug`)
- Horizontal content rails with smooth scrolling
- Search functionality (title and genre matching)
- Genre filtering with dynamic genre extraction
- My List with localStorage persistence
- Preview modal for quick anime preview
- Responsive design (390px, 768px, 1024px, 1440px)

## Design System
- Dark cinematic color palette
- Premium typography with editorial feel
- Muted gold accent (#C9A86A)
- 2:3 poster aspect ratio for cards
- Native horizontal scrolling for content rails

## Constraints
- No external APIs or content fetching
- No real video streaming
- No authentication
- No database
- All content is fictional and created for demonstration
