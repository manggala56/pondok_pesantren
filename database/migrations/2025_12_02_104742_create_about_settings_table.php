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
        Schema::create('about_settings', function (Blueprint $table) {
            $table->id();
            
            // Leader Profile
            $table->string('leader_image')->nullable();
            $table->string('leader_name')->nullable();
            $table->text('leader_message')->nullable();

            // Vision & Mission
            $table->text('vision')->nullable();
            $table->json('mission')->nullable();

            // History
            $table->text('history')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('about_settings');
    }
};
