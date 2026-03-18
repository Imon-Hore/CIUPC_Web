# CIUPC Website - Quick Start Implementation Guide

## 🚀 Getting Started

### Prerequisites
Ensure you have installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **PHP** (v8.1+) - [Download](https://www.php.net/)
- **Composer** - [Download](https://getcomposer.org/)
- **MySQL** (v8.0+) - [Download](https://www.mysql.com/)
- **Git** - [Download](https://git-scm.com/)
- **VS Code** - [Download](https://code.visualstudio.com/)

**Recommended VS Code Extensions:**
- ES7+ React/Redux/React-Native snippets
- Laravel Extension Pack
- Tailwind CSS IntelliSense
- Thunder Client / REST Client (API testing)
- MySQL (SQL language support)

---

## 📁 Step 1: Create Project Structure

Run these commands in your terminal:

```bash
# Navigate to project directory
cd "c:\Users\Imon\Desktop\VS Code Files\PROJECTS\CIUPC_WEB"

# Create frontend and backend folders
mkdir frontend backend
```

---

## 🎨 Step 2: Set Up React Frontend (Vite)

```bash
# Navigate to frontend directory
cd frontend

# Create Vite React project
npm create vite@latest . -- --template react

# Install dependencies
npm install

# Install additional libraries
npm install react-router-dom axios redux @reduxjs/toolkit react-redux
npm install tailwindcss postcss autoprefixer
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install extra UI/utility libraries
npm install react-hook-form framer-motion react-hot-toast
npm install -D @tailwindcssui/react

# Start development server (to test)
npm run dev
```

**Tailwind CSS Setup:**
- The `tailwind.config.js` should be auto-generated
- Update it to include your template paths

---

## 🔧 Step 3: Set Up Laravel Backend

```bash
# Navigate to backend directory
cd ../backend

# Create Laravel project
composer create-project laravel/laravel . --force

# Install Laravel-specific packages
composer require laravel/sanctum
composer require guzzlehttp/guzzle

# Generate app key
php artisan key:generate

# Create .env file from example
copy .env.example .env
```

**Update .env file:**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ciupc_db
DB_USERNAME=root
DB_PASSWORD=your_password

SANCTUM_STATEFUL_DOMAINS=localhost:5173,localhost:3000
SESSION_DOMAIN=localhost

# Email configuration (use Mailtrap for testing)
MAIL_MAILER=smtp
MAIL_HOST=live.smtp.mailtrap.io
MAIL_PORT=465
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
MAIL_FROM_ADDRESS=noreply@ciuprogrammingclub.com
MAIL_FROM_NAME="CIU Programming Club"
```

**Create Database:**
```bash
# Create MySQL database (in MySQL CLI or phpmyadmin)
CREATE DATABASE ciupc_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**Run Migrations:**
```bash
# This will create tables
php artisan migrate
```

---

## 📦 Step 4: Project Structure Setup

After following steps 1-3, your project should look like:

```
CIUPC_WEB/
├── frontend/                    # React + Vite
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── EventCard.jsx
│   │   │   └── ...
│   │   ├── pages/              # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Events.jsx
│   │   │   ├── GmRegistration.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Dashboard/
│   │   │   █── Admin/
│   │   │   └── ...
│   │   ├── hooks/              # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   └── useFetch.js
│   │   ├── services/           # API services
│   │   │   ├── api.js          # Axios config
│   │   │   ├── authService.js
│   │   │   ├── eventService.js
│   │   │   └── ...
│   │   ├── context/            # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── styles/             # Global styles
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                     # Laravel
│   ├── app/
│   │   ├── Models/
│   │   │   ├── User.php
│   │   │   ├── Event.php
│   │   │   ├── EventRegistration.php
│   │   │   ├── GmRegistration.php
│   │   │   ├── Payment.php
│   │   │   └── ...
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── AuthController.php
│   │   │   │   ├── EventController.php
│   │   │   │   ├── RegistrationController.php
│   │   │   │   ├── PaymentController.php
│   │   │   │   └── ...
│   │   │   ├── Requests/
│   │   │   └── Resources/
│   │   └── Exceptions/
│   ├── database/
│   │   ├── migrations/         # Database tables
│   │   └── seeders/            # Seed data
│   ├── routes/
│   │   └── api.php             # API routes
│   ├── .env
│   ├── composer.json
│   └── artisan
│
├── PROJECT_PLAN.md
├── REQUIREMENTS.md
└── CIUPC_Info.md
```

---

## 🔄 Step 5: Database Design (Key Tables)

Create these migrations in Laravel:

```bash
# Generate migration files (run in backend/)
php artisan make:migration create_users_table
php artisan make:migration create_events_table
php artisan make:migration create_event_registrations_table
php artisan make:migration create_gm_registrations_table
php artisan make:migration create_payments_table
php artisan make:migration create_gallery_table
```

---

## 🔌 Step 6: API Routes Setup (backend/routes/api.php)

```php
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\MemberRegistrationController;
use App\Http\Controllers\PaymentController;

// Public routes
Route::get('/events', [EventController::class, 'index']);
Route::get('/events/{id}', [EventController::class, 'show']);
Route::post('/gm-registration', [MemberRegistrationController::class, 'store']);
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected routes (require authentication)
Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/events/{id}/register', [EventController::class, 'register']);
    Route::get('/dashboard/my-registrations', [EventController::class, 'myRegistrations']);
});

// Admin routes
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::post('/events', [EventController::class, 'store']);
    Route::put('/events/{id}', [EventController::class, 'update']);
    Route::delete('/events/{id}', [EventController::class, 'destroy']);
    Route::get('/admin/registrations', [MemberRegistrationController::class, 'index']);
    Route::get('/admin/analytics', [AdminController::class, 'dashboard']);
});
```

---

## 🎯 Step 7: Setup React Router (frontend/src/App.jsx)

```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import GmRegistration from './pages/GmRegistration';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/Admin/Dashboard';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gm-registration" element={<GmRegistration />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
```

---

## 🚀 Step 8: Running the Application

**Terminal 1 - Start Backend:**
```bash
cd backend
php artisan serve
# Backend runs on http://localhost:8000
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 📝 Development Workflow

1. **Backend API Development:**
   - Create models & migrations
   - Implement controllers
   - Test with Thunder Client/Postman
   - Setup authentication

2. **Frontend Development:**
   - Create pages & components
   - Setup routing
   - Integrate API calls with axios
   - Styling with Tailwind CSS

3. **Integration:**
   - Connect frontend to backend APIs
   - Test full user flows
   - Handle edge cases

4. **Testing & Refinement:**
   - Test all features
   - Mobile responsiveness
   - Performance optimization

---

## 🛠️ Useful Commands

### Backend (Laravel)
```bash
php artisan make:model Event -m --controller     # Create model with migration & controller
php artisan migrate                              # Run migrations
php artisan tinker                               # Interactive shell
php artisan seed:run                             # Run seeders
php artisan serve                                # Start server
```

### Frontend (React)
```bash
npm install package-name                         # Install dependency
npm run dev                                      # Start dev server
npm run build                                    # Build for production
npm run preview                                  # Preview production build
```

---

## 📚 Recommended Resources

- **React:** https://react.dev
- **Laravel:** https://laravel.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Axios:** https://axios-http.com/
- **React Router:** https://reactrouter.com/

---

## ✅ Next Phase Tasks

After completing this setup:
1. Create database migrations
2. Build core models (Event, User, Registration)
3. Setup authentication (Sanctum)
4. Implement CRUD endpoints
5. Create React components
6. Integrate frontend with backend
7. Add payment integration
8. Build admin panel
9. Polish UI and deploy

---

**Setup Date:** March 18, 2026  
**Status:** Ready to begin development
