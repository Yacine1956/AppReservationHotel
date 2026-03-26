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
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('room_id')->constrained()->onDelete('cascade');
            $table->date('check_in');                  // Date d'arrivée
            $table->date('check_out');                 // Date de départ
            $table->integer('guests');                 // Nombre de personnes
            $table->decimal('total_price', 10, 2);     // Prix total calculé
            $table->enum('status', [
                'pending',      // En attente de paiement
                'confirmed',    // Payée et confirmée
                'cancelled',    // Annulée
                'completed'     // Séjour terminé
            ])->default('pending');
            $table->string('special_requests')->nullable(); // Demandes spéciales
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
