# 🛠️ Oswimsport Academy Website — Maintenance & Updates Guide

This document provides comprehensive instructions for maintaining and updating the Oswimsport Academy website. It is designed for both technical developers and non-technical administrators.

---

## 📋 Table of Contents

1. [Quick Reference](#quick-reference)
2. [Content Updates](#content-updates)
3. [Image Management](#image-management)
4. [SEO Updates](#seo-updates)
5. [Adding New Pages](#adding-new-pages)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)
8. [Emergency Procedures](#emergency-procedures)
9. [Regular Maintenance Checklist](#regular-maintenance-checklist)

---

## 🚀 Quick Reference

### Essential Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for TypeScript errors
npx tsc --noEmit
```

### Key Files for Content Updates

| What to Update | File Location |
|----------------|---------------|
| Business info (phone, email, hours) | `src/data/academyInfo.ts` |
| Coach profile & bio | `src/data/coachData.ts` |
| Swimming programs | `src/data/programsData.ts` |
| Customer reviews | `src/data/reviewsData.ts` |
| Gallery images | `src/data/galleryData.ts` |
| FAQs | `src/data/faqData.ts` |
| Page SEO meta tags | `src/data/seoData.ts` |
| Navigation menu | `src/data/navigationData.ts` |

---

## 📝 Content Updates

### Updating Business Information

**File:** `src/data/academyInfo.ts`

```typescript
// Example: Updating phone number
export const academyInfo = {
  name: "Oswimsport Academy",
  phone: "0812 010 0634",        // ← Update here
  whatsapp: "+234 812 010 0634", // ← Update here
  email: "info@oswimsportacademy.com",
  // ...
};
```

**Common updates:**
- Phone numbers
- Email address
- Operating hours
- Address
- Social media links

After updating, run `npm run build` to verify no errors.

---

### Updating Coach Information

**File:** `src/data/coachData.ts`

Update Coach Olumide's:
- Biography
- Credentials
- Years of experience
- Teaching philosophy quote
- Profile image reference

```typescript
export const coachData = {
  name: "Olumide Friday Idowu",
  title: "Founder & Head Swimming Instructor",
  experience: "15+ years",  // ← Update as needed
  bio: [
    "First paragraph of bio...",
    "Second paragraph of bio...",
  ],
  credentials: [
    "Certified Swimming Instructor",
    "15+ Years Professional Experience",
    // Add new credentials here
  ],
  quote: "Every person can learn to swim...",
  // ...
};
```

---

### Updating Swimming Programs

**File:** `src/data/programsData.ts`

Each program has this structure:

```typescript
{
  id: "kids-swimming",
  name: "Kids Swimming",
  slug: "kids-swimming",
  shortDescription: "Early water confidence...",
  fullDescription: "Full detailed description...",
  duration: "8-16 sessions",
  ageGroup: "Ages 4-12",
  level: "Beginner to Intermediate",
  features: [
    "Water confidence & comfort",
    "Floating & gliding",
    // Add/remove features
  ],
  image: "/images/programs/program-kids.jpg",
  badges: ["For Kids"],
  popular: true,
}
```

**To add a new program:**
1. Add new object to the `programsData` array
2. Create corresponding image in `public/images/programs/`
3. The program will automatically appear on the Programs page

**To modify pricing/sessions:**
Update the `duration` field or add a `priceRange` field if displaying prices.

---

### Updating Customer Reviews

**File:** `src/data/reviewsData.ts`

```typescript
export const reviewsData = [
  {
    id: 1,
    name: "Customer Name",
    rating: 5,
    text: "Review text here...",
    isLocalGuide: false,
    date: "2024-01",
    avatar: "/images/testimonials/reviewer-1.jpg",
  },
  // Add more reviews...
];
```

**Best practices:**
- Use real reviews from Google
- Include the reviewer's name (get permission if possible)
- Keep reviews that mention Coach Olumide by name
- Update periodically as new reviews come in

---

### Updating FAQs

**File:** `src/data/faqData.ts`

```typescript
export const faqData = [
  {
    id: 1,
    question: "What ages do you teach?",
    answer: "We teach students from age 4 to seniors...",
  },
  // Add more FAQs...
];
```

**Tips:**
- Add FAQs based on common customer questions
- Keep answers concise but informative
- FAQs are used for JSON-LD structured data (SEO benefit)

---

### Updating Gallery Images

**File:** `src/data/galleryData.ts`

```typescript
export const galleryData = [
  {
    id: 1,
    src: "/images/gallery/gallery-1.jpg",
    alt: "Coach Olumide teaching a young swimmer",
    category: "coaching",
  },
  // Add more images...
];
```

**Categories available:**
- `coaching` — Coach teaching
- `kids` — Children swimming
- `adults` — Adult learners
- `pool` — Pool facility
- `aquagym` — Water fitness
- `group` — Group classes

**To add new images:**
1. Add image file to `public/images/gallery/`
2. Add entry to `galleryData` array
3. Use descriptive alt text for SEO

---

## 🖼️ Image Management

### Image Locations

| Image Type | Folder | Dimensions |
|------------|--------|------------|
| Logo files | `public/images/logo/` | Various |
| Hero images | `public/images/hero/` | 1920x1080 |
| Coach photos | `public/images/coach/` | 600x800 or 800x600 |
| Program images | `public/images/programs/` | 800x600 |
| Facility photos | `public/images/facilities/` | 800x600 |
| Gallery images | `public/images/gallery/` | 800x800 |
| Reviewer avatars | `public/images/testimonials/` | 100x100 |

### Replacing Images

1. **Prepare the new image:**
   - Optimize for web (compress using TinyPNG or Squoosh)
   - Match the required dimensions
   - Use the same filename as the existing image

2. **Replace the file:**
   - Navigate to the appropriate folder
   - Delete old image
   - Upload new image with exact same filename

3. **Clear browser cache:**
   - Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
   - Or rename image and update references in code

### Adding New Images

1. Add image to appropriate folder in `public/images/`
2. Update the relevant data file to reference the new image
3. Use descriptive, SEO-friendly filenames (e.g., `coach-olumide-teaching-kids.jpg`)

### Image Optimization Best Practices

- **Format:** Use JPG for photos, PNG for graphics with transparency, WebP for best compression
- **File size:** Keep under 200KB for most images, under 500KB for hero images
- **Dimensions:** Don't upload larger than needed
- **Alt text:** Always provide descriptive alt text in the code

---

## 🔍 SEO Updates

### Updating Page Meta Tags

**File:** `src/data/seoData.ts`

```typescript
export const seoData = {
  home: {
    title: "Oswimsport Academy | Professional Swimming Lessons in Lekki, Lagos",
    description: "Learn to swim with Lagos's top-rated swimming academy...",
    keywords: "swimming lessons Lagos, learn to swim Lekki...",
  },
  programs: {
    title: "Swimming Programs | Oswimsport Academy",
    description: "...",
    keywords: "...",
  },
  // Other pages...
};
```

### Updating Structured Data

**File:** `index.html`

The JSON-LD structured data is in the `<head>` section. Update:
- Business name/address
- Phone number
- Opening hours
- Rating (update as Google rating changes)
- Review count

```json
{
  "@type": "SportsActivityLocation",
  "name": "Oswimsport Academy",
  "aggregateRating": {
    "ratingValue": "4.9",  // ← Update as needed
    "reviewCount": "64"     // ← Update as reviews increase
  }
}
```

### Updating Sitemap

**File:** `public/sitemap.xml`

Update `<lastmod>` dates when pages are significantly updated:

```xml
<url>
  <loc>https://www.oswimsportacademy.com/</loc>
  <lastmod>2024-01-15</lastmod>  <!-- Update this date -->
  <priority>1.0</priority>
</url>
```

---

## ➕ Adding New Pages

### Step-by-Step Guide

1. **Create the page component:**

   ```typescript
   // src/pages/NewPage.tsx
   import { Helmet } from 'react-helmet-async';
   import { MainLayout } from '../components/layout/MainLayout';
   import { PageHeader } from '../components/layout/PageHeader';

   export default function NewPage() {
     return (
       <MainLayout>
         <Helmet>
           <title>Page Title | Oswimsport Academy</title>
           <meta name="description" content="..." />
         </Helmet>
         <PageHeader
           title="Page Title"
           subtitle="Page subtitle"
           backgroundImage="/images/hero/hero-pool.jpg"
         />
         {/* Page content */}
       </MainLayout>
     );
   }
   ```

2. **Add route in App.tsx:**

   ```typescript
   const NewPage = lazy(() => import('./pages/NewPage'));

   // In Routes:
   <Route path="/new-page" element={<NewPage />} />
   ```

3. **Add to navigation (if needed):**

   ```typescript
   // src/data/navigationData.ts
   export const navigationData = [
     // ... existing items
     { name: "New Page", path: "/new-page" },
   ];
   ```

4. **Add SEO data:**

   ```typescript
   // src/data/seoData.ts
   newPage: {
     title: "...",
     description: "...",
     keywords: "...",
   },
   ```

5. **Update sitemap:**

   ```xml
   <url>
     <loc>https://www.oswimsportacademy.com/new-page</loc>
     <lastmod>2024-01-15</lastmod>
     <priority>0.7</priority>
   </url>
   ```

---

## 🚀 Deployment

### Deploying to Vercel

1. Push changes to GitHub
2. Vercel auto-deploys on push (if connected)
3. Or manually trigger deploy in Vercel Dashboard

### Deploying to Netlify

1. Push changes to GitHub
2. Netlify auto-deploys on push (if connected)
3. Or drag & drop `dist/` folder to Netlify

### Manual Deployment

```bash
# Build the project
npm run build

# Contents of dist/ are ready to upload
```

Upload `dist/` folder contents to your web server.

---

## 🔧 Troubleshooting

### Common Issues

**"Module not found" error:**
```bash
# Check for missing dependencies
npm install
```

**Build fails with TypeScript errors:**
```bash
# Check specific errors
npx tsc --noEmit

# Fix type issues in the reported files
```

**Styles not appearing correctly:**
- Clear browser cache
- Check Tailwind class names are valid
- Run `npm run build` to regenerate styles

**Images not loading:**
- Verify file exists in `public/images/`
- Check path starts with `/images/` (not `./images/`)
- Ensure filename matches exactly (case-sensitive)

**Forms not submitting:**
- Check browser console for errors
- Verify all required fields have values
- Check form validation rules

### Getting Help

1. Check browser developer console (F12) for errors
2. Review this documentation
3. Contact the developer: `[developer email/contact]`

---

## 🆘 Emergency Procedures

### Site is Down

1. Check hosting provider status (Vercel/Netlify status page)
2. Check domain DNS settings
3. Verify SSL certificate is valid
4. Contact hosting provider support

### Site is Showing Errors

1. Check browser console for error messages
2. Try deploying previous working version
3. Review recent changes for issues

### Rolling Back Changes

**If using Git:**
```bash
# View recent commits
git log --oneline -10

# Revert to previous commit
git revert HEAD
git push
```

**On Vercel/Netlify:**
- Go to deployments
- Click on previous successful deployment
- Click "Redeploy" or "Publish"

---

## ✅ Regular Maintenance Checklist

### Weekly
- [ ] Check WhatsApp link is working
- [ ] Test contact form submission
- [ ] Review site on mobile device

### Monthly
- [ ] Update Google review count and rating
- [ ] Add new customer reviews
- [ ] Check all images are loading
- [ ] Test all navigation links
- [ ] Review and update FAQs

### Quarterly
- [ ] Update Coach Olumide's experience years
- [ ] Review and update program information
- [ ] Check Google Search Console for issues
- [ ] Update sitemap dates
- [ ] Review SEO performance

### Annually
- [ ] Full content review and refresh
- [ ] Update copyright year in footer
- [ ] Review and update all photos
- [ ] Check for outdated information
- [ ] Performance optimization review

---

## 📊 Analytics & Monitoring

### Recommended Tools

- **Google Analytics 4** — Traffic and user behavior
- **Google Search Console** — SEO performance and issues
- **Hotjar or Microsoft Clarity** — User session recordings
- **UptimeRobot** — Uptime monitoring (free tier available)

### Adding Google Analytics

1. Get GA4 tracking ID from Google Analytics
2. Add to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 📞 Contact Information

**Website Developer:**
`[Your name and contact information]`

**Oswimsport Academy:**
- Phone: 0812 010 0634
- WhatsApp: +234 812 010 0634
- Email: info@oswimsportacademy.com

---

*Last updated: January 2024*
