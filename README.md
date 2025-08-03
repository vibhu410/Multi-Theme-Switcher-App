# Multi-Theme Switcher App

An e-commerce application with a theme switcher, products and multi-page navigation.

## Features
- Three distinct themes: Minimal, Dark Sidebar, Colorful Card
- Theme switcher in header (persists with localStorage)
- Responsive navigation (desktop and mobile hamburger drawer)
- Products with data from [Fake Store API](https://fakestoreapi.com/products)
- Pages: Home, About, Contact (React Router)
- Styled-components for theming and animation

## Getting Started

1. *Install dependencies:*
   sh
   npm install
   
2. *Start development server:*
   sh
   npm run dev
   
3. *Open your browser:*
   Visit http://localhost:5173 (or the port shown in terminal)

## How It Works
- *Theme Switcher:*
  - Dropdown in header lets you choose between three themes
  - Theme changes colors, fonts, layout, and persists across reloads
- *Navigation:*
  - Desktop: Home, About, Contact links in header
  - Mobile: Hamburger menu opens right-side drawer with links
- *Product Grid:*
  - Fetches products from Fake Store API
  - Each card shows image, title, price, star rating, and a "Click Me" button
- *Pages:*
  - Home: Welcome and product grid
  - About: Info about the app
  - Contact: Company contact details

## Folder Structure
- src/components/ - Header, ProductGrid, etc.
- src/pages/ - Home, About, Contact
- src/theme/ - Theme context and definitions
- src/api/ - API calls (if needed)

## Customization
- Edit theme definitions in src/theme/index.ts
- Add more pages/components as needed