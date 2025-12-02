<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('home_settings', function (Blueprint $table) {
            $table->id();
            
            // Welcome Section
            $table->string('welcome_title')->nullable();
            $table->text('welcome_description')->nullable();
            $table->string('welcome_image')->nullable();
            $table->string('leader_name')->nullable();
            $table->string('leader_role')->nullable();

            // Features (Why Choose Us) - JSON
            $table->json('features')->nullable();

            // Video Section
            $table->string('video_title')->nullable();
            $table->string('video_subtitle')->nullable();
            $table->string('video_url')->nullable();
            $table->string('video_bg')->nullable();

            // CTA Section
            $table->string('cta_title')->nullable();
            $table->text('cta_desc')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('home_settings');
    }
};
