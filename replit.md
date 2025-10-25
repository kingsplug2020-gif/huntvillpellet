# Huntsville Pellets LLC - Wholesale Biomass Fuel Supplier

## Overview

Huntsville Pellets LLC is a professional B2B wholesale biomass fuel supplier website serving global customers. The platform showcases seven biomass fuel products (wood pellets, wood shavings, charcoal, wood briquettes, firewood, wood chips, and sawdust) with features for quote requests, contact submissions, and newsletter subscriptions. The application emphasizes professional credibility, clear product information, and efficient B2B workflows for bulk ordering and international logistics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server with hot module replacement
- **Wouter** for lightweight client-side routing (< 2KB alternative to React Router)
- **TanStack Query v5** for server state management and data fetching with caching

**UI Design System**
- **shadcn/ui** component library built on Radix UI primitives (New York style variant)
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Material Design foundation** adapted for B2B industrial applications
- Typography: Inter/Montserrat for headings, Open Sans/Roboto for body text
- Custom color system with HSL values supporting light/dark modes
- Responsive breakpoints following mobile-first approach

**Component Structure**
- Reusable UI components in `/client/src/components/ui/` (accordion, alert, button, card, dialog, form, input, etc.)
- Feature components (Navigation, Footer, WhatsAppWidget, NewsletterSignup)
- Page components following route structure (Home, Products, About, Services, Contact, Quote)
- Form handling with React Hook Form and Zod validation

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js with TypeScript
- ESM modules (type: "module" in package.json)
- Middleware: JSON body parsing with raw body preservation for webhooks
- Custom logging middleware tracking request duration and responses

**API Design**
- RESTful endpoints under `/api` namespace:
  - `POST /api/contact` - Contact form submissions
  - `GET /api/contact` - Retrieve contact submissions
  - `POST /api/quotes` - Quote request submissions
  - `POST /api/newsletter` - Newsletter subscriptions
- Centralized request/response handling through `apiRequest` utility
- Zod schema validation on all API inputs using schemas from shared directory

**Development vs Production**
- Development: Vite dev server integrated via middleware for HMR
- Production: Pre-built static assets served from `dist/public`
- Conditional loading of Replit-specific plugins (cartographer, dev-banner, runtime-error-modal)

### Data Storage Solutions

**Database Technology**
- **PostgreSQL** via Neon serverless driver (`@neondatabase/serverless`)
- **Drizzle ORM** for type-safe database queries and schema management
- Connection via `DATABASE_URL` environment variable

**Schema Design** (`shared/schema.ts`)
- **products** table: id (UUID), name, slug, description, shortDescription, applications (array), specifications (array), imagePath
- **contactSubmissions** table: id (UUID), name, company, email, phone, productInterest, quantityNeeded, message, createdAt
- **quoteRequests** table: Similar structure for quote-specific data
- **newsletterSubscriptions** table: Email subscription tracking

**Storage Abstraction**
- `IStorage` interface defining standard CRUD operations
- `MemStorage` in-memory implementation for development/testing
- Database implementation swappable via dependency injection pattern
- Supports migration to PostgreSQL without code changes in routes

**Migrations**
- Drizzle Kit configured with output to `/migrations` directory
- Schema source: `shared/schema.ts`
- Push command: `npm run db:push` for schema synchronization

### External Dependencies

**Third-Party UI Libraries**
- **Radix UI** (~20 primitive components): Provides accessible, unstyled component primitives for dialogs, dropdowns, popovers, tooltips, tabs, accordions, etc.
- **Embla Carousel** for product image carousels
- **cmdk** for command palette interfaces
- **class-variance-authority** for variant-based component styling
- **Lucide React** and **React Icons** for iconography

**Form Management**
- **React Hook Form** for performant form state management
- **@hookform/resolvers** for validation resolver integration
- **Zod** for runtime type validation and schema definitions
- **drizzle-zod** for generating Zod schemas from Drizzle tables

**Database & Sessions**
- **@neondatabase/serverless** for PostgreSQL connections
- **connect-pg-simple** for PostgreSQL session storage
- **Drizzle ORM** for database queries and migrations

**Utilities**
- **date-fns** for date manipulation and formatting
- **clsx** and **tailwind-merge** for conditional CSS class composition
- **nanoid** for unique ID generation

**Development Tools**
- **Replit plugins**: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- **tsx** for TypeScript execution in development
- **esbuild** for production server bundling

**Asset Management**
- Static images stored in `/attached_assets/generated_images/`
- Vite alias: `@assets` pointing to `attached_assets` directory
- Product images: wood pellets, shavings, charcoal, briquettes, firewood, chips, sawdust

**External Integrations**
- **WhatsApp Business** widget for instant customer communication (phone: 19365557355)
- Google Fonts CDN for typography (Inter, Montserrat, Open Sans)
- Maps integration planned for contact page location display