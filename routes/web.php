<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\CandidateController;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [HomeController::class, 'about'])->name('about');
Route::get('/news', [HomeController::class, 'news'])->name('news.index');
Route::get('/news/{slug}', [HomeController::class, 'newsDetail'])->name('news.show');
Route::get('/gallery', [HomeController::class, 'gallery'])->name('gallery');

Route::middleware(['auth:candidate'])->group(function () {
    Route::get('/dashboard', [CandidateController::class, 'dashboard'])->name('candidate.dashboard');
    Route::get('/candidate/download-card', [CandidateController::class, 'downloadCard'])->name('candidate.download-card');
});

Route::get('/register', function () {
    return Inertia::render('Register');
})->name('register');

// Auth Routes for Candidate
Route::get('/register-candidate', [CandidateController::class, 'register'])->name('candidate.register');
Route::post('/register-candidate', [CandidateController::class, 'store'])->name('candidate.store');
Route::get('/login-candidate', [CandidateController::class, 'login'])->name('candidate.login');
Route::post('/login-candidate', [CandidateController::class, 'authenticate'])->name('candidate.authenticate');
Route::post('/logout-candidate', [CandidateController::class, 'logout'])->name('candidate.logout');
