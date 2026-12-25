# Nandhana Priya S: portfolio

React, Vite, Tailwind CSS and Lucide React.

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Before you deploy

1. **Project repositories.** In `src/data/portfolio.js`, set `repo` on each project to its GitHub URL.
   While it is `null`, the card links to the GitHub profile instead.
2. **Contact form.** Create a form at [Formspree](https://formspree.io) and put its endpoint in `.env` as
   `VITE_FORM_ENDPOINT`. Until then, the form opens the visitor's email app with the message filled in, and
   never claims it was sent.
3. **Link previews.** Put the deployed address in `.env` as `VITE_SITE_URL`.
4. **Resume.** The download is `public/Nandhana_Priya_S_Resume.pdf`. Replace that file to update it. It includes a
   phone number, which will be public once the site is live.

## Deploy

Vercel or Netlify: import the repository. Build command `npm run build`, output folder `dist`.
Set the two variables above in the host's environment settings, or commit `.env` (neither value is secret).

## Structure

```
src/
  data/portfolio.js      all text, links, projects and certificates
  components/layout/     navigation bar and footer
  components/sections/   one component per section, plus the hero map and project art
  components/ui/         buttons, tags, dialog, icons
  hooks/                 active section tracking
  styles/index.css       color tokens, fonts, base styles
public/                  portrait, resume, certificate images, favicon, social image
```
