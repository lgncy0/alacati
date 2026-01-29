# Interior Design Company Website - Project Planning

## Project Overview
This is a modern web application for an interior design company, built with Next.js 15, Supabase, and Cloudflare R2 Storage.

---

## Website Sections & Features

### 1. **Hero Section (Landing)**
**Purpose:** İlk izlenim ve dikkat çekme
- Full-screen impactful imagery
- Company tagline/mission statement
- Call-to-action buttons (Explore Projects, Contact)
- Optional: Subtle animation or video background

**Why:** Ziyaretçinin ilk 3 saniyede siteye bağlanması kritik. İç mimarlık görsellik odaklı bir alan olduğu için güçlü bir hero section şart.

---

### 2. **About Us (Hakkımızda)**
**Purpose:** Şirket hikayesi ve değer önerisi
- Company story and philosophy
- Design approach and methodology
- Awards/certifications (if any)
- Years of experience, completed projects count

**Why:** Müşteriler kimle çalıştıklarını bilmek ister. Güven oluşturmanın temel taşı. SEO için de önemli content.

---

### 3. **Projects/Portfolio (Projeler)**
**Purpose:** Tamamlanmış işlerin showcase'i
- Grid/masonry layout with filtering
- Categories: Residential, Commercial, Hospitality, Office, etc.
- Individual project pages with:
  - Before/after images
  - Project details (location, size, duration, budget range)
  - Design concept explanation
  - Image gallery (high-quality)
  - Related projects

**Technical Consideration:** 
- **Admin Panel Required:** ✅ Yes
- **R2 Storage:** Critical here - projects will have 10-30+ images each
- **Image Optimization:** Next.js Image component + R2 URL
- **Filtering System:** By category, style, year
- **Pagination/Infinite Scroll:** For performance

**Why:** Portfolio, iç mimarlık şirketlerinin en önemli satış aracı. Müşteriler geçmiş işleri görmeden karar vermez.

---

### 4. **Collections (Koleksiyonlar)**
**Purpose:** Başka markaların ürünlerini showcase etme (katalog)
- Main categories: Living Room, Bedroom, Kitchen, Bathroom, Office, etc.
- Sub-categories within each (e.g., Living Room > Sofas, Coffee Tables, etc.)
- Product showcase with:
  - Multiple images per product
  - Specifications (dimensions, materials, colors)
  - Brand/manufacturer info
  - "Request Quote" button (NO shopping cart/payment)

**Technical Consideration:**
- **Admin Panel Required:** ✅ Yes
- **Database Structure:** Hierarchical (Categories > Sub-categories > Products)
- **Image Management:** Multiple images per product (4-8 images typical)
- **NO E-commerce Logic:** No stock tracking, no cart, no checkout
- **Search & Filter:** By category, material, style, brand

**Why:** Müşterilere hangi ürünlerle çalışabileceğinizi göstermek için katalog gerekli. E-commerce değil, showcase amaçlı.

---

### 5. **Services (Hizmetler)**
**Purpose:** Sunulan hizmetlerin detaylı açıklaması
- Service categories:
  - Full interior design
  - Space planning
  - 3D visualization
  - Project management
  - Furniture selection & procurement
  - Lighting design
  - Color consultation
- Process explanation (How we work)
- Timeline estimates

**Technical Consideration:**
- **Admin Panel:** Optional (content rarely changes)
- Could be static content in code
- Or simple CMS-managed text blocks

**Why:** Müşteriler ne alabileceğini net görmeli. Hizmet skalası netliği pazarlama için önemli.

---

### 6. **Team (Ekip)**
**Purpose:** Tasarım ekibinin tanıtımı
- Designer profiles with photos
- Expertise areas
- Brief bio
- Social media links (LinkedIn, Instagram)

**Technical Consideration:**
- **Admin Panel:** ✅ Yes (team members change)
- Simple CRUD operations
- One profile photo per person (R2)

**Why:** İnsanlar insanlarla çalışır. Ekibi tanımak güven oluşturur ve kişiselleştirir.

---

### 7. **Contact (İletişim)**
**Purpose:** Lead generation ve iletişim
- Contact form with fields:
  - Name, Email, Phone
  - Project type (dropdown)
  - Budget range (optional dropdown)
  - Message
  - File upload (optional - for floor plans)
- Office location with map (Google Maps embed)
- Phone, email, address
- Social media links
- WhatsApp business link (important for Turkey)

**Technical Consideration:**
- **Email Service:** Resend or Supabase Edge Functions
- **Form Validation:** Zod schema
- **File Upload:** R2 for floor plans/references
- **Lead Management:** Store in Supabase with status tracking

**Why:** Conversion point. Form ne kadar kolay ve güvenilir görünürse lead kalitesi o kadar yükselir.

---

### 8. **Blog**
**Status:** ❌ Not included in initial version
**Reason:** Focus on core features first. Can be added later if content strategy is developed.

---

### 9. **Additional Sections to Consider**

#### A. **Testimonials/Reviews**
- Client reviews with photos
- Video testimonials (hosted on R2 or YouTube embed)
- Rating system

**Why:** Social proof çok güçlü. Özellikle yüksek bütçeli projelerde güven faktörü kritik.

#### B. **Process/How We Work**
- Step-by-step design process
- Timeline visualization
- What to expect at each stage

**Why:** Müşteri eğitimi. Süreç netliği objection'ları azaltır.

#### C. **FAQ Section**
- Common questions about services, pricing, timeline
- Reduces support burden

#### D. **Instagram Feed Integration**
- Latest Instagram posts embedded
- Keeps site dynamic without manual updates

---

## Technical Architecture

### Frontend Stack
```
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- React Hook Form + Zod (form validation)
- SWR or TanStack Query (data fetching)
```

**Why These Choices:**
- **Next.js 15:** Latest features, excellent image optimization, SEO-friendly, Server Components reduce client bundle
- **TypeScript:** Type safety prevents bugs, better DX
- **Tailwind:** Rapid UI development, consistent design system
- **Framer Motion:** Smooth animations important for design company aesthetic

---

### Backend & Database

#### Supabase
**Usage:**
- PostgreSQL database
- Row Level Security (RLS) for admin/public data separation
- Auth for admin panel
- Edge Functions for server-side logic (contact form, lead management)
- Realtime subscriptions (optional - for admin dashboard)

**Database Schema (Proposed):**

```
Tables:
1. projects
   - id, title, slug, description, category, location, size, duration, budget_range
   - featured_image_url, images (json array of R2 URLs)
   - created_at, updated_at, published_at, is_published

2. collections/categories
   - id, name, slug, description, parent_id (for hierarchy)
   - image_url, order

3. products
   - id, name, slug, description, category_id
   - images (json array), specifications (jsonb)
   - brand, manufacturer
   - created_at, updated_at, is_published

4. team_members
   - id, name, role, bio, image_url
   - social_links (jsonb), order

5. blog_posts (REMOVED - not needed for initial version)

6. contact_submissions
   - id, name, email, phone, project_type, budget_range
   - message, attachment_url, status (new/contacted/converted)
   - created_at

7. testimonials
   - id, client_name, project_id, rating, content
   - image_url, video_url, is_featured
```

**Why Supabase:**
- Free tier generous (500MB database, 2GB bandwidth)
- PostgreSQL güçlü ve esnek
- Built-in auth saves development time
- Edge Functions avoid needing separate backend

**Egress Limit Management:**
- Database queries = minimal egress
- All images served from R2, NOT Supabase Storage
- Only metadata (URLs) stored in Supabase

---

### Image Storage: Cloudflare R2

**Strategy:**
```
- All images uploaded to R2
- Public bucket with custom domain (images.yoursite.com)
- Store only R2 URLs in Supabase (text, minimal storage)
- Use Next.js Image component with R2 URLs
```

**Image Upload Flow:**
```
1. Admin uploads image in admin panel
2. Frontend sends file to API route
3. API route uploads to R2 via S3-compatible API
4. R2 returns public URL
5. Save URL to Supabase database
6. Display using Next.js Image component
```

**Optimization:**
- Next.js Image automatically optimizes
- WebP format generation
- Responsive sizes
- Lazy loading

**Why R2:**
- **Zero egress fees** (unlimited bandwidth, free)
- S3-compatible API (easy integration)
- 10GB free storage (sufficient for thousands of images)
- Fast CDN globally

**Cost Comparison:**
- Supabase Storage: Free tier = 1GB storage, 2GB bandwidth/month (VERY limiting for image-heavy site)
- R2: Free tier = 10GB storage, UNLIMITED egress (perfect fit)

---

### Deployment: Vercel

**Configuration:**
```
- Auto-deploy from main branch
- Preview deployments for PRs
- Environment variables for Supabase & R2 credentials
- Image optimization via Vercel's edge network
```

**Why Vercel:**
- Next.js'in yaratıcısı, optimum performance
- Free tier generous (100GB bandwidth)
- Automatic SSL, CDN, edge functions
- Easy integration with Next.js features

**Bandwidth Management:**
- With R2 serving images, Vercel only serves HTML/CSS/JS
- Static pages cached at edge
- Much lower bandwidth usage

---

## Admin Panel Architecture

### Approach Options:

#### Option 1: Separate Admin Subdomain (Recommended)
```
- admin.yoursite.com
- Separate Next.js app in /admin directory
- Protected by Supabase Auth
- Full CRUD interface for all content
```

**Pros:**
- Clear separation of concerns
- Can have different UI/UX optimized for admin tasks
- Easier to secure and maintain

#### Option 2: /admin Route in Main App
```
- yoursite.com/admin
- Protected routes using middleware
- Shares same Next.js app
```

**Pros:**
- Single deployment
- Shared components/utilities
- Simpler architecture for small teams

**Recommendation:** Option 1 for scalability, Option 2 for MVP speed.

### Admin Features Needed:

1. **Dashboard**
   - Overview stats (total projects, products, leads)
   - Recent activity
   - Pending contact submissions

2. **Project Management**
   - Create/Edit/Delete projects
   - Image upload & gallery management
   - Rich text editor for descriptions
   - Publish/unpublish toggle
   - SEO fields (meta title, description)

3. **Collection/Product Management**
   - Category hierarchy management
   - Product CRUD
   - Multi-image upload per product
   - Specifications editor (key-value pairs)

4. **Team Management**
   - Add/edit/remove team members
   - Image upload
   - Social links editor

5. **Blog Management (if included)**
   - Rich text editor (TipTap or similar)
   - Featured image upload
   - Category/tag management
   - Draft/publish workflow

6. **Lead Management**
   - View contact submissions
   - Mark status (new/contacted/converted)
   - Notes field
   - Email integration for quick response

7. **Settings**
   - Site-wide settings (contact info, social links)
   - SEO defaults
   - User management (if multiple admins)

### Admin Tech Stack:
```
- Same as frontend (Next.js, TypeScript, Tailwind)
- Supabase Auth (email/password)
- React Hook Form for all forms
- TipTap or Lexical for rich text
- React Dropzone for file uploads
- TanStack Table for data tables
- Recharts for dashboard analytics (optional)
```

---

## Additional Technical Considerations

### 1. **SEO Optimization**
- Dynamic meta tags per page
- Structured data (JSON-LD) for projects/products
- Sitemap generation (dynamic based on published content)
- robots.txt
- Image alt tags (editable in admin)
- Canonical URLs
- Open Graph images

**Why:** İç mimarlık hizmeti local SEO'ya çok bağlı. Google'da "istanbul iç mimar" gibi aramalarda görünmek kritik.

### 2. **Performance**
- Server Components where possible (reduce JS bundle)
- Route segment caching
- Static generation for project/product pages
- Incremental Static Regeneration (ISR) - revalidate on new publish
- Image optimization (already covered)
- Font optimization (next/font)
- Code splitting

**Target Metrics:**
- Lighthouse score: 90+ on all metrics
- LCP < 2.5s
- FID < 100ms
- CLS < 0.1

**Why:** Speed = UX = Conversions. Ayrıca Google ranking factor.

### 3. **Language**
**Decision:** Turkish only for initial version
- All UI text in Turkish
- All content in Turkish
- Can add English later if international expansion happens

**Why:** Focus on local market first (Turkey). Simpler to develop and maintain.

### 4. **Analytics & Tracking**
- Google Analytics 4
- Hotjar or Microsoft Clarity (heatmaps)
- Contact form conversion tracking
- Project view tracking (which projects get most attention)

**Why:** Data-driven decisions. Hangi projeler ilgi görüyor? Nereden lead geliyor? A/B testing için gerekli.

### 5. **Email Integration**
- Resend API for transactional emails
  - Contact form notifications to admin
  - Auto-reply to contact form submissions
  - Quote request follow-ups

**Why:** Lead response time = conversion rate. Otomatik bildirim sistemi şart.

### 6. **Search Functionality**
- Client-side search for projects/products using libraries like Fuse.js
- Or Algolia/Meilisearch for advanced search
- Filter combinations (category + style + price)

**Why:** Kullanıcı ne istediğini biliyorsa bulmayı kolaylaştırmalıyız.

### 7. **Image Upload & Processing**
**Flow:**
```javascript
// Admin uploads image
→ Frontend validation (size, format)
→ API route receives file
→ Optional: Image compression (sharp library)
→ Upload to R2 with organized path structure:
   /projects/{project-id}/{filename}
   /products/{product-id}/{filename}
   /team/{member-id}/{filename}
→ Return public URL
→ Save URL to Supabase
```

**Path Organization in R2:**
```
your-bucket/
  projects/
    project-123/
      main.jpg
      gallery-1.jpg
      gallery-2.jpg
  products/
    product-456/
      front.jpg
      side.jpg
  team/
    member-789/
      profile.jpg
  blog/
    post-101/
      featured.jpg
```

**Why Organized Paths:** Maintenance, debugging, manual cleanup kolaylaşır.

### 8. **Security Considerations**
- Environment variables for all secrets
- Supabase RLS policies:
  - Public: SELECT only published content
  - Authenticated (admin): Full CRUD
- API route protection (check auth before file upload)
- Input sanitization (XSS prevention)
- Rate limiting on contact form (prevent spam)
- CORS configuration for R2
- CSP headers

### 9. **Backup Strategy**
- Supabase automatic backups (daily)
- R2 bucket versioning (can be enabled)
- Export admin panel for database dumps (weekly cron?)

**Why:** Data loss = disaster. Portfolio şirketi için projeler altın değerinde.

---

## Development Roadmap Suggestion

### Phase 1: MVP (2-3 weeks)
- [ ] Basic design system & component library
- [ ] Homepage (Hero + About + Contact)
- [ ] Projects section (static, hardcoded projects)
- [ ] Responsive design
- [ ] Contact form working (email notification)

### Phase 2: Dynamic Content (2-3 weeks)
- [ ] Supabase setup & schema
- [ ] R2 integration
- [ ] Admin panel - Projects CRUD
- [ ] Admin panel - Team CRUD
- [ ] Dynamic project pages
- [ ] Image upload system

### Phase 3: Collections (2 weeks)
- [ ] Collections database schema
- [ ] Admin panel - Collections/Products CRUD
- [ ] Collection pages frontend
- [ ] Product detail pages
- [ ] Search & filter functionality

### Phase 4: Polish & Optimization (1-2 weeks)
- [ ] SEO optimization (meta tags, sitemap)
- [ ] Performance optimization
- [ ] Analytics integration
- [ ] Testing (manual + automated)
- [ ] Bug fixes

### Phase 5: Advanced Features (Optional)
- [ ] Blog system
- [ ] Testimonials
- [ ] Instagram integration
- [ ] Multi-language support
- [ ] Advanced admin analytics

---

## Cost Analysis

### Monthly Costs (Production):

**Included in Free Tiers:**
- Vercel: Free (Hobby plan - 100GB bandwidth, plenty for HTML/CSS/JS)
- Supabase: Free (500MB DB, 2GB egress - fine since images on R2)
- Cloudflare R2: Free (10GB storage, unlimited egress)
- Total: **$0/month** initially! 🎉

**When to Upgrade:**
- Vercel Pro ($20/mo): If bandwidth > 100GB or need team features
- Supabase Pro ($25/mo): If DB > 500MB or need more egress/features
- R2: $0.015/GB/month for storage over 10GB (e.g., 50GB = $0.60/mo)

**Realistic Cost Projection:**
- First 6 months: $0
- After scaling: ~$20-50/month (very affordable)

---

## ✅ CONFIRMED Decisions

1. **Collections:** Başka markaların ürünlerini showcase - NO e-commerce
2. **Payment:** "Teklif Al" butonu only - NO cart/checkout
3. **Blog:** NOT included
4. **Language:** Turkish only (initially)
5. **Target:** Local market (Turkey)
6. **Admin:** Single admin user (can add role management later if needed)

---

## My Recommendations

### CONFIRMED Scope for Launch:
1. ✅ Hero + About + Services
2. ✅ Projects portfolio (minimum 10-15 quality projects)
3. ✅ Collections (product showcase - NO e-commerce)
4. ✅ Contact form with lead management (+ "Request Quote" for products)
5. ✅ Team section
6. ✅ Admin panel for Projects, Collections, Team
7. ✅ Responsive design
8. ✅ Basic SEO
9. ✅ All content in Turkish

### Explicitly EXCLUDED:
- ❌ Blog
- ❌ Shopping cart / E-commerce
- ❌ Multi-language support (for now)
- ❌ Payment integration
- ❌ Stock management

### Technical Priority:
1. ✅ Solid R2 + Supabase integration (critical for scalability)
2. ✅ Image optimization pipeline (affects perceived quality)
3. ✅ Admin panel UX (affects internal efficiency)
4. ⏸️ Advanced features can be iterative

---

## Next Steps

Once you finalize the sections and features:

1. **Design Phase:**
   - Wireframes for each section
   - Design system (colors, typography, spacing)
   - Component inventory

2. **Development Setup:**
   - Initialize Supabase project
   - Setup R2 bucket
   - Configure Vercel deployment
   - Setup environment variables

3. **Start Coding:**
   - Component library
   - Layout & navigation
   - Section by section implementation

---

## 🚀 GETTING STARTED - Step by Step

### Phase 0: External Services Setup (DO THIS FIRST)

#### Step 1: Supabase Project Setup
1. Go to [https://supabase.com](https://supabase.com)
2. Create new project
   - Choose name: `mimar-interior` (or your choice)
   - Choose strong database password (save it!)
   - Choose region: **Frankfurt** (closest to Turkey)
3. Wait for project to initialize (~2 minutes)
4. Once ready, go to **Project Settings > API**
   - Copy `Project URL` → This is your `NEXT_PUBLIC_SUPABASE_URL`
   - Copy `anon public` key → This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Copy `service_role` key → This is your `SUPABASE_SERVICE_ROLE_KEY` (keep SECRET!)

#### Step 2: Supabase Database Schema
1. In Supabase Dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy-paste the ENTIRE code below and click **RUN**

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects table
CREATE TABLE projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  category TEXT,
  location TEXT,
  size TEXT,
  duration TEXT,
  budget_range TEXT,
  featured_image_url TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  is_published BOOLEAN DEFAULT false,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

-- Categories table (hierarchical)
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  name_tr TEXT NOT NULL, -- Turkish name
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  parent_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  image_url TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  images JSONB DEFAULT '[]'::jsonb,
  specifications JSONB DEFAULT '{}'::jsonb,
  brand TEXT,
  manufacturer TEXT,
  is_published BOOLEAN DEFAULT false,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Team members table
CREATE TABLE team_members (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  image_url TEXT,
  social_links JSONB DEFAULT '{}'::jsonb,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact submissions table
CREATE TABLE contact_submissions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  project_type TEXT,
  budget_range TEXT,
  message TEXT,
  attachment_url TEXT,
  status TEXT DEFAULT 'new', -- new, contacted, converted, rejected
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials table
CREATE TABLE testimonials (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  client_name TEXT NOT NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  content TEXT NOT NULL,
  image_url TEXT,
  video_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_published ON projects(is_published, published_at DESC);
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent ON categories(parent_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_contact_status ON contact_submissions(status, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Public read policies (only published content)
CREATE POLICY "Public can view published projects" ON projects
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can view all categories" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Public can view published products" ON products
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can view team members" ON team_members
  FOR SELECT USING (true);

CREATE POLICY "Public can view featured testimonials" ON testimonials
  FOR SELECT USING (is_featured = true);

-- Public insert policy for contact form
CREATE POLICY "Anyone can submit contact form" ON contact_submissions
  FOR INSERT WITH CHECK (true);

-- Admin full access policies (we'll add auth later)
-- For now, we'll use service_role key in admin panel
```

3. Click **RUN** button - should see "Success. No rows returned"
4. All tables are created! ✅

**Note on Admin Access:**
- We'll use Supabase service_role key for admin panel (simple, secure for single admin)
- No user management needed - one admin user only
- Admin panel will be password-protected with simple auth check

#### Step 3: Cloudflare R2 Setup
1. Go to [https://dash.cloudflare.com](https://dash.cloudflare.com)
2. Sign up/login
3. Go to **R2 Object Storage**
4. Click **Create bucket**
   - Name: `mimar-images` (or your choice)
   - Location: **Automatic** (will pick optimal)
5. Click **Create bucket**
6. Go to **Settings** tab of your bucket
   - Under **Public Access**, click **Allow Access**
   - Copy the **Public bucket URL** (e.g., `https://pub-xxxxx.r2.dev`)
7. Now create API credentials:
   - Go to **R2** main page > **Manage R2 API Tokens**
   - Click **Create API token**
   - Name: `mimar-upload-token`
   - Permissions: **Object Read & Write**
   - Apply to specific bucket: `mimar-images`
   - Click **Create API Token**
   - Copy these values:
     - `Access Key ID` → This is `R2_ACCESS_KEY_ID`
     - `Secret Access Key` → This is `R2_SECRET_ACCESS_KEY`
     - `Endpoint` (under S3 API) → This is `R2_ENDPOINT` (e.g., `https://xxxxx.r2.cloudflarestorage.com`)

#### Step 4: Vercel Setup (for deployment later)
1. Go to [https://vercel.com](https://vercel.com)
2. Sign up with GitHub
3. We'll connect the project later when ready to deploy

---

### Phase 1: Local Development Setup

#### Step 1: Environment Variables
Create `.env.local` file in project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Cloudflare R2
R2_ACCOUNT_ID=your_account_id
R2_ACCESS_KEY_ID=your_access_key_id
R2_SECRET_ACCESS_KEY=your_secret_access_key
R2_BUCKET_NAME=mimar-images
R2_PUBLIC_URL=https://pub-xxxxx.r2.dev
R2_ENDPOINT=https://xxxxx.r2.cloudflarestorage.com
```

**Important:** Add `.env.local` to `.gitignore` (already done by default)

#### Step 2: Install Dependencies
Run in terminal:

```bash
npm install @supabase/supabase-js @aws-sdk/client-s3 @aws-sdk/lib-storage
npm install react-hook-form zod @hookform/resolvers
npm install framer-motion
npm install sharp
npm install clsx tailwind-merge
npm install lucide-react
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select
npm install sonner
npm install next-themes
```

**Why these packages:**
- `@supabase/supabase-js` - Supabase client
- `@aws-sdk/client-s3` - R2 upload (S3-compatible)
- `react-hook-form` + `zod` - Form handling & validation
- `framer-motion` - Smooth animations
- `sharp` - Image optimization
- `lucide-react` - Icon library
- `@radix-ui/*` - Headless UI components (accessible)
- `sonner` - Toast notifications
- `next-themes` - Dark mode (optional but nice)

---

### Phase 2: Project Structure

Create this folder structure:

```
/Users/hasanmertsezer/Desktop/mimar/
├── app/
│   ├── (main)/              # Public-facing site
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Homepage
│   │   ├── hakkimizda/      # About page
│   │   ├── projeler/        # Projects
│   │   │   ├── page.tsx     # Projects list
│   │   │   └── [slug]/      # Individual project
│   │   ├── koleksiyonlar/   # Collections
│   │   │   ├── page.tsx     # All categories
│   │   │   ├── [category]/  # Category page
│   │   │   └── urun/[slug]/ # Product detail
│   │   ├── hizmetler/       # Services
│   │   ├── ekip/            # Team
│   │   └── iletisim/        # Contact
│   ├── admin/               # Admin panel
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Dashboard
│   │   ├── projeler/        # Manage projects
│   │   ├── koleksiyonlar/   # Manage collections
│   │   ├── ekip/            # Manage team
│   │   └── iletisim/        # View submissions
│   ├── api/                 # API routes
│   │   ├── upload/          # Image upload endpoint
│   │   └── contact/         # Contact form endpoint
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── ...
│   ├── layout/              # Layout components
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   └── navigation.tsx
│   ├── forms/               # Form components
│   │   ├── contact-form.tsx
│   │   └── quote-form.tsx
│   └── sections/            # Page sections
│       ├── hero.tsx
│       ├── project-grid.tsx
│       └── ...
├── lib/
│   ├── supabase/
│   │   ├── client.ts        # Browser client
│   │   └── server.ts        # Server client
│   ├── r2/
│   │   └── upload.ts        # R2 upload utilities
│   ├── utils.ts             # Utility functions
│   └── validations.ts       # Zod schemas
├── types/
│   └── index.ts             # TypeScript types
├── public/
│   └── ...
├── .env.local               # Environment variables (create this)
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

**Why this structure:**
- **(main) route group** - Keeps public site organized, doesn't add `/main` to URLs
- **admin route** - Separate admin panel, easy to protect
- **api routes** - Server-side logic (upload, contact)
- **components** - Reusable, organized by type
- **lib** - Business logic, utilities, integrations

---

### Phase 3: Initial Code Setup

#### Step 1: Supabase Client Setup
**File: `lib/supabase/client.ts`**
```typescript
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

**File: `lib/supabase/server.ts`**
```typescript
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    }
  )
}
```

#### Step 2: TypeScript Types
**File: `types/index.ts`**
```typescript
export interface Project {
  id: string
  title: string
  slug: string
  description: string | null
  category: string | null
  location: string | null
  size: string | null
  duration: string | null
  budget_range: string | null
  featured_image_url: string | null
  images: string[]
  is_published: boolean
  order_index: number
  created_at: string
  updated_at: string
  published_at: string | null
}

export interface Category {
  id: string
  name: string
  name_tr: string
  slug: string
  description: string | null
  parent_id: string | null
  image_url: string | null
  order_index: number
  created_at: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  category_id: string | null
  images: string[]
  specifications: Record<string, any>
  brand: string | null
  manufacturer: string | null
  is_published: boolean
  order_index: number
  created_at: string
  updated_at: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string | null
  image_url: string | null
  social_links: Record<string, string>
  order_index: number
  created_at: string
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  phone: string | null
  project_type: string | null
  budget_range: string | null
  message: string | null
  attachment_url: string | null
  status: 'new' | 'contacted' | 'converted' | 'rejected'
  notes: string | null
  created_at: string
}
```

#### Step 3: Tailwind Config (Design System)
**File: `tailwind.config.ts`**
```typescript
import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5f0',
          100: '#f4e8d9',
          200: '#e8cfb0',
          300: '#d9b184',
          400: '#cb9560',
          500: '#c1834a',
          600: '#b3713e',
          700: '#955a34',
          800: '#794b30',
          900: '#623e29',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
```

**Why these colors:**
- **Primary (warm earth tones)** - Sophisticated, warm, architectural feel
- **Neutral grays** - Clean, modern
- **Display font** - Playfair Display for headings (we'll add)

---

### Phase 4: Development Workflow

#### What to Build First (Priority Order):

**Week 1: Foundation**
1. ✅ Setup design system (Tailwind config, typography)
2. ✅ Create basic UI components (Button, Card, Input)
3. ✅ Build Header & Footer
4. ✅ Homepage Hero section
5. ✅ Contact form (functional with Supabase)

**Week 2: Core Features**
6. ✅ Projects page (static data first)
7. ✅ Individual project page
8. ✅ R2 upload API route
9. ✅ Admin panel - Projects CRUD
10. ✅ Switch to dynamic project data

**Week 3: Collections**
11. ✅ Collections/Categories pages
12. ✅ Product detail page
13. ✅ Admin panel - Collections CRUD
14. ✅ "Teklif Al" modal/form

**Week 4: Polish**
15. ✅ Team section
16. ✅ Services page
17. ✅ About page
18. ✅ Admin dashboard
19. ✅ Responsive design refinements
20. ✅ SEO optimization (meta tags, sitemap)

---

### Phase 5: Deployment Checklist

Before deploying to Vercel:
- [ ] Test all forms
- [ ] Test image uploads
- [ ] Test admin panel CRUD operations
- [ ] Add proper error handling
- [ ] Add loading states
- [ ] Optimize images
- [ ] Test on mobile
- [ ] Add analytics (Google Analytics)
- [ ] Set up custom domain (if ready)
- [ ] Add environment variables to Vercel
- [ ] Test production build locally (`npm run build`)

**Deploy Command:**
```bash
# Connect to Vercel
vercel

# Follow prompts, then deploy
vercel --prod
```

---

## 🎯 NEXT IMMEDIATE ACTIONS

Ready to start coding? Here's what we'll do RIGHT NOW:

1. **First, confirm you've done the external setup:**
   - [ ] Created Supabase project?
   - [ ] Run the SQL schema?
   - [ ] Created R2 bucket?
   - [ ] Have all environment variable values?

2. **Once confirmed, I'll:**
   - Create `.env.local` file
   - Install all dependencies
   - Setup folder structure
   - Create Supabase clients
   - Create basic UI components
   - Build first page (Homepage with Hero)

3. **You focus on:**
   - Getting high-quality project images ready (10-15 projects minimum)
   - Thinking about company copy (About section, Services, etc.)
   - Preparing team member info (names, roles, photos, bios)

**Let me know when you're ready with the external services (Supabase + R2) and we'll start building! 🚀**
