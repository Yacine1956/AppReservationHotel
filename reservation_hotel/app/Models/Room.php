<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Room extends Model
{
    protected $fillable = [
        'hotel_id', 'name', 'type', 'description',
        'price_per_night', 'capacity', 'quantity',
        'image', 'amenities', 'is_available'
    ];

    // Convertit automatiquement amenities en tableau PHP
    protected $casts = [
        'amenities' => 'array',
        'is_available' => 'boolean',
    ];

    // Une chambre appartient à un hôtel
    public function hotel()
    {
        return $this->belongsTo(Hotel::class);
    }

    // Une chambre a plusieurs réservations
    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}
