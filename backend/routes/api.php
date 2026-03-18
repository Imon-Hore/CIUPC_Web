<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\RegistrationController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\AdminController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group.
|
*/

// Public Routes - No authentication required
Route::prefix('public')->group(function () {
    // Event endpoints
    Route::get('/events', [EventController::class, 'index']);
    Route::get('/events/{id}', [EventController::class, 'show']);
    
    // Gallery endpoints
    Route::get('/gallery', [EventController::class, 'gallery']);
    Route::get('/gallery/{category}', [EventController::class, 'galleryByCategory']);
    
    // Club info
    Route::get('/club-stats', [EventController::class, 'clubStats']);
});

// Authentication Routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/gm-registration', [RegistrationController::class, 'registerGM']);

// Protected Routes - Authentication required
Route::middleware('auth:sanctum')->group(function () {
    // Auth endpoints
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/user', [AuthController::class, 'user']);
    Route::post('/auth/refresh', [AuthController::class, 'refreshToken']);
    
    // User endpoints
    Route::get('/user/profile', [AuthController::class, 'profile']);
    Route::put('/user/profile', [AuthController::class, 'updateProfile']);
    
    // Event registration
    Route::post('/events/{id}/register', [RegistrationController::class, 'registerEvent']);
    Route::get('/user/event-registrations', [RegistrationController::class, 'myRegistrations']);
    Route::delete('/event-registrations/{id}', [RegistrationController::class, 'cancelRegistration']);
    
    // Payment endpoints
    Route::post('/payments', [PaymentController::class, 'initiatePayment']);
    Route::get('/payments/status/{transactionId}', [PaymentController::class, 'checkPaymentStatus']);
    Route::post('/payments/verify', [PaymentController::class, 'verifyPayment']);
    
    // Member dashboard
    Route::get('/dashboard/stats', [RegistrationController::class, 'dashboardStats']);
    Route::get('/dashboard/certificates', [RegistrationController::class, 'myCertificates']);
});

// Admin Routes - Admin role required
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    // Events management
    Route::post('/admin/events', [EventController::class, 'store']);
    Route::put('/admin/events/{id}', [EventController::class, 'update']);
    Route::delete('/admin/events/{id}', [EventController::class, 'destroy']);
    Route::get('/admin/events', [EventController::class, 'adminList']);
    
    // Registrations management
    Route::get('/admin/event-registrations', [RegistrationController::class, 'allRegistrations']);
    Route::get('/admin/event-registrations/{eventId}', [RegistrationController::class, 'eventRegistrations']);
    Route::put('/admin/event-registrations/{id}/attendance', [RegistrationController::class, 'markAttendance']);
    Route::post('/admin/event-registrations/{id}/certificate', [RegistrationController::class, 'issueCertificate']);
    
    // GM Registration management
    Route::get('/admin/gm-registrations', [RegistrationController::class, 'gmRegistrations']);
    Route::put('/admin/gm-registrations/{id}/verify', [RegistrationController::class, 'verifyGMRegistration']);
    Route::delete('/admin/gm-registrations/{id}', [RegistrationController::class, 'rejectGMRegistration']);
    
    // Payments management
    Route::get('/admin/payments', [PaymentController::class, 'allPayments']);
    Route::get('/admin/payments/{userId}', [PaymentController::class, 'userPayments']);
    Route::put('/admin/payments/{id}/verify', [PaymentController::class, 'verifyPaymentManual']);
    Route::post('/admin/payments/{id}/refund', [PaymentController::class, 'refundPayment']);
    
    // Gallery management
    Route::post('/admin/gallery', [EventController::class, 'uploadGallery']);
    Route::put('/admin/gallery/{id}', [EventController::class, 'updateGallery']);
    Route::delete('/admin/gallery/{id}', [EventController::class, 'deleteGallery']);
    
    // Members management
    Route::get('/admin/members', [AdminController::class, 'allMembers']);
    Route::get('/admin/members/{id}', [AdminController::class, 'memberDetails']);
    Route::put('/admin/members/{id}/role', [AdminController::class, 'updateMemberRole']);
    Route::put('/admin/members/{id}/status', [AdminController::class, 'updateMemberStatus']);
    Route::post('/admin/members/send-email', [AdminController::class, 'sendBulkEmail']);
    
    // Analytics & Reports
    Route::get('/admin/analytics/dashboard', [AdminController::class, 'dashboardStats']);
    Route::get('/admin/analytics/members', [AdminController::class, 'memberStats']);
    Route::get('/admin/analytics/events', [AdminController::class, 'eventStats']);
    Route::get('/admin/analytics/payments', [AdminController::class, 'paymentStats']);
    Route::get('/admin/reports/members', [AdminController::class, 'exportMembers']);
    Route::get('/admin/reports/events', [AdminController::class, 'exportEvents']);
    Route::get('/admin/reports/payments', [AdminController::class, 'exportPayments']);
    
    // Settings
    Route::get('/admin/settings', [AdminController::class, 'getSettings']);
    Route::put('/admin/settings', [AdminController::class, 'updateSettings']);
});

// Health check
Route::get('/health', function () {
    return response()->json(['status' => 'ok', 'timestamp' => now()]);
});
