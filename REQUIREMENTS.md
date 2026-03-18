# CIUPC Website - Detailed Requirements & Implementation Guide

## 🎯 Core Requirements Summary

### Club Information (From CIUPC_Info.md)
- **Club Name:** CIUPC (CIU Programming Club)
- **Year Formed:** June 2024
- **Faculty Advisor:** Mr. Habibur Rahman (Lecturer, CSE/SSE, CIU)
- **Location:** Jamalkhan, Chittagong
- **Current Status:** ~1 year + 9 months into existence (approaching 2 years)
- **Executive Funding:** BDT 50/month per executive
- **General Member Fee:** BDT 100 (one-time, non-refundable)
- **Membership:** 90+ General Members
- **Activities:** Multiple workshops, seminars, contests (intra & inter-institutional)

---

## 📋 Detailed Feature Specifications

### 1. Home Page
**Purpose:** First impression, showcase club excellence  
**Key Elements:**
- Navbar with navigation to all sections
- Hero section with club logo and tagline
- Club statistics (Live counters):
  - Total Members
  - Events Organized
  - Workshops Conducted
  - Years Active
- Featured sections:
  - "Why Join CIUPC?" - Benefits
  - Recent events/news carousel
  - Testimonials from members
- CTA buttons: "Register as GM", "View Events", "Contact Us"
- Footer with quick links & social media

### 2. About Us Page
**Purpose:** Tell the club's story  
**Key Elements:**
- Club origin story & mission
- Faculty advisor profile
- Club achievement timeline
- Values & objectives
- How the club helps junior members

### 3. Events Page
**Purpose:** Showcase upcoming and past events  
**Sections:**
- **Upcoming Events:**
  - Event cards with: Title, Date, Time, Location, Image
  - Quick info (Spots left, Registration deadline)
  - "Register Now" button
  - Filter by category (Workshop, Seminar, Contest, etc.)
  
- **Past Events:**
  - Archive of all organized events
  - Detailed event pages with:
    - Full description
    - Photos & gallery
    - Number of participants
    - Highlights & achievements
    - Feedback/testimonials

### 4. GM Registration Page
**Purpose:** Convert interested students to members  
**Form Fields:**
- Full Name (required)
- Email (required)
- Phone Number (required)
- Student ID / Enrollment ID (required)
- Department (dropdown)
- Year/Semester (dropdown)
- Why interested in CIUPC (textarea)
- Terms & conditions checkbox
- **Payment Section:**
  - Payment method selection (Bkash, Nagad, etc.)
  - Amount: BDT 100
  - Transaction ID input
  - Auto-verification of payment
  - Confirmation message
  - Receipt download

**Post-Registration:**
- Confirmation email with details
- Welcome message
- Access to member dashboard
- Certificate of membership

### 5. Gallery/Our Works Page
**Purpose:** Showcase 2 years of club activities  
**Structure:**
- **Timeline View:** 2 years of activities chronologically
  - June 2024 - Present activities
  - Categorized by type (Workshop, Seminar, Contest, misc)
- **Gallery:**
  - High-quality images from each event
  - Lazy-loaded for fast performance
  - Lightbox/modal view
  - Image captions with event details
- **Filters:**
  - By date range
  - By type/category
  - By month

### 6. Member Dashboard (Post-Login)
**Purpose:** Member hub and engagement point  
**Components:**
- User profile section:
  - Profile picture
  - Name, email, department
  - Membership status
  - Registration date
  - Edit profile option
- My Registrations:
  - List of events registered for
  - Attendance status (if recorded)
  - Download certificates
- Upcoming Events (personalized):
  - Events I'm registered for
  - Quick action (Mark attendance via QR code?)
- Badges & Achievements (optional):
  - Events attended
  - Participation milestones

### 7. Contact Us Page
**Purpose:** Easy communication channel  
**Elements:**
- Contact form with:
  - Name, email, subject, message
  - Email notifications to club
- Contact information:
  - Email address
  - Phone (if public)
  - Office location
  - Office hours
- Social media links:
  - Facebook
  - LinkedIn
  - GitHub
  - Instagram

### 8. Admin Dashboard
**Purpose:** Club executive management portal  
**Restricted Access:** Only admins (executives)  
**Key Sections:**

#### 8.1 Dashboard Overview
- Total active members
- Upcoming events count
- Recent registrations
- Payment received (this month/year)
- Charts & analytics

#### 8.2 Event Management
- Create new event (form with title, description, date, image, etc.)
- Edit existing events
- Delete events
- View registrations per event
- Export registration lists (CSV)
- Mark attendance

#### 8.3 Member Management
- List all registered members
- Search/filter members
- View member details
- Verify member status
- Send mass emails to members
- Export member list

#### 8.4 Payment Management
- View all payments received
- Filter by status (Pending, Completed, Failed)
- Manual verification option
- Generate payment reports

#### 8.5 Settings
- Update club information
- Manage payment methods
- Email template customization

---

## 🔐 User Roles & Permissions

### 1. Guest/Public User
- ✅ View home page, about, events, gallery
- ✅ Register as GM
- ❌ No dashboard access
- ❌ Cannot register for events (or limited)

### 2. Registered Member (after GM registration)
- ✅ View events
- ✅ Register for events
- ✅ Access personal dashboard
- ✅ View certificates
- ❌ Cannot modify event details
- ❌ Cannot access admin panel

### 3. Admin/Executive
- ✅ All member permissions
- ✅ Create/edit/delete events
- ✅ Manage members
- ✅ View analytics
- ✅ Manage payments
- ❌ System configuration (only super admin)

### 4. Super Admin (Optional)
- ✅ All permissions
- ✅ Manage admin accounts
- ✅ System settings

---

## 💳 Payment Integration Specifications

### Payment Gateway: Bkash/Nagad/Rocket (Bangladeshi)

**Integration Flow:**
1. User selects payment method
2. Redirect to payment gateway
3. User completes payment
4. Webhook callback confirms payment
5. Auto-update database with "verified" status
6. Send confirmation email
7. Grant member access

**Security Requirements:**
- Use official SDK/API
- Validate transaction ID on backend
- Store transaction details securely
- Log all transactions
- Handle payment failures gracefully

---

## 🎨 Design & Visual Guidelines

### Color Palette
| Element | Color | Hex Code | Usage |
|---------|-------|----------|-------|
| Primary | Dark Navy Blue | #0f172a | Headers, buttons, main nav |
| Secondary | Bright Cyan | #06b6d4 | Accents, highlights, hover |
| Tertiary | Orange | #f97316 | Call-to-action, alerts |
| Background | Off-white | #f8fafc | Page background |
| Text | Dark Gray | #1e293b | Body text |
| Success | Green | #22c55e | Success messages |
| Error | Red | #ef4444 | Error messages |

### Typography
- **Headings:** Poppins (bold, weights: 600, 700, 800)
- **Body:** Inter (regular, weight: 400)
- **Details:** Roboto Mono (code, technical info)

### Component Style
- **Borders:** Rounded corners (8px for cards, 4px for inputs)
- **Shadows:** Subtle, soft shadows for depth
- **Spacing:** Consistent padding (8px, 12px, 16px, 24px grid)
- **Buttons:** Rounded, with hover effects, min height 44px for mobile

---

## ⚡ Performance Targets

- **Page Load Time:** < 3 seconds (on 4G)
- **Largest Contentful Paint (LCP):** < 2.5s
- **First Input Delay (FID):** < 100ms
- **Cumulative Layout Shift (CLS):** < 0.1
- **Lighthouse Score:** > 90

### Optimization Strategies
- Image optimization (WebP format, compression)
- Code splitting by route
- Lazy load images and components
- Minify CSS/JS
- Server-side pagination for listings
- Redis caching for static data

---

## 📱 Responsive Design Breakpoints

- **Mobile:** 320px - 640px
- **Tablet:** 640px - 1024px
- **Desktop:** 1024px+
- **Large Desktop:** 1440px+

---

## 🔄 Integration Checklist

### Frontend Integration
- [ ] Axios/API client setup
- [ ] Redux store configuration
- [ ] Auth context/state
- [ ] Private route protection
- [ ] Error boundary setup
- [ ] Loading states

### Backend Integration
- [ ] Database connection
- [ ] Authentication middleware
- [ ] CORS configuration
- [ ] Error handling middleware
- [ ] Request validation
- [ ] Rate limiting

### Third-party Services
- [ ] Email service (SendGrid, Mailtrap)
- [ ] Payment gateway SDK
- [ ] Image storage (AWS S3 or local)
- [ ] Analytics (Google Analytics optional)

---

## 🧪 Testing Checklist

- [ ] Unit tests for utilities
- [ ] Component tests (React Testing Library)
- [ ] API endpoint tests (Postman/Jest)
- [ ] Payment flow testing (sandbox)
- [ ] User registration flow
- [ ] Event registration flow
- [ ] Admin panel operations
- [ ] Mobile responsiveness
- [ ] Cross-browser testing

---

## 📦 Deployment Checklist

- [ ] Environment variables configured
- [ ] Database backups automated
- [ ] SSL certificate secure
- [ ] CDN setup for images
- [ ] Database indexes created
- [ ] Email service verified
- [ ] Payment gateway production keys
- [ ] Domain DNS configured
- [ ] Analytics enabled
- [ ] Monitoring setup

---

## 🎓 Educational Value

This project will help teach:
- Full-stack web development
- Database design & management
- RESTful API design
- Payment integration
- User authentication & authorization
- Admin dashboard creation
- Responsive design principles
- DevOps & deployment

---

**Last Updated:** March 18, 2026  
**Status:** Requirements Finalized - Ready for Development Phase
