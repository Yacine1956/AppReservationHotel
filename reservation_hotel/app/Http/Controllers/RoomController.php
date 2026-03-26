<?php

namespace App\Http\Controllers;

use App\Models\Room;
use App\Models\Reservation;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    // Chambres d'un hôtel avec disponibilité
    public function index(Request $request, $hotelId)
    {
        $rooms = Room::where('hotel_id', $hotelId)
                    ->where('is_available', true)
                    ->get();

        return response()->json($rooms);
    }

    // Vérifier la disponibilité d'une chambre pour des dates
    public function checkAvailability(Request $request, $roomId)
    {
        $request->validate([
            'check_in'  => 'required|date|after:today',
            'check_out' => 'required|date|after:check_in',
        ]);

        // Cherche si une réservation existe déjà sur ces dates
        $conflict = Reservation::where('room_id', $roomId)
            ->where('status', '!=', 'cancelled')
            ->where(function ($query) use ($request) {
                $query->whereBetween('check_in',  [$request->check_in, $request->check_out])
                    ->orWhereBetween('check_out', [$request->check_in, $request->check_out]);
            })
            ->exists();

        return response()->json([
            'available' => !$conflict,
            'room_id'   => $roomId,
            'check_in'  => $request->check_in,
            'check_out' => $request->check_out,
        ]);
    }
}
