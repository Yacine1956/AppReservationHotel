<?php

namespace App\Http\Controllers;

use App\Models\Hotel;
use Illuminate\Http\Request;

class HotelController extends Controller
{
    // Liste tous les hôtels
    public function index(Request $request)
    {
        $query = Hotel::with('rooms');

        // Filtrer par ville si demandé
        if ($request->has('city')) {
            $query->where('city', 'like', '%' . $request->city . '%');
        }

        // Filtrer par nombre d'étoiles
        if ($request->has('stars')) {
            $query->where('star_rating', '>=', $request->stars);
        }

        $hotels = $query->get();

        return response()->json($hotels);
    }

    // Détail d'un hôtel
    public function show($id)
    {
        $hotel = Hotel::with('rooms')->findOrFail($id);

        return response()->json($hotel);
    }
}
