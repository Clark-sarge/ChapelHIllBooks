# Chapel Hill Bookkeeping

## Overview

Chapel Hill Bookkeeping is a professional bookkeeping services website for small businesses across the United States. The application is a single-page marketing website built with React and Express, featuring service information, company details, testimonials, and a contact form. The site emphasizes trust, professionalism, and approachability to attract small business clients seeking bookkeeping services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**
- React 18 with TypeScript for type safety and modern component development
- Vite as the build tool for fast development and optimized production builds
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and API communication

**UI Framework**
- Shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with a custom design system
- CSS variables for theming with support for light/dark modes
- Custom design guidelines emphasizing professional credibility with approachable warmth

**Component Structure**
- Single-page application with section-based components (Hero, Services, About, Contact, etc.)
- Reusable UI components from Shadcn library
- Form handling with React Hook Form and Zod validation
- Toast notifications for user feedback

### Backend Architecture

**Server Framework**
- Express.js running on Node.js
- ESM module system throughout the codebase
- Development uses `tsx` for TypeScript execution, production uses compiled JavaScript

**API Design**
- RESTful API endpoint for contact form submission (`POST /api/contact`)
- JSON request/response format
- Request logging middleware for API routes
- Error handling with appropriate HTTP status codes

**Session Management**
- Session infrastructure exists but is minimal (MemStorage implementation)
- User schema defined but not actively used in current implementation

### Data Storage

**Database**
- PostgreSQL configured via Drizzle ORM
- Neon Serverless driver for database connectivity
- Two main tables defined in schema:
  - `users`: Basic user authentication structure (not actively used)
  - `contact_inquiries`: Stores contact form submissions

**ORM and Migrations**
- Drizzle ORM for type-safe database operations
- Drizzle Kit for schema management and migrations
- Schema definitions with Zod validation integration
- Migrations stored in `/migrations` directory

**Current State**
- Database schema is defined but storage layer uses in-memory implementation (MemStorage)
- Contact form submissions are sent via email but may not be persisted to database in current implementation

### External Dependencies

**Email Service**
- Resend API for transactional email delivery
- Contact form submissions trigger emails to `info@chapelhillbooks.com`
- Email content includes form data (name, email, phone, business type, message)
- API key configured via `RESEND_API_KEY` environment variable

**Third-Party Libraries**
- Radix UI: Accessible component primitives for UI elements
- Lucide React: Icon library
- React Icons: Additional icons (social media)
- Class Variance Authority: Utility for managing component variants
- Date-fns: Date manipulation utilities
- Embla Carousel: Carousel functionality (included but not actively used)

**Development Tools**
- Replit-specific plugins for development experience (error overlay, cartographer, dev banner)
- ESBuild for production bundling
- PostCSS with Tailwind and Autoprefixer

**Assets**
- Static images stored in `/attached_assets` directory
- Profile image and generated images for hero section
- Company logo for branding

**Configuration Requirements**
- `DATABASE_URL`: PostgreSQL connection string (required by drizzle.config.ts)
- `RESEND_API_KEY`: API key for email service
- `NODE_ENV`: Environment indicator (development/production)

### SEO Optimization

**Meta Tags**
- Comprehensive title tag with target keywords for bookkeeping services
- Meta description optimized for search engines and click-through rates
- Keywords meta tag targeting: bookkeeping services, small business bookkeeping, QuickBooks setup, financial reporting, tax preparation, monthly bookkeeping, accounts reconciliation, online bookkeeping
- Canonical URL set to https://chapelhillbooks.com
- Geo-targeting meta tags for Pennsylvania and United States
- Author and robots meta tags for proper indexing

**Social Media Optimization**
- Open Graph tags for Facebook sharing (title, description, URL, type, site name, locale)
- Twitter Card tags for Twitter/X sharing
- Note: Preview images (og:image, twitter:image) can be added later for enhanced social sharing

**Structured Data (JSON-LD)**
- Schema.org ProfessionalService markup for search engines
- Complete service catalog with all 5 services defined as structured offers
- Email and telephone (570-441-9422) contact information included
- Geographic targeting (Pennsylvania, serving United States nationwide)
- Service types and descriptions included for rich search results
- FAQPage schema with 6 questions for FAQ rich results in Google

**Search Engine Files**
- `robots.txt`: Allows all search engine crawlers with sitemap reference
- `sitemap.xml`: XML sitemap with all page sections and current timestamps
- Both files located in `client/public/` directory

**Services Count**
- 5 services currently offered (Payroll Services removed as per user request):
  1. Monthly Bookkeeping
  2. Financial Reporting
  3. Tax Preparation Support
  4. QuickBooks Setup
  5. Accounts Reconciliation

**GitHub Pages Migration & Custom Domain Setup**
- Migrated codebase from Replit/local folder to GitHub (`https://github.com/Clark-sarge/ChapelHIllBooks`).
- Configured GitHub Actions workflow (`.github/workflows/deploy.yml`) to build static frontend assets with Vite and deploy to GitHub Pages.
- Connected custom domain `https://chapelhillbooks.com` (and `www.chapelhillbooks.com`) via Namecheap DNS and enabled Enforce HTTPS on GitHub Pages.
- **Future Task:** Connect the contact form (`client/src/components/ContactSection.tsx`) to `info@chapelhillbooks.com` using Web3Forms (`https://api.web3forms.com/submit`) so submissions work on static GitHub Pages hosting.

**Recent Updates (December 10, 2025)**
- Added FAQ section with 6 questions about bookkeeping services
- Added FAQPage JSON-LD schema for Google rich results
- Enhanced service descriptions with keyword-rich, multi-sentence content
- Optimized Google Fonts - trimmed to only Inter font for better page speed
- Added lazy loading and dimensions to profile image for Core Web Vitals
- Updated H1 heading to "Small Business Bookkeeping Services Nationwide"
- Added telephone number to ProfessionalService schema
- Updated sitemap.xml with FAQ section and current timestamps

**Previous Updates (November 12, 2025)**
- Removed Payroll Services from service offerings
- Added value proposition to About section emphasizing profit optimization through actionable data
- Implemented comprehensive SEO optimization for search visibility
- Contact form fully functional with Resend email integration verified