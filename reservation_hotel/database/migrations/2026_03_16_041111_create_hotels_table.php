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
        Schema::create('hotels', function (Blueprint $table) {
            $table->id();
            $table->string('name');                    // Nom de l'hôtel
            $table->text('description');               // Description
            $table->string('address');                 // Adresse
            $table->string('city');                    // Ville
            $table->string('country');                 // Pays
            $table->decimal('star_rating', 2, 1);      // Étoiles ex: 4.5
            $table->string('image')->nullable();       // Photo principale
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('hotels');
    }
};
