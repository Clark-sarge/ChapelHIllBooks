# Chapel Hill Bookkeeping - Design Guidelines

## Design Approach
**Selected Approach:** Hybrid (Professional Service + Modern Web)
Drawing inspiration from Bench, FreshBooks, and modern professional service websites that balance trust with approachability. The design emphasizes clarity, professionalism, and local business authenticity while remaining modern and user-friendly.

**Key Design Principles:**
- Professional credibility through clean, organized layouts
- Approachable warmth suitable for small business clients
- Clear service communication with emphasis on value
- Trust-building through transparency and expertise demonstration

## Typography

**Primary Font:** Inter (Google Fonts)
- Headings: 600-700 weight
- Body: 400-500 weight
- Professional, highly readable, modern without being trendy

**Type Scale:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-semibold
- Section Headers: text-3xl md:text-4xl lg:text-5xl, font-semibold
- Subsection Headers: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Small Text/Captions: text-sm

## Layout System

**Spacing Primitives:** Tailwind units of 4, 8, 12, 16, 20, 24
- Component padding: p-4, p-8
- Section padding: py-12 md:py-20 lg:py-24
- Element margins: mb-8, mb-12, mb-16
- Grid gaps: gap-8, gap-12

**Container Strategy:**
- Full-width sections with inner max-w-7xl mx-auto px-4 md:px-8
- Content sections: max-w-6xl
- Text-heavy content: max-w-4xl

**Grid Layouts:**
- Services: 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Benefits/Features: 2-column (grid-cols-1 lg:grid-cols-2)
- Single column for detailed content

## Component Library

### Navigation
- Sticky header with Chapel Hill Bookkeeping logo/name left-aligned
- Desktop: horizontal menu (Home, Services, About, Contact)
- Mobile: hamburger menu with slide-in drawer
- CTA button: "Get Free Consultation" prominently placed
- Clean, minimal with subtle shadow on scroll

### Hero Section
- Full-width hero with professional business imagery (80-90vh)
- Background: Image showing organized office, calculator, or professional workspace (blurred slightly for text legibility)
- Centered content overlay with:
  - Business name and tagline
  - Value proposition headline
  - Brief description (1-2 sentences)
  - Primary CTA: "Schedule Consultation"
  - Secondary CTA: "View Our Services"
  - Buttons with backdrop-blur-sm for visibility over image

### Services Section
- 3-column grid featuring 6-9 service offerings
- Each card includes:
  - Icon (Heroicons - use calculator, document-chart-bar, currency-dollar, etc.)
  - Service name (e.g., "Monthly Bookkeeping", "Financial Reporting", "Tax Prep Support")
  - 2-3 sentence description
- Cards with subtle hover elevation
- Organized, scannable layout

### Why Choose Us Section
- 2-column layout alternating text and supporting visuals/icons
- 4-6 key differentiators:
  - Local expertise (Chapel Hill focus)
  - Years of experience
  - Personalized service
  - Affordable pricing
  - QuickBooks certified
  - Fast turnaround
- Each benefit with icon and detailed explanation

### Process/How It Works Section
- 3-4 step timeline or progression
- Numbered steps showing client journey:
  1. Free Consultation
  2. Customized Plan
  3. Ongoing Support
  4. Peace of Mind
- Visual flow indicators (arrows or connecting lines)

### Social Proof Section
- 2-3 column testimonial cards
- Each includes client quote, name, business type
- Simple, trustworthy presentation
- Optional: logos of software/tools used (QuickBooks, Excel, etc.)

### About Section
- 2-column layout: personal photo + credentials/story
- Owner introduction with:
  - Professional background
  - Certifications/credentials
  - Community involvement in Chapel Hill
  - Personal approach to bookkeeping
- Builds personal connection and trust

### Contact Section
- 2-column split layout
- Left: Contact form with fields:
  - Name, Email, Phone, Business Type
  - Message/Services Needed (textarea)
  - Submit button
- Right: Contact information:
  - Phone number
  - Email address
  - Business hours
  - Chapel Hill location/service area
  - Optional: Simple map or location indicator

### Footer
- Multi-column layout with:
  - Business name and brief tagline
  - Quick links (Services, About, Privacy Policy)
  - Contact info (phone, email)
  - Social media links (LinkedIn, Facebook if applicable)
  - "Proudly serving Chapel Hill and surrounding areas"
  - Copyright notice
- Professional, comprehensive

## Images

**Hero Image:** Professional office environment or organized financial workspace with warm, natural lighting. Should convey competence and approachability. High-quality stock image showing calculator, organized documents, or professional at work.

**About Section:** Professional headshot or office photo showing the owner in a business casual setting, conveying approachability and expertise.

**Service Icons:** Use Heroicons library (calculator, document-text, chart-bar, currency-dollar, clipboard-document-check, briefcase)

**Supporting Imagery:** Minimal decorative elements; rely on clean layouts and typography hierarchy rather than excessive graphics.

## Animations

**Minimal, purposeful only:**
- Smooth scroll behavior
- Subtle fade-in on scroll for section headers (use Intersection Observer)
- Card hover elevation (translate-y-1)
- Navigation shadow on scroll
- No complex animations or transitions

## Accessibility & Quality Standards

- High contrast text throughout
- Clear focus states on all interactive elements
- Semantic HTML structure
- Proper heading hierarchy (h1 → h6)
- Form labels and ARIA attributes
- Keyboard navigation support
- Mobile-first responsive design with tested breakpoints