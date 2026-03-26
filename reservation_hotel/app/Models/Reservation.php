<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $fillable = [
        'user_id', 'room_id', 'check_in', 'check_out',
        'guests', 'total_price', 'status', 'special_requests'
    ];

    protected $casts = [
        'check_in' => 'date',
        'check_out' => 'date',
    ];

    // Une réservation appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Une réservation concerne une chambre
    public function room()
    {
        return $this->belongsTo(Room::class);
    }

    // Une réservation a un paiement
    public function payment()
    {
        return $this->hasOne(Payment::class);
    }
}
