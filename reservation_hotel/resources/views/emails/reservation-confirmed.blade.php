<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: 'Segoe UI', sans-serif; background: #f0f4f8; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #1e3a5f, #2563eb); padding: 40px; text-align: center; color: white; }
        .header h1 { margin: 0; font-size: 28px; }
        .header p { margin: 10px 0 0; opacity: 0.9; }
        .checkmark { font-size: 60px; margin-bottom: 16px; }
        .body { padding: 40px; }
        .greeting { font-size: 18px; color: #333; margin-bottom: 24px; }
        .ref-box { background: #eff6ff; border: 2px solid #2563eb; border-radius: 12px; padding: 16px; text-align: center; margin-bottom: 24px; }
        .ref-box p { margin: 0; color: #666; font-size: 14px; }
        .ref-box strong { font-size: 24px; color: #2563eb; display: block; margin-top: 4px; }
        .section { margin-bottom: 24px; }
        .section h3 { color: #1e3a5f; font-size: 16px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #f0f0f0; }
        .info-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f9f9f9; }
        .info-label { color: #666; font-size: 14px; }
        .info-value { font-weight: 600; color: #333; font-size: 14px; }
        .total-box { background: #1e3a5f; color: white; border-radius: 12px; padding: 20px; text-align: center; margin: 24px 0; }
        .total-box p { margin: 0; opacity: 0.8; font-size: 14px; }
        .total-box strong { font-size: 32px; display: block; margin-top: 4px; }
        .amenities { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
        .amenity { background: #f0fdf4; color: #16a34a; padding: 4px 10px; border-radius: 20px; font-size: 12px; }
        .info-box { background: #fef3c7; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
        .info-box p { margin: 0; color: #92400e; font-size: 13px; }
        .footer { background: #f8fafc; padding: 24px; text-align: center; }
        .footer p { color: #888; font-size: 12px; margin: 4px 0; }
        .footer strong { color: #1e3a5f; }
    </style>
</head>
<body>
    <div class="container">

        <!-- Header -->
        <div class="header">
            <div class="checkmark">✅</div>
            <h1>Réservation confirmée !</h1>
            <p>Merci pour votre confiance, {{ $reservation->user->name }}</p>
        </div>

        <!-- Body -->
        <div class="body">
            <p class="greeting">
                Bonjour <strong>{{ $reservation->user->name }}</strong>,<br>
                Votre réservation a été confirmée avec succès. Voici le récapitulatif de votre séjour.
            </p>

            <!-- Référence -->
            <div class="ref-box">
                <p>Numéro de réservation</p>
                <strong>#{{ $reservation->id }}</strong>
            </div>

            <!-- Hôtel -->
            <div class="section">
                <h3>🏨 Hôtel</h3>
                <div class="info-row">
                    <span class="info-label">Nom</span>
                    <span class="info-value">{{ $reservation->room->hotel->name }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Adresse</span>
                    <span class="info-value">{{ $reservation->room->hotel->address }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Ville</span>
                    <span class="info-value">{{ $reservation->room->hotel->city }}, {{ $reservation->room->hotel->country }}</span>
                </div>
                @if($reservation->room->hotel->phone)
                <div class="info-row">
                    <span class="info-label">Téléphone</span>
                    <span class="info-value">{{ $reservation->room->hotel->phone }}</span>
                </div>
                @endif
            </div>

            <!-- Chambre -->
            <div class="section">
                <h3>🛏 Chambre</h3>
                <div class="info-row">
                    <span class="info-label">Type</span>
                    <span class="info-value">{{ $reservation->room->name }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Capacité</span>
                    <span class="info-value">{{ $reservation->room->capacity }} personnes max</span>
                </div>
                @if($reservation->room->amenities)
                <div style="margin-top: 8px;">
                    <span class="info-label">Équipements :</span>
                    <div class="amenities">
                        @foreach($reservation->room->amenities as $amenity)
                            <span class="amenity">✓ {{ $amenity }}</span>
                        @endforeach
                    </div>
                </div>
                @endif
            </div>

            <!-- Dates -->
            <div class="section">
                <h3>📅 Détails du séjour</h3>
                <div class="info-row">
                    <span class="info-label">Arrivée</span>
                    <span class="info-value">{{ \Carbon\Carbon::parse($reservation->check_in)->format('d/m/Y') }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Départ</span>
                    <span class="info-value">{{ \Carbon\Carbon::parse($reservation->check_out)->format('d/m/Y') }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Durée</span>
                    <span class="info-value">
                        {{ \Carbon\Carbon::parse($reservation->check_in)->diffInDays($reservation->check_out) }} nuit(s)
                    </span>
                </div>
                <div class="info-row">
                    <span class="info-label">Voyageurs</span>
                    <span class="info-value">{{ $reservation->guests }} personne(s)</span>
                </div>
                @if($reservation->special_requests)
                <div class="info-row">
                    <span class="info-label">Demandes spéciales</span>
                    <span class="info-value">{{ $reservation->special_requests }}</span>
                </div>
                @endif
            </div>

            <!-- Paiement -->
            <div class="section">
                <h3>💳 Paiement</h3>
                <div class="info-row">
                    <span class="info-label">Méthode</span>
                    <span class="info-value">
                        {{ $reservation->payment->method === 'stripe' ? '💳 Carte bancaire' : '🅿️ PayPal' }}
                    </span>
                </div>
                <div class="info-row">
                    <span class="info-label">Statut</span>
                    <span class="info-value" style="color: #16a34a;">✅ Payé</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Transaction</span>
                    <span class="info-value" style="font-size: 12px;">{{ $reservation->payment->transaction_id }}</span>
                </div>
            </div>

            <!-- Total -->
            <div class="total-box">
                <p>Montant total payé</p>
                <strong>{{ number_format($reservation->total_price, 0, ',', ' ') }} FCFA</strong>
            </div>

            <!-- Info importante -->
            <div class="info-box">
                <p>
                    ℹ️ <strong>Informations importantes :</strong><br>
                    • L'enregistrement se fait à partir de 14h00<br>
                    • Le départ doit s'effectuer avant 12h00<br>
                    • Veuillez présenter cet email à votre arrivée<br>
                    • Pour toute modification : {{ $reservation->room->hotel->email ?? 'contact@hotelreserv.com' }}
                </p>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p><strong>🏨 HôtelReserv</strong></p>
            <p>Cet email a été envoyé automatiquement, merci de ne pas y répondre.</p>
            <p>© 2026 HôtelReserv — Tous droits réservés</p>
        </div>

    </div>
</body>
</html>
