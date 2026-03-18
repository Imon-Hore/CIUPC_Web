# CIUPC Website - Comprehensive Project Plan

## 📋 Project Overview
**Project Name:** CIUPC Official Website  
**Organization:** CIU Programming Club (Jamalkhan, Chittagong)  
**Goal:** Build a professional, fast, and attractive website showcasing club activities, events, and membership

---

## 🎯 Feature Requirements

### Core Features
1. **Home Page**
   - Hero section with club branding
   - Overview of CIUPC
   - Quick stats (Members, Events organized, etc.)
   - Call-to-action buttons (Join, Events, Contact)

2. **About Us**
   - Club history & mission
   - Faculty advisor information
   - Club achievements & milestones

3. **Our Works / Gallery**
   - Timeline of 2 years of activities
   - Workshops organized
   - Seminars & contests
   - Intra & inter-institutional events
   - Photo gallery & descriptions

4. **Upcoming Events**
   - Event listings with details
   - Event descriptions, dates, times
   - Event registration forms
   - Event status (Open/Closed/Past)

5. **General Member (GM) Registration**
   - Registration form (Name, Email, ID, Department, etc.)
   - BDT 100 payment integration (Bkash/Nagad)
   - Confirmation email
   - Member dashboard (after registration)

6. **Member Dashboard** (Authenticated)
   - View membership status
   - Access to past event details
   - Event registration history
   - Download certificates/documents

7. **Events Page**
   - All past events with details
   - Upcoming events
   - Filter & search functionality
   - Event details modal/page

8. **Contact Us**
   - Contact form
   - Club contact information
   - Social media links
   - Email notifications

9. **Admin Panel** (For club executives)
   - Dashboard & analytics
   - Event management (Create, Edit, Delete)
   - Registration management
   - Member list & management
   - Payment tracking

---

## 🏗️ Technical Architecture

### Frontend (React)
```
Technology Stack:
- React 18+ (Vite)
- React Router v6 (Navigation)
- Tailwind CSS (Styling - for beautiful UI)
- Redux Toolkit (State management)
- Axios (API calls)
- React Hook Form (Form handling)
- React Query (Data fetching & caching)
- React Calendar (Event calendar)
- Framer Motion (Animations)
- Chart.js (Analytics charts)
```

### Backend (Laravel)
```
Technology Stack:
- Laravel 10+ (API framework)
- MySQL 8+ (Database)
- Laravel Sanctum (Authentication/API tokens)
- Laravel Cashier or separate Payment gateway integration
- Laravel Queue (For email notifications)
- Redis (Caching & sessions)
```

### Database
```
Primary: MySQL
Caching: Redis
File Storage: Local/Cloud (AWS S3)
```

### Deployment
```
Frontend: Vercel / Netlify
Backend: Heroku / DigitalOcean / AWS
Database: Managed MySQL service
```

---

## 📊 Database Schema Overview

### Core Tables
1. **Users Table**
   - id, name, email, password, phone, department, enrollment_id
   - is_member, membership_status, registration_date
   - role (guest, member, admin, executive)

2. **Events Table**
   - id, title, description, category, date, time, location
   - event_cover_image, event_details_images[]
   - status (upcoming, ongoing, past), capacity, registered_count
   - registration_deadline, created_at, updated_at

3. **Event Registrations Table**
   - id, event_id, user_id, registered_at, attendance_status
   - certificate_issued, feedback_provided

4. **GM Registrations Table**
   - id, user_id, registration_fee_paid, payment_method
   - payment_id, transaction_id, paid_date, verified_by_admin

5. **Payments Table**
   - id, user_id, amount, payment_method, transaction_id
   - payment_type (membership, event), status (pending, completed, failed)

6. **Posts/Gallery Table**
   - id, title, description, image_url[], category
   - event_reference, created_at, updated_at

7. **Club Stats/Metrics Table**
   - total_members, total_events, total_workshops, etc.
   - updated_at

---

## 🔌 API Endpoints Structure

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/{id}` - Get user details (admin)

### Events
- `GET /api/events` - Get all events (with filters)
- `GET /api/events/{id}` - Get event details
- `POST /api/events` - Create event (admin)
- `PUT /api/events/{id}` - Update event (admin)
- `DELETE /api/events/{id}` - Delete event (admin)

### Event Registrations
- `POST /api/events/{id}/register` - Register for event
- `GET /api/events/{id}/registrations` - Get registrations (admin)
- `DELETE /api/events/{id}/registrations/{regId}` - Cancel registration

### GM Registration
- `POST /api/gm-registration` - Submit GM registration
- `POST /api/gm-registration/verify-payment` - Verify payment
- `GET /api/gm-registrations` - List registrations (admin)

### Gallery/Works
- `GET /api/gallery` - Get all gallery items
- `POST /api/gallery` - Upload gallery item (admin)
- `DELETE /api/gallery/{id}` - Delete gallery item (admin)

### Analytics (Admin only)
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/members` - Member statistics
- `GET /api/analytics/events` - Event statistics

---

## 🎨 UI/UX Structure

### Page Hierarchy
```
Root
├── Public Pages
│   ├── Home
│   ├── About
│   ├── Events
│   │   ├── Upcoming Events
│   │   └── Past Events
│   ├── Gallery / Works
│   ├── GM Registration
│   ├── Contact Us
│   └── 404 Page
├── Auth Pages
│   ├── Login
│   ├── Register
│   └── Forgot Password
├── Member Authenticated Pages
│   └── Member Dashboard
│       ├── My Profile
│       ├── My Registrations
│       └── My Certificates
└── Admin Pages
    ├── Admin Dashboard
    ├── Event Management
    ├── Member Management
    ├── Payment Management
    └── Analytics
```

### Design System
- **Color Scheme:** Professional with tech vibes
  - Primary: Dark Blue (#0f172a or similar)
  - Secondary: Bright accent (Cyan/Orange)
  - Neutral: Gray shades
- **Typography:** Modern sans-serif (Inter, Poppins)
- **Components:** Reusable, beautiful components
- **Animations:** Smooth transitions & hover effects
- **Responsive:** Mobile-first design (Mobile, Tablet, Desktop)

---

## ⚡ Performance Optimization

### Frontend
- Code splitting & lazy loading
- Image optimization (WebP, compression)
- Caching strategies
- Service Worker for offline support
- CDN for static assets

### Backend
- Database query optimization (indexes, eager loading)
- API response caching (Redis)
- Rate limiting
- Pagination for large datasets
- Compression (gzip)

---

## 🔒 Security Considerations

- SSL/TLS for data encryption
- CORS configuration
- Input validation & sanitization
- SQL injection prevention (Parameterized queries)
- XSS protection
- CSRF tokens
- Rate limiting on payment endpoints
- Secure password hashing (bcrypt)
- JWT token security

---

## 📱 Development Timeline (Estimated)

| Phase | Duration | Tasks |
|-------|----------|-------|
| **Phase 1: Planning & Setup** | 1-2 days | Project structure, database design, API planning |
| **Phase 2: Backend Foundation** | 3-4 days | Laravel setup, models, migrations, auth |
| **Phase 3: Frontend Foundation** | 2-3 days | React setup, routing, component structure |
| **Phase 4: Core Features** | 5-7 days | Events, registrations, FM registration |
| **Phase 5: Admin Panel** | 3-4 days | Dashboard, event management, member management |
| **Phase 6: Payment Integration** | 2-3 days | Payment gateway setup, testing |
| **Phase 7: UI/UX Polish** | 2-3 days | Animations, responsive design, bug fixes |
| **Phase 8: Testing & Deployment** | 2-3 days | Testing, deployment, domain setup |
| **Total Estimated Time** | **3-4 weeks** | |

---

## 📦 Project Structure

```
CIUPC_WEB/
├── frontend/ (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── styles/
│   │   └── App.jsx
│   ├── public/
│   └── package.json
│
├── backend/ (Laravel)
│   ├── app/
│   │   ├── Models/
│   │   ├── Controllers/
│   │   ├── Requests/
│   │   └── Resources/
│   ├── routes/
│   │   └── api.php
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── storage/
│   └── composer.json
│
└── PROJECT_PLAN.md (This file)
```

---

## 🎯 Next Steps

1. ✅ Create detailed project plan (DONE)
2. Set up React frontend with Vite
3. Set up Laravel backend
4. Create database schema & migrations
5. Implement authentication
6. Build core features (Events, Registrations)
7. Integrate payment gateway
8. Build admin panel
9. Design beautiful UI with Tailwind CSS
10. Deploy and go live

---

## 📝 Notes

- Focus on beautiful, modern UI to attract junior members
- Performance is critical - optimize for fast loading
- Mobile responsiveness is essential
- Payment integration must be secure and tested
- Admin panel should be intuitive and powerful
- Consider scalability for future features

---

**Created:** March 18, 2026  
**Status:** Planning Phase
