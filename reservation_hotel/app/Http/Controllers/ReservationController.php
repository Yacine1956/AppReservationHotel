<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Room;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    // Créer une réservation
    public function store(Request $request)
    {
        $request->validate([
            'room_id'          => 'required|exists:rooms,id',
            'check_in'         => 'required|date|after:today',
            'check_out'        => 'required|date|after:check_in',
            'guests'           => 'required|integer|min:1',
            'special_requests' => 'nullable|string',
        ]);

        $room = Room::findOrFail($request->room_id);

        // Calculer le nombre de nuits et le prix total
        $checkIn   = \Carbon\Carbon::parse($request->check_in);
        $checkOut  = \Carbon\Carbon::parse($request->check_out);
        $nights    = $checkIn->diffInDays($checkOut);
        $totalPrice = $nights * $room->price_per_night;

        $reservation = Reservation::create([
            'user_id'          => $request->user()->id,
            'room_id'          => $request->room_id,
            'check_in'         => $request->check_in,
            'check_out'        => $request->check_out,
            'guests'           => $request->guests,
            'total_price'      => $totalPrice,
            'status'           => 'pending',
            'special_requests' => $request->special_requests,
        ]);

        return response()->json([
            'reservation' => $reservation->load('room.hotel'),
            'nights'      => $nights,
            'total_price' => $totalPrice,
        ], 201);
    }

    // Liste des réservations de l'utilisateur connecté
    public function index(Request $request)
    {
        $reservations = Reservation::where('user_id', $request->user()->id)
            ->with(['room.hotel', 'payment'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($reservations);
    }

    // Détail d'une réservation
    public function show(Request $request, $id)
    {
        $reservation = Reservation::where('user_id', $request->user()->id)
            ->with(['room.hotel', 'payment'])
            ->findOrFail($id);

        return response()->json($reservation);
    }

    // Annuler une réservation
    public function cancel(Request $request, $id)
    {
        $reservation = Reservation::where('user_id', $request->user()->id)
            ->findOrFail($id);

        $reservation->update(['status' => 'cancelled']);

        return response()->json([
            'message' => 'Réservation annulée avec succès'
        ]);
    }
}
