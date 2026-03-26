<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = [
        'reservation_id', 'amount', 'method',
        'status', 'transaction_id', 'payment_details'
    ];

    protected $casts = [
        'payment_details' => 'array',
    ];

    // Un paiement appartient à une réservation
    public function reservation()
    {
        return $this->belongsTo(Reservation::class);
    }
}
