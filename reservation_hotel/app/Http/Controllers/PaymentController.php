<?php

namespace App\Http\Controllers;

use App\Mail\ReservationConfirmed;
use App\Models\Payment;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Stripe\Stripe;
use Stripe\PaymentIntent;

class PaymentController extends Controller
{
    // ── Stripe ──────────────────────────────────────────────
    public function createStripeIntent(Request $request)
    {
        $request->validate([
            'reservation_id' => 'required|exists:reservations,id',
        ]);

        $reservation = Reservation::findOrFail($request->reservation_id);

        Stripe::setApiKey(config('services.stripe.secret'));

        $intent = PaymentIntent::create([
            'amount'   => $reservation->total_price * 100,
            'currency' => 'usd',
            'metadata' => ['reservation_id' => $reservation->id],
        ]);

        return response()->json([
            'client_secret' => $intent->client_secret,
        ]);
    }

    public function confirmStripe(Request $request)
    {
        $request->validate([
            'reservation_id' => 'required|exists:reservations,id',
            'transaction_id' => 'required|string',
        ]);

        $reservation = Reservation::findOrFail($request->reservation_id);

        Payment::create([
            'reservation_id' => $reservation->id,
            'amount'         => $reservation->total_price,
            'method'         => 'stripe',
            'status'         => 'completed',
            'transaction_id' => $request->transaction_id,
        ]);

        $reservation->update(['status' => 'confirmed']);

        // ── Envoyer l'email de confirmation ──
        $reservation->load('room.hotel', 'user', 'payment');
        Mail::to($reservation->user->email)
            ->send(new ReservationConfirmed($reservation));

        return response()->json([
            'message'     => 'Paiement confirmé !',
            'reservation' => $reservation,
        ]);
    }

    // ── PayPal ──────────────────────────────────────────────
    public function createPaypalOrder(Request $request)
    {
        $request->validate([
            'reservation_id' => 'required|exists:reservations,id',
        ]);

        return response()->json([
            'order_id' => 'paypal_sim_' . time(),
        ]);
    }

    public function capturePaypal(Request $request)
    {
        $request->validate([
            'reservation_id' => 'required|exists:reservations,id',
            'order_id'       => 'required|string',
        ]);

        $reservation = Reservation::findOrFail($request->reservation_id);

        Payment::create([
            'reservation_id' => $reservation->id,
            'amount'         => $reservation->total_price,
            'method'         => 'paypal',
            'status'         => 'completed',
            'transaction_id' => $request->order_id,
            'payment_details'=> ['simulated' => true],
        ]);

        $reservation->update(['status' => 'confirmed']);

        // ── Envoyer l'email de confirmation ──
        $reservation->load('room.hotel', 'user', 'payment');
        Mail::to($reservation->user->email)
            ->send(new ReservationConfirmed($reservation));

        return response()->json([
            'message'     => 'Paiement PayPal confirmé !',
            'reservation' => $reservation,
        ]);
    }
}
