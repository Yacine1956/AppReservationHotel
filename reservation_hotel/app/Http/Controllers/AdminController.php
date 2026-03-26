<?php

namespace App\Http\Controllers;

use App\Models\Hotel;
use App\Models\Room;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    // Vérifie que l'utilisateur est admin
    private function checkAdmin(Request $request)
    {
        if (!$request->user()->is_admin) {
            abort(403, 'Accès refusé');
        }
    }

    // Statistiques globales
    public function stats(Request $request)
    {
        $this->checkAdmin($request);

        return response()->json([
            'total_hotels'       => Hotel::count(),
            'total_rooms'        => Room::count(),
            'total_reservations' => Reservation::count(),
            'total_users'        => User::count(),
            'revenue'            => Reservation::where('status', 'confirmed')->sum('total_price'),
            'pending'            => Reservation::where('status', 'pending')->count(),
            'confirmed'          => Reservation::where('status', 'confirmed')->count(),
            'cancelled'          => Reservation::where('status', 'cancelled')->count(),
        ]);
    }

    // Liste tous les hôtels (admin)
    public function hotels(Request $request)
    {
        $this->checkAdmin($request);
        return response()->json(Hotel::with('rooms')->get());
    }


    // Créer un hôtel avec image
    public function createHotel(Request $request)
    {
        $this->checkAdmin($request);
        $request->validate([
            'name'        => 'required|string',
            'description' => 'required|string',
            'address'     => 'required|string',
            'city'        => 'required|string',
            'country'     => 'required|string',
            'star_rating' => 'required|numeric|min:1|max:5',
            'phone'       => 'nullable|string',
            'email'       => 'nullable|email',
            'image'       => 'nullable|image|max:2048',
        ]);

        $data = $request->except('image');

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('hotels', 'public');
            $data['image'] = '/storage/' . $path;
        }

        $hotel = Hotel::create($data);
        return response()->json($hotel, 201);
    }



    // Modifier un hôtel
    public function updateHotel(Request $request, $id)
    {
        $this->checkAdmin($request);
        $hotel = Hotel::findOrFail($id);
        $hotel->update($request->all());
        return response()->json($hotel);
    }

    // Supprimer un hôtel
    public function deleteHotel(Request $request, $id)
    {
        $this->checkAdmin($request);
        Hotel::findOrFail($id)->delete();
        return response()->json(['message' => 'Hôtel supprimé']);
    }

    // Créer une chambre avec image
    public function createRoom(Request $request)
    {
        $this->checkAdmin($request);
        $request->validate([
            'hotel_id'        => 'required|exists:hotels,id',
            'name'            => 'required|string',
            'type'            => 'required|string',
            'description'     => 'required|string',
            'price_per_night' => 'required|numeric',
            'capacity'        => 'required|integer',
            'quantity'        => 'required|integer',
            'amenities'       => 'nullable|array',
            'image'           => 'nullable|image|max:2048',
        ]);

        $data = $request->except('image');

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('rooms', 'public');
            $data['image'] = '/storage/' . $path;
        }

        if (isset($data['amenities']) && is_string($data['amenities'])) {
            $data['amenities'] = explode(',', $data['amenities']);
        }

        $room = Room::create($data);
        return response()->json($room, 201);
    }

    // Modifier une chambre
    public function updateRoom(Request $request, $id)
    {
        $this->checkAdmin($request);
        $room = Room::findOrFail($id);
        $room->update($request->all());
        return response()->json($room);
    }

    // Supprimer une chambre
    public function deleteRoom(Request $request, $id)
    {
        $this->checkAdmin($request);
        Room::findOrFail($id)->delete();
        return response()->json(['message' => 'Chambre supprimée']);
    }

    // Toutes les réservations
    public function reservations(Request $request)
    {
        $this->checkAdmin($request);
        return response()->json(
            Reservation::with(['user', 'room.hotel', 'payment'])
                ->orderBy('created_at', 'desc')
                ->get()
        );
    }

    // Changer statut réservation
    public function updateReservation(Request $request, $id)
    {
        $this->checkAdmin($request);
        $reservation = Reservation::findOrFail($id);
        $reservation->update(['status' => $request->status]);
        return response()->json($reservation);
    }

    // Tous les utilisateurs
    public function users(Request $request)
    {
        $this->checkAdmin($request);

        $users = User::all()->map(function($user) {
            $user->reservations_count = $user->reservations()->count();
            return $user;
        });

        return response()->json($users);
    }
}
