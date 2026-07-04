# ODM Software Solutions Website Rebuild

> Project Requirements Specification (v1.0)

## Overview
This document defines the complete rebuild of the official ODM Software Solutions website.

## Goals
- Modern, responsive, SEO-friendly website
- Subscription-based software sales
- Scalable architecture
- Clean codebase

## Branding
- Primary colors: Dark Blue & White
- Use uploaded ODM logo
- Modern agency-style UI with animations

## Pages
### Home
- Hero
- Company intro
- Services
- Featured Products
- Testimonials
- CTA
- Footer

### About
- Story
- Mission
- Vision
- Values
- Why ODM

### Services
- AI Automation
- AI Integration
- Web Development
- Mobile Apps
- Facebook Ads

Each service includes description, benefits, process and technologies.

### Products
Initial product:
- ODM QIT

Includes:
- Image
- Features
- Pricing
- Subscription
- Dedicated details page

### ODM QYT Page
- Full description
- Screenshots placeholders
- Installation guide
- User guide
- FAQ
- Windows Download
- Mac Download (Beta)

### Blog
Recommended:
- Next.js + MDX + Content Collections (best simplicity, SEO and Git based editing)
-                 User
                   │
                   ▼
        Next.js Frontend (React)
                   │
         ┌─────────┼─────────┐
         ▼         ▼         ▼
   Supabase     Stripe    Future FastAPI(if neeeded)
(Auth + DB)   (Payments)   (AI Services)

### Contact
- Email placeholder
- Phone: +93-140-692-389
- Contact form
- Map placeholder
- Business hours
- Social links

## Authentication
- Google OAuth
- Email/Password
- Better Auth or Clerk (recommended)

## Payments
Recommendation:
- Stripe Billing (subscriptions)
- Monthly renewal
- Automatic expiration

## Backend
Recommended:
- Supabase
- PostgreSQL
- Row Level Security
- Storage
- Auth

## Technology Stack
Frontend:
- Next.js
- React
- Tailwind CSS
- Framer Motion

Backend:
- Supabase

Database:
- PostgreSQL

Payments:
- Stripe

Hosting:
- Vercel

Storage:
- Supabase Storage

State:
- Zustand + TanStack Query

Forms:
- React Hook Form + Zod

## Folder Structure

```text
app/
components/
features/
lib/
hooks/
services/
types/
public/
docs/
```

## Coding Standards
- Feature-based architecture
- Reusable components
- TypeScript
- ESLint
- Prettier
- Clean Architecture
- Explain purpose before generating code

## Documentation
Include:
- Stack
- Folder Structure
- API Flow
- Auth Flow
- Payment Flow
- Deployment
- Security
- Logging
- Debugging

## Diagrams
- System Architecture
- Frontend
- Backend
- Auth Flow
- Payment Flow
- Database ERD
- Deployment
- User Journey
- Component Flow

## Future Scaling
- Admin Dashboard
- CRM
- Notifications
- AI Integrations
- Analytics
- Internationalization
- Multi-payment gateways

## Recommendations
- Add admin panel
- Email verification
- Password reset
- Rate limiting
- CAPTCHA
- Image optimization
- Sitemap
- Robots.txt
- Structured SEO
- Monitoring (Sentry)
- Analytics
- CI/CD GitHub Actions

## Questions Before Development
1. Final company email?
2. Social media URLs?
3. Stripe account ready?
4. Domain name?
5. Download URLs?
6. Product screenshots?
7. Privacy Policy?
8. Terms of Service?
9. Refund policy?
10. Need Admin Dashboard in Phase 1?


## 
- in backend there should be a proper structure where we have all of the details of buying and purchase of the software.