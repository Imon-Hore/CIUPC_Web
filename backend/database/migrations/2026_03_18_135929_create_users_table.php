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
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('phone')->nullable();
            $table->string('enrollment_id')->unique()->nullable();
            $table->string('department')->nullable();
            $table->string('year_semester')->nullable();
            $table->boolean('is_member')->default(false);
            $table->enum('role', ['guest', 'member', 'admin', 'super_admin'])->default('guest');
            $table->enum('membership_status', ['pending', 'active', 'inactive'])->default('pending');
            $table->timestamp('membership_registered_at')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
