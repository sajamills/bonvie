# Bon Vie Home Builders — Website Template

A modern, production-ready Next.js website built for Bon Vie Home Builders. 
Deployable to Vercel in under 5 minutes.

---

## Stack
- **Framework**: Next.js 14 (Pages Router)
- **Styling**: CSS Modules + Global CSS
- **Fonts**: Cormorant Garamond + DM Sans (Google Fonts)
- **Hosting**: Vercel (recommended)

---

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)
```bash
npm install -g vercel
cd bonvie
npm install
vercel
```
Follow the prompts. Your site will be live in ~2 minutes.

### Option 2 — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. Framework preset: **Next.js** (auto-detected)
4. Click Deploy — done

---

## Customization Checklist

### Content (pages/index.js + components/)
- [ ] Replace placeholder testimonials with real client quotes
- [ ] Add real floor plan names, sqft, and bedroom counts in `FloorPlans.js`
- [ ] Update contact details if phone/address changes

### Images (public/)
- [ ] Add `hero-bg.jpg` — exterior home photo for hero background (1920×1080 min)
- [ ] Add floor plan images to `public/plans/` and reference in `FloorPlans.js`
- [ ] Add `favicon.ico` or replace with SVG favicon

### Lead Form (components/Contact.js)
The form currently prevents default on submit. To wire it to email delivery:

**Option A — Formspree (easiest, free tier)**
```js
// In Contact.js handleSubmit:
await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form)
})
```
Sign up at formspree.io, create a form, paste your ID.

**Option B — Next.js API Route + Resend**
Create `pages/api/contact.js` and use the Resend SDK to send to your inbox.

### SEO
- Update meta description in `pages/index.js` and `pages/_document.js`
- Add real OG image to `public/og-image.jpg` and reference in `<Head>`
- Consider adding `next-sitemap` package for automatic sitemap generation

---

## Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Build & Preview
```bash
npm run build
npm start
```

---

## Color Tokens (styles/globals.css)
| Variable       | Value     | Use              |
|----------------|-----------|------------------|
| `--cream`      | `#F5F0E8` | Page background  |
| `--green`      | `#2C3E2D` | Primary brand    |
| `--gold`       | `#B8973A` | Accents, labels  |
| `--charcoal`   | `#1A1A18` | Footer           |

---

Built by Sam Miller · 501-680-5793
