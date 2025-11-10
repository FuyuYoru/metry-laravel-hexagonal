<?php

namespace App\Providers;

use App\Domain\Ports\ApartmentRepositoryInterface;
use App\Domain\Ports\ApartmentWorkRepositoryInterface;
use App\Domain\Ports\UserRepositoryInterface;
use App\Domain\Ports\WorkRepositoryInterface;
use App\Infrastructure\Repositories\EloquentApartmentRepository;
use App\Infrastructure\Repositories\EloquentApartmentWorkRepository;
use App\Infrastructure\Repositories\EloquentUserRepository;
use App\Infrastructure\Repositories\EloquentWorkRepository;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(UserRepositoryInterface::class, EloquentUserRepository::class);
        $this->app->bind(WorkRepositoryInterface::class, EloquentWorkRepository::class);
        $this->app->bind(ApartmentRepositoryInterface::class, EloquentApartmentRepository::class);
        $this->app->bind(ApartmentWorkRepositoryInterface::class, EloquentApartmentWorkRepository::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
