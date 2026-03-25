<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/pricing', function () {
    return Inertia::render('Pricing');
});

Route::get('/support', function () {
    return Inertia::render('Support');
});

Route::get('/docs', function () {
    return Inertia::render('Docs');
});

Route::get('/blog', function () {
    return Inertia::render('Blog');
});

Route::get('/app', function () {
    return Inertia::render('App');
})->middleware(['auth', 'verified'])->name('app');

Route::get('/ai-chat', function () {
    return Inertia::render('AiChat');
})->middleware(['auth', 'verified'])->name('ai-chat');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
