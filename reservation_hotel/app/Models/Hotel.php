<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Hotel extends Model
{
    protected $fillable = [
        'name', 'description', 'address',
        'city', 'country', 'star_rating',
        'image', 'phone', 'email'
    ];

    // Un hôtel a plusieurs chambres
    public function rooms()
    {
        return $this->hasMany(Room::class);
    }
}
