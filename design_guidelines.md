# E-Commerce Storefront Design Guidelines

## Design Approach: Reference-Based (Modern E-Commerce)

**Primary Inspiration:** Shopify's clean merchant experience + Stripe's refined checkout patterns + contemporary product-focused layouts

**Design Philosophy:** Create a trustworthy, conversion-optimized shopping experience with premium feel, clear product focus, and frictionless checkout flow.

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary Brand: 236 72% 52% (vibrant blue for CTAs, trust)
- Secondary: 220 14% 96% (soft gray backgrounds)
- Accent: 142 71% 45% (success green for cart actions)
- Text Primary: 220 13% 18%
- Text Secondary: 220 9% 46%
- Border: 220 13% 91%

**Dark Mode:**
- Primary Brand: 236 72% 58% (brighter for contrast)
- Secondary: 220 13% 13% (card backgrounds)
- Accent: 142 69% 50%
- Text Primary: 220 13% 96%
- Text Secondary: 220 9% 65%
- Border: 220 13% 23%

**Product Card Backgrounds:** Pure white (light) / 220 13% 16% (dark)

### B. Typography

**Font Families:**
- Primary: Inter (clean, modern, excellent for commerce)
- Headings: Inter Semibold/Bold
- Body: Inter Regular
- Price/Numbers: Inter Medium (tabular-nums for alignment)

**Scale:**
- Hero Title: text-5xl md:text-6xl font-bold
- Section Headers: text-3xl md:text-4xl font-semibold
- Product Names: text-lg font-medium
- Body Text: text-base
- Prices: text-xl md:text-2xl font-semibold
- Small Labels: text-sm text-secondary

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16 (e.g., p-4, gap-6, mb-12)

**Container Strategy:**
- Max width: max-w-7xl mx-auto
- Page padding: px-4 sm:px-6 lg:px-8
- Section spacing: py-12 md:py-16

**Grid Patterns:**
- Product Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6
- Category Filters: Horizontal scroll on mobile, grid on desktop
- Checkout: 2-column split (form + order summary) on desktop

### D. Component Library

**Navigation:**
- Sticky header with search bar, cart icon (with item count badge), category menu
- Mobile: Hamburger menu with slide-in drawer
- Cart badge: Circular with accent color, positioned top-right of cart icon

**Product Cards:**
- Aspect ratio 4:3 product images with subtle hover scale (scale-105)
- Card padding: p-4
- Sharp corners or slight rounding (rounded-lg)
- Shadow on hover: hover:shadow-lg transition
- Price prominent with original/sale price display
- Quick "Add to Cart" button on hover (desktop) or always visible (mobile)

**Shopping Cart:**
- Slide-in drawer from right (fixed right-0 with backdrop)
- Item rows: Product thumbnail (80px), name, quantity controls, price, remove button
- Sticky footer with subtotal and "Checkout" CTA
- Empty state with friendly illustration and "Continue Shopping" link

**Product Detail Page:**
- 2-column: Image gallery (60%) + Product info (40%) on desktop
- Image gallery: Main image with thumbnails below
- Sticky "Add to Cart" section on scroll
- Tabs for Description, Specifications, Reviews

**Checkout Flow:**
- Multi-step indicator (Shipping → Payment → Confirmation) or single-page form
- Form fields: Grouped in sections with clear labels above inputs
- Input styling: border-2 focus:border-primary rounded-md p-3
- Order summary sticky sidebar (desktop) or expandable accordion (mobile)

**Buttons:**
- Primary CTA: bg-primary text-white px-6 py-3 rounded-md font-medium
- Secondary: border-2 border-primary text-primary
- Disabled state: opacity-50 cursor-not-allowed
- Icon buttons for cart actions: p-2 rounded-full hover:bg-secondary

**Form Elements:**
- Quantity controls: Minus/Plus buttons flanking number input
- Search bar: With magnifying glass icon, placeholder "Search products..."
- Filters: Checkbox groups or pill-style toggle buttons

### E. Images

**Hero Section:**
- Full-width banner (h-[400px] md:h-[500px]) showcasing featured products or seasonal collection
- Overlay gradient for text readability: from-black/40 to-transparent
- CTA buttons with backdrop-blur-sm bg-white/10 treatment

**Product Images:**
- High-quality, consistent aspect ratio across catalog
- White/neutral backgrounds for product isolation
- Lazy loading for performance
- Hover: Secondary product angle or lifestyle shot

**Image Placements:**
- Hero: Lifestyle shot of products in use or curated collection grid
- Category Banners: Horizontal strips introducing product categories
- Product Cards: Clean product shots on neutral background
- Detail Pages: Multiple angles + lifestyle context shots
- Checkout Confirmation: Product thumbnails in order summary
- Empty States: Friendly illustrations for empty cart, no search results

**Trust Elements:**
- Payment method icons in footer
- Security badges near checkout
- Customer review avatars (if implemented)

---

## Page-Specific Layouts

**Homepage:**
- Hero with featured collection (full-width)
- Category quick-links (4-column grid)
- Featured products section (responsive grid)
- Trust indicators (3-column: Free shipping, Returns, Support)

**Product Listing:**
- Sidebar filters (desktop) / Top filter drawer (mobile)
- Product grid (responsive columns)
- Sort dropdown (top-right)
- Pagination or infinite scroll

**Cart & Checkout:**
- Cart: Right-side drawer overlay
- Checkout: 2-column with form validation and real-time total updates

**Confirmation:**
- Centered success message with order number
- Order details card with continue shopping CTA

---

**Key Principles:**
- Trust through clarity: Clear pricing, shipping info, return policy
- Conversion optimization: Prominent CTAs, minimal friction
- Mobile-first: Touch-friendly targets (min 44px), thumb-zone awareness
- Performance: Optimized images, lazy loading, minimal animations
- Consistency: Repeating patterns across pages build user confidence