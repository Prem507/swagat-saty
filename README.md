# Swagat Stay – Landing Page

A fully responsive React + Tailwind CSS landing page built for the Avora Brands Round 2 Assignment (AVORA-FSD-R2-001).

## 🛠 Tech Stack

- **React 18** – Component-based architecture (bonus points ✅)
- **Tailwind CSS** – Utility-first responsive styling
- **Lucide React** – Lightweight icon library
- **Vercel** – Live deployment

## 📁 Project Structure

```
swagat-stay/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Sticky nav with mobile hamburger menu
│   │   ├── Hero.jsx         # Full-bleed hero with booking form
│   │   ├── Features.jsx     # Amenities/why choose us grid
│   │   ├── Rooms.jsx        # Room cards with pricing
│   │   ├── Testimonials.jsx # Sliding testimonial carousel
│   │   ├── Gallery.jsx      # Masonry image grid with lightbox
│   │   ├── CTA.jsx          # Call to action section
│   │   └── Footer.jsx       # Full footer with links
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── package.json
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

## ✅ Features Implemented

- **Pixel-perfect responsive design** – Mobile, tablet, desktop breakpoints
- **Sticky navigation** – Transparent to solid on scroll, mobile hamburger menu
- **Hero section** – Full-bleed background, animated headline, booking form
- **Scroll animations** – Intersection Observer-based reveal animations
- **Room cards** – With pricing, features, hover effects
- **Testimonial carousel** – Auto-sliding with navigation controls
- **Gallery** – Masonry grid with lightbox (click to enlarge)
- **CTA section** – Bold call to action with contact info
- **Full footer** – Links, social icons, contact details
- **SEO meta tags** – Open Graph tags included
- **Performance** – Lazy loading images, optimized assets

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary (Deep Teal) | `#1B4D5C` |
| Accent (Gold) | `#C9943A` |
| Background (Cream) | `#FAF7F2` |
| Text (Charcoal) | `#2C2C2C` |
| Display Font | Playfair Display |
| Body Font | Inter |

## 📝 Approach

Built as a component-based React application with Tailwind CSS for rapid, consistent styling. Scroll-reveal animations use the native IntersectionObserver API (no external library) for performance. The design system uses a warm teal + gold palette inspired by Indian hospitality aesthetics — trustworthy, warm, and premium without being cold or corporate.

---

Built by Prem Chandh | Avora Brands FSD Internship – Round 2
