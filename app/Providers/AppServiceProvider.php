<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Database\Eloquent\Model;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Model::unguard();
        
        try {
            \Illuminate\Support\Facades\View::share('site_settings', \App\Models\SiteSetting::first());
        } catch (\Exception $e) {
            // Ignored during migration or if table doesn't exist yet
        }
    }
}
