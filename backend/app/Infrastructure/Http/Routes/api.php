<?php

use App\Infrastructure\Http\Controllers\ApartmentController;
use App\Infrastructure\Http\Controllers\ApartmentWorkController;
use App\Infrastructure\Http\Controllers\AuthController;
use App\Infrastructure\Http\Controllers\UserController;
use App\Infrastructure\Http\Controllers\WorkController;
use Illuminate\Support\Facades\Route;

Route::post('login', [AuthController::class, 'login']);

Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);

    Route::prefix('users')->group(function () {
        Route::get('/me', [UserController::class, 'current']);             // текущий пользователь
        Route::post('/', [UserController::class, 'index']);                // список
        Route::post('/create', [UserController::class, 'store']);          // создать
        Route::get('{id}', [UserController::class, 'show']);               // показать
        Route::put('{id}', [UserController::class, 'update']);             // обновить
        Route::patch('{id}', [UserController::class, 'update']);           // обновить частично
    });

    Route::prefix('works')->group(function () {
        Route::post('/', [WorkController::class, 'index']);
        Route::post('/create', [WorkController::class, 'store']);
        Route::get('{id}', [WorkController::class, 'show']);
        Route::put('{id}', [WorkController::class, 'update']);
        Route::patch('{id}', [WorkController::class, 'update']);
        Route::delete('{id}', [WorkController::class, 'destroy']);
    });

    Route::prefix('apartments')->group(function(){
        Route::post('/', [ApartmentController::class,'index']);
        Route::post('/create', [ApartmentController::class,'store']);
        Route::get('{id}', [ApartmentController::class,'show']);
        Route::put('{id}', [ApartmentController::class,'update']);
        Route::patch('{id}', [ApartmentController::class,'update']);
        Route::delete('{id}', [ApartmentController::class,'destroy']);

        Route::post('/works', [ApartmentWorkController::class,'index']);
        Route::post('/works/create', [ApartmentWorkController::class,'store']);
        Route::get('/works/{id}', [ApartmentWorkController::class,'show']);
        Route::put('/works/{id}', [ApartmentWorkController::class,'update']);
        Route::patch('/works/{id}', [ApartmentWorkController::class,'update']);
        Route::delete('/works/{id}', [ApartmentWorkController::class,'destroy']);
    });
});
