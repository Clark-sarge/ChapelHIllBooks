# Chapel Hill Bookkeeping

Professional bookkeeping services website for small businesses across the United States.

- **Live Website:** [https://chapelhillbooks.com](https://chapelhillbooks.com)
- **GitHub Repository:** [https://github.com/Clark-sarge/ChapelHIllBooks](https://github.com/Clark-sarge/ChapelHIllBooks)

## Overview

Chapel Hill Bookkeeping is a single-page marketing website built with React, TypeScript, Tailwind CSS, and Vite. It features service offerings, company details, an FAQ section with structured data (JSON-LD), and a contact section.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Wouter, TanStack Query
- **Styling & UI:** Tailwind CSS, shadcn/ui (Radix UI primitives), Lucide Icons
- **Hosting & CI/CD:** GitHub Pages deployed automatically via GitHub Actions (`.github/workflows/deploy.yml`)
- **Domain & DNS:** Custom domain (`chapelhillbooks.com` & `www.chapelhillbooks.com`) managed on Namecheap with GitHub Pages Let's Encrypt HTTPS enforced

## Migration & Deployment Progress

- [x] **Migrated Repository to GitHub:** Moved project files and commit history from local Replit workspace (`C:\Users\csarge\replProjects\ChapelHillBooks`) to `https://github.com/Clark-sarge/ChapelHIllBooks`.
- [x] **Configured GitHub Pages & Automated Builds:** Added `.github/workflows/deploy.yml` to automatically build the Vite static site (`dist/public`) and deploy to GitHub Pages on every push to `main`.
- [x] **Connected Custom Domain (`chapelhillbooks.com`):**
  - Added `client/public/CNAME` for `chapelhillbooks.com`.
  - Updated Namecheap DNS `A` records (`@` -> `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `CNAME` record (`www` -> `clark-sarge.github.io.`), while preserving existing Namecheap Private Email `MX` records.
  - Provisioned SSL certificate and enabled **Enforce HTTPS** on GitHub Pages.

## Future Tasks

- [ ] **Connect Contact Form via Web3Forms:**
  - Generate a Web3Forms Access Key for `info@chapelhillbooks.com` at [https://web3forms.com](https://web3forms.com).
  - Update `client/src/components/ContactSection.tsx` to submit form data (`name`, `email`, `phone`, `businessType`, `message`, plus honeypot spam check) to `https://api.web3forms.com/submit` instead of the legacy Express `/api/contact` endpoint.
  - Test and verify email delivery on the live site (`https://chapelhillbooks.com`).

## Local Development

```bash
npm install
npx vite
```

To build the static production bundle locally:

```bash
npx vite build
```
