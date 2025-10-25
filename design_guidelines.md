# Huntsville Pellets LLC - Design Guidelines

## Design Approach
**Selected Approach:** Design System (Material Design foundation with B2B industrial adaptations)

**Justification:** Industrial wholesale supplier requiring trust, clarity, and efficient information architecture. Professional presentation emphasizing product specifications, global logistics capabilities, and streamlined quote/inquiry processes.

**Key Design Principles:**
- Professional credibility through structured layouts and clear hierarchy
- Trust-building through comprehensive product information and certifications
- Efficient user flows for B2B quote requests and bulk inquiries
- Global appeal with clean, universally understood design patterns

---

## Typography

**Font Families:**
- Primary (Headings): Inter or Montserrat (700, 600, 500)
- Secondary (Body): Open Sans or Roboto (400, 500)
- Use Google Fonts CDN

**Hierarchy:**
- Hero Headlines: text-5xl md:text-6xl lg:text-7xl, font-bold
- Page Titles: text-4xl md:text-5xl, font-semibold
- Section Headers: text-3xl md:text-4xl, font-semibold
- Subsections: text-2xl md:text-3xl, font-medium
- Card Titles: text-xl md:text-2xl, font-semibold
- Body Large: text-lg, font-normal
- Body Standard: text-base, leading-relaxed
- Small Text: text-sm, font-medium
- Captions: text-xs, uppercase, tracking-wider

---

## Layout System

**Spacing Primitives:** Tailwind units 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: p-2, gap-2
- Component padding: p-4, p-6
- Section spacing: py-12 md:py-16 lg:py-20, px-6 md:px-8
- Large sections: py-16 md:py-20 lg:py-24

**Container Widths:**
- Full-width sections: w-full with max-w-7xl mx-auto
- Content sections: max-w-6xl mx-auto
- Text content: max-w-4xl mx-auto
- Forms: max-w-2xl mx-auto

**Grid Systems:**
- Products: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6 md:gap-8
- Features: grid-cols-1 md:grid-cols-3, gap-8
- Services: grid-cols-1 md:grid-cols-2, gap-6
- Testimonials: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6

---

## Component Library

### Navigation
**Sticky Header:**
- Full-width with shadow-md on scroll
- Logo left-aligned (h-12 md:h-16)
- Horizontal navigation center/right (hidden md:flex)
- Mobile hamburger menu (full-screen overlay)
- Primary CTA button in header ("Get Quote")
- Padding: px-6 md:px-8, py-4

### Homepage Structure

**Hero Section (80vh):**
- Large hero background image with overlay treatment
- Centered content: max-w-4xl
- Headline + subheadline + dual CTAs
- Buttons with backdrop-blur-md background
- Include trust badge strip below hero (years in business, customers served, global shipping)

**Featured Products Carousel:**
- Full-width section with 3-4 visible cards
- Card structure: Image top (aspect-ratio 16:9), title, brief description, "Learn More" link
- Auto-scroll with manual controls
- Padding between cards: gap-6

**Value Propositions (3-column grid):**
- Icon (h-12 w-12) + Title + Description
- Each card with subtle border and padding p-6
- Centered content alignment

**CTA Section:**
- Full-width with substantial padding py-16 md:py-20
- Centered content: headline + description + primary CTA
- Secondary contact options (phone, email) below

### Products Page

**Product Grid:**
- 3-column layout (responsive to 1 column mobile)
- Product cards with:
  - Image (aspect-ratio square, object-cover)
  - Title (text-2xl, font-semibold)
  - Description (3-4 lines, text-base)
  - Key specs list (bullet points, text-sm)
  - "Get Quote" button (full-width within card)
  - "Download Specs PDF" link
- Card styling: border, rounded-lg, p-6, hover:shadow-lg transition

**Product Detail Sections:**
- Two-column layout: Image gallery left (sticky), specifications right
- Specifications table with alternating row treatment
- Applications section with icon + text grid
- Bulk pricing tiers table

### About Us Page

**Company Story:**
- Hero image specific to About page
- Mission statement: Large text (text-2xl md:text-3xl), centered, max-w-4xl
- Timeline or milestone grid showcasing company history

**Why Choose Us (4-column to 1-column responsive):**
- Icon + Title + Description cards
- Stats section (3-4 metrics): Large numbers (text-4xl md:text-5xl), labels below

**Certifications:**
- Logo grid of certifications (grid-cols-2 md:grid-cols-4)
- Each logo in contained space with consistent sizing

### Services Page

**Service Cards (2-column grid):**
- Icon top-left (h-16 w-16)
- Title + detailed description
- Feature list with checkmarks
- "Learn More" or "Contact Us" CTA
- Substantial padding: p-8

**Shipping Capabilities:**
- World map visual (placeholder)
- Shipping zones table or accordion
- Delivery timeframes by region

### Contact Page

**Two-column layout (form + info):**
- Form column (60% width):
  - Fields: Full-width inputs with labels above
  - Name, Company (grid-cols-2 on desktop)
  - Email, Phone (grid-cols-2 on desktop)
  - Product Interest (dropdown, full-width)
  - Quantity Needed (number input with unit selector)
  - Message (textarea, rows-6)
  - Submit button (full-width, lg size)
  - Spacing between fields: space-y-6

- Info column (40% width):
  - Address with icon
  - Phone/Email with icons
  - Business hours
  - Map embed (aspect-ratio 16:9)
  - Social media links

### Quote Request System

**Multi-step form:**
- Progress indicator at top (steps: Products → Quantity → Shipping → Details)
- Product selection: Checkbox grid with images
- Quantity inputs per selected product
- Shipping destination: Country dropdown + address fields
- Estimated delivery display
- Review summary before submission
- Form sections with clear borders and padding p-6 md:p-8

### Additional Components

**FAQ Section:**
- Accordion-style with +/- indicators
- Question in bold (text-lg), answer with comfortable line-height
- Spacing between items: space-y-4

**Testimonials:**
- Card layout with quote icon
- Customer quote (text-lg, italic)
- Name + Company + Location (text-sm, font-medium)
- Optional customer logo

**Newsletter Signup:**
- Inline form: Email input + Subscribe button (flex layout)
- Headline + benefit text above
- Contained section with padding p-8 md:p-12

**Footer:**
- Four-column layout (Company, Products, Services, Contact)
- Each column with links list (space-y-2)
- Bottom bar: Copyright + Legal links
- Newsletter signup integrated into footer
- Social media icons (h-6 w-6)
- Padding: pt-12 pb-6

**WhatsApp Widget:**
- Fixed position: bottom-right (bottom-6 right-6)
- Circular button (h-14 w-14)
- Icon centered, subtle pulse animation on load

---

## Images

**Hero Image:** Full-width landscape image showing biomass fuel products (wood pellets in industrial setting, or stacked firewood/briquettes) with professional photography feel. Image should convey scale and quality.

**Product Images:** Square format professional product shots - close-ups of wood pellets, stacked firewood, bags of charcoal, wood chips pile. Clean, well-lit industrial photography style.

**About Page Image:** Facility/warehouse shot or team photo showing company operations, conveying professionalism and scale.

**Background Patterns (optional use):** Subtle texture overlays suggesting natural wood grain for section backgrounds (very low opacity).

---

## Animations

Use sparingly and purposefully:
- Smooth scroll behavior for anchor links
- Card hover: shadow and slight scale transform (scale-105, transition-all duration-300)
- Button hover: built-in states, no custom animations
- Carousel: Smooth slide transitions (transition-transform duration-500)
- Mobile menu: Slide-in from right (translate-x-full to translate-x-0)

No scroll-triggered animations, parallax effects, or loading animations.