# 🏊 Oswimsport Academy — Official Website

![Oswimsport Academy](public/images/logo/oswimsport-og.jpg)

## Overview

Professional website for **Oswimsport Academy** — Lagos's top-rated swimming school with a **4.9★ rating from 64 Google reviews**. Led by Coach Olumide Friday Idowu with 15+ years of experience, the academy offers professional swimming lessons for children, teens, adults, and special needs learners.

**Location:** Pelican International Hotel, Chevyview Estate, Chevron Drive, Lekki, Lagos, Nigeria

Built with React + Vite + Tailwind CSS + TypeScript for optimal performance, SEO, and user experience.

---

## 🌐 Live Demo

`[Your deployed URL here]`

---

## 📸 Screenshots

| Home Page | Programs Page | About Page |
|-----------|---------------|------------|
| ![Home](screenshots/home.png) | ![Programs](screenshots/programs.png) | ![About](screenshots/about.png) |

| Gallery Page | Schedule Page | Contact Page |
|--------------|---------------|--------------|
| ![Gallery](screenshots/gallery.png) | ![Schedule](screenshots/schedule.png) | ![Contact](screenshots/contact.png) |

> **Note:** Add screenshots to a `screenshots/` folder after deployment.

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.x | UI framework |
| Vite | 5.4.x | Build tool & dev server |
| TypeScript | 5.6.x | Type safety |
| Tailwind CSS | 3.4.x | Utility-first styling |
| React Router | 6.28.x | Client-side routing |
| Framer Motion | 11.x | Animations |
| React Helmet Async | 2.x | SEO meta management |
| Embla Carousel | 8.x | Testimonial/image carousels |
| React Hook Form | 7.x | Form handling & validation |
| React Hot Toast | 2.x | Toast notifications |
| React Icons | 5.x | Icon library |
| React Intersection Observer | 9.x | Scroll-triggered animations |

---

## 📋 Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher (or yarn/pnpm)

---

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone [repo-url]
cd oswimsport-academy

# Install dependencies
npm install

# Start development server
npm run dev
```

The development server will start at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |

### Production Build

```bash
# Create optimized production build
npm run build

# Preview the production build
npm run preview
```

The production build will be output to the `dist/` directory, ready for deployment.

---

## 📁 Project Structure

```
oswimsport-academy/
├── public/
│   ├── images/                    # All website images
│   │   ├── logo/                  # Logo files
│   │   ├── hero/                  # Hero section images
│   │   ├── coach/                 # Coach Olumide photos
│   │   ├── programs/              # Program images
│   │   ├── facilities/            # Pool facility photos
│   │   ├── gallery/               # Gallery images
│   │   ├── testimonials/          # Reviewer avatars
│   │   ├── icons/                 # SVG icons/decorations
│   │   └── patterns/              # Background patterns
│   ├── manifest.json              # PWA manifest
│   ├── robots.txt                 # Search engine directives
│   ├── sitemap.xml                # XML sitemap for SEO
│   └── _redirects                 # Netlify redirects
│
├── src/
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, MainLayout, PageHeader
│   │   ├── ui/                    # Reusable UI components
│   │   ├── home/                  # Home page sections
│   │   ├── programs/              # Programs page components
│   │   ├── about/                 # About page components
│   │   ├── gallery/               # Gallery page components
│   │   ├── schedule/              # Schedule/booking components
│   │   └── contact/               # Contact page components
│   │
│   ├── pages/                     # Page components
│   │   ├── HomePage.tsx
│   │   ├── ProgramsPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── GalleryPage.tsx
│   │   ├── SchedulePage.tsx
│   │   ├── ContactPage.tsx
│   │   └── NotFoundPage.tsx
│   │
│   ├── data/                      # Static data files
│   │   ├── academyInfo.ts         # Business information
│   │   ├── coachData.ts           # Coach profile data
│   │   ├── programsData.ts        # Swimming programs
│   │   ├── reviewsData.ts         # Customer reviews
│   │   ├── galleryData.ts         # Gallery images
│   │   ├── faqData.ts             # FAQ content
│   │   ├── navigationData.ts      # Navigation links
│   │   └── seoData.ts             # SEO meta for each page
│   │
│   ├── hooks/                     # Custom React hooks
│   │   ├── useScrollPosition.ts
│   │   ├── useCountUp.ts
│   │   └── useMediaQuery.ts
│   │
│   ├── utils/                     # Utility functions
│   │   ├── cn.ts                  # Tailwind class merger
│   │   └── formatCurrency.ts
│   │
│   ├── types/                     # TypeScript types
│   │   └── index.ts
│   │
│   ├── App.tsx                    # Main app with routing
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles + Tailwind
│
├── index.html                     # HTML template with SEO
├── tailwind.config.js             # Tailwind configuration
├── vite.config.ts                 # Vite configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Dependencies & scripts
├── .env.example                   # Environment variables template
├── .gitignore                     # Git ignore rules
├── .prettierrc                    # Code formatting rules
├── .nvmrc                         # Node version specification
├── vercel.json                    # Vercel deployment config
├── README.md                      # This file
├── CHANGELOG.md                   # Version history
└── maintenance-and-updates-web.md # Maintenance guide
```

---

## 🎨 Design System

### Brand Colors

| Color | Hex | Tailwind Class | Usage |
|-------|-----|----------------|-------|
| Ocean | `#0C4A6E` | `ocean` | Primary brand color |
| Ocean Dark | `#082F49` | `ocean-dark` | Headers, footer |
| Cyan | `#06B6D4` | `cyan` | CTAs, accents |
| Cyan Light | `#22D3EE` | `cyan-light` | Hover states |
| Amber | `#F59E0B` | `amber` | Highlights, badges |
| Wave | `#E0F2FE` | `wave` | Light backgrounds |
| Cloud | `#F8FAFC` | `cloud` | Page backgrounds |
| Charcoal | `#0F172A` | `charcoal` | Text |

### Typography

| Font | Usage | Google Fonts |
|------|-------|--------------|
| Outfit | Headings, hero text | `font-outfit` |
| Inter | Body text | `font-inter` |
| Caveat | Handwritten labels | `font-caveat` |

### Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, programs preview, coach intro, testimonials, CTA |
| Programs | `/programs` | All 8 programs with details, package comparison |
| About | `/about` | Academy story, Coach Olumide profile, philosophy |
| Gallery | `/gallery` | Filterable image gallery with lightbox |
| Schedule | `/schedule` | Booking form, WhatsApp booking, schedule info |
| Contact | `/contact` | Contact form, map, FAQs, areas served |
| 404 | `*` | Branded not found page |

---

## 🔍 SEO Features

- ✅ Dynamic meta tags via React Helmet Async
- ✅ Structured data (JSON-LD) for LocalBusiness, Person, FAQ
- ✅ Open Graph and Twitter Card meta tags
- ✅ XML Sitemap (`/sitemap.xml`)
- ✅ Robots.txt (`/robots.txt`)
- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy (H1 → H6)
- ✅ Image alt attributes
- ✅ Canonical URLs
- ✅ Geographic meta tags for local SEO

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel Dashboard
3. Vercel auto-detects Vite configuration
4. Deploy!

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Netlify

1. Push code to GitHub
2. Connect repository in Netlify Dashboard
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

The `public/_redirects` file handles SPA routing automatically.

### Manual Deployment

```bash
# Build the project
npm run build

# Upload contents of dist/ to your web server
```

Ensure your server is configured for SPA routing (redirect all routes to `index.html`).

---

## 🖼️ Image Management

All images are stored in `public/images/`. See `public/images/IMAGE-INDEX.md` for a complete inventory of required images with dimensions and descriptions.

**Image Optimization Checklist:**
- [ ] Compress all images (TinyPNG, Squoosh)
- [ ] Use WebP format where possible
- [ ] Ensure proper dimensions (don't upload oversized images)
- [ ] Add descriptive filenames
- [ ] Include alt text in code

---

## 📱 WhatsApp Integration

The primary booking channel is WhatsApp. The pre-filled message format:

```
https://wa.me/2348120100634?text=Hello%20Oswimsport%20Academy!%20I'd%20like%20to%20book%20swimming%20lessons.
```

Update the phone number in `src/data/academyInfo.ts` if needed.

---

## ✏️ Content Updates

### Updating Business Information
Edit `src/data/academyInfo.ts` for:
- Phone numbers
- Email address
- Operating hours
- Address
- Social media links

### Updating Programs
Edit `src/data/programsData.ts` to modify:
- Program names and descriptions
- Pricing (if displayed)
- Session counts
- Features

### Updating Reviews
Edit `src/data/reviewsData.ts` to add/modify testimonials.

### Updating FAQs
Edit `src/data/faqData.ts` to add/modify FAQ content.

### Updating Images
Replace files in `public/images/` maintaining the same filenames.

See `maintenance-and-updates-web.md` for detailed instructions.

---

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Build configuration, aliases, optimizations |
| `tailwind.config.js` | Theme colors, fonts, animations |
| `tsconfig.json` | TypeScript compiler options |
| `.prettierrc` | Code formatting rules |
| `.nvmrc` | Node.js version specification |
| `vercel.json` | Vercel deployment settings |
| `public/_redirects` | Netlify SPA routing |

---

## 🐛 Troubleshooting

### Common Issues

**Build fails with TypeScript errors:**
```bash
# Check for type errors
npx tsc --noEmit
```

**Styles not applying:**
```bash
# Rebuild Tailwind
npm run build
```

**Images not loading:**
- Verify image paths start with `/images/`
- Check file exists in `public/images/`
- Ensure correct file extension (case-sensitive)

**Routing issues in production:**
- Ensure `_redirects` (Netlify) or `vercel.json` is properly configured
- Check server SPA routing configuration

---

## 📞 Support

**Academy Contact:**
- 📞 Phone: 0812 010 0634
- 💬 WhatsApp: +234 812 010 0634
- 📧 Email: info@oswimsportacademy.com
- 📍 Location: Pelican International Hotel, Chevron Drive, Lekki, Lagos

**Developer Contact:**
`[Your contact information here]`

---

## 📜 License

This project is proprietary software developed for Oswimsport Academy. All rights reserved.

---

## 🙏 Acknowledgments

- **Coach Olumide Friday Idowu** — Founder & Head Coach
- **Oswimsport Academy** — For trusting us with their digital presence
- **64 Happy Swimmers** — Whose reviews inspired this design

---

**Built with 💙 for Oswimsport Academy — "Dive Into Confidence"**
