import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getReservation } from '../services/api';

export default function Confirmation() {
    const { id }                        = useParams();
    const [reservation, setReservation] = useState(null);
    const [loading, setLoading]         = useState(true);
    const navigate                      = useNavigate();

    useEffect(() => {
        getReservation(id)
            .then(res => setReservation(res.data))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading)      return <div style={styles.center}>⏳ Chargement...</div>;
    if (!reservation) return <div style={styles.center}>Réservation introuvable</div>;

    const room  = reservation.room;
    const hotel = room?.hotel;

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                {/* Bannière succès */}
                <div style={styles.successBanner}>
                    <div style={styles.checkIcon}>✅</div>
                    <h1 style={styles.successTitle}>Réservation confirmée !</h1>
                    <p style={styles.successSub}>
                        Merci pour votre réservation. Un email de vous serra envoyée
                    </p>
                    <div style={styles.refBadge}>
                        Référence : <strong>#{reservation.id}</strong>
                    </div>
                </div>

                {/* Détails */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>📋 Détails de votre séjour</h2>

                    <div style={styles.hotelInfo}>
                        <div style={styles.hotelEmoji}>🏨</div>
                        <div>
                            <p style={styles.hotelName}>{hotel?.name}</p>
                            <p style={styles.hotelCity}>📍 {hotel?.address}, {hotel?.city}</p>
                            {hotel?.phone && <p style={styles.hotelContact}>📞 {hotel.phone}</p>}
                        </div>
                    </div>

                    <div style={styles.divider} />

                    <div style={styles.infoGrid}>
                        <div style={styles.infoBox}>
                            <p style={styles.infoLabel}>🛏 Chambre</p>
                            <p style={styles.infoValue}>{room?.name}</p>
                            <p style={styles.infoSub}>{room?.type}</p>
                        </div>
                        <div style={styles.infoBox}>
                            <p style={styles.infoLabel}>📅 Arrivée</p>
                            <p style={styles.infoValue}>
                                {new Date(reservation.check_in).toLocaleDateString('fr-FR', {
                                    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                                })}
                            </p>
                        </div>
                        <div style={styles.infoBox}>
                            <p style={styles.infoLabel}>📅 Départ</p>
                            <p style={styles.infoValue}>
                                {new Date(reservation.check_out).toLocaleDateString('fr-FR', {
                                    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                                })}
                            </p>
                        </div>
                        <div style={styles.infoBox}>
                            <p style={styles.infoLabel}>👥 Voyageurs</p>
                            <p style={styles.infoValue}>{reservation.guests} personne(s)</p>
                        </div>
                    </div>

                    <div style={styles.divider} />

                    {/* Paiement */}
                    <div style={styles.paymentRow}>
                        <div>
                            <p style={styles.infoLabel}>💳 Paiement</p>
                            <p style={styles.infoValue}>
                                {reservation.payment?.method === 'stripe' ? '💳 Carte bancaire' : '🅿️ PayPal'}
                            </p>
                            <p style={styles.txId}>
                                Transaction : {reservation.payment?.transaction_id}
                            </p>
                        </div>
                        <div style={styles.totalBox}>
                            <p style={styles.totalLabel}>Total payé</p>
                            <p style={styles.totalAmount}>
                                {Number(reservation.total_price).toLocaleString()} FCFA
                            </p>
                        </div>
                    </div>

                    {/* Demandes spéciales */}
                    {reservation.special_requests && (
                        <>
                            <div style={styles.divider} />
                            <p style={styles.infoLabel}>💬 Demandes spéciales</p>
                            <p style={styles.specialText}>{reservation.special_requests}</p>
                        </>
                    )}
                </div>

                {/* Boutons */}
                <div style={styles.actions}>
                    <button
                        style={styles.btnSecondary}
                        onClick={() => navigate('/my-reservations')}
                    >
                        📋 Mes réservations
                    </button>
                    <button
                        style={styles.btnPrimary}
                        onClick={() => navigate('/')}
                    >
                        🏠 Retour à l'accueil
                    </button>
                </div>

            </div>
        </div>
    );
}

const styles = {
    page:          { minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' },
    center:        { textAlign: 'center', padding: '100px', fontSize: '20px' },
    container:     { maxWidth: '750px', margin: '0 auto' },
    successBanner: { background: 'linear-gradient(135deg, #16a34a, #22c55e)', borderRadius: '16px', padding: '40px', textAlign: 'center', marginBottom: '24px', color: 'white' },
    checkIcon:     { fontSize: '60px', marginBottom: '16px' },
    successTitle:  { fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' },
    successSub:    { fontSize: '16px', opacity: 0.9, marginBottom: '16px' },
    refBadge:      { background: 'rgba(255,255,255,0.2)', display: 'inline-block', padding: '8px 20px', borderRadius: '20px', fontSize: '15px' },
    card:          { background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', marginBottom: '24px' },
    cardTitle:     { fontSize: '20px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '20px' },
    hotelInfo:     { display: 'flex', alignItems: 'center', gap: '16px' },
    hotelEmoji:    { fontSize: '50px' },
    hotelName:     { fontWeight: 'bold', fontSize: '18px', color: '#1e3a5f', marginBottom: '4px' },
    hotelCity:     { color: '#666', fontSize: '14px', marginBottom: '2px' },
    hotelContact:  { color: '#666', fontSize: '14px' },
    divider:       { height: '1px', background: '#f0f0f0', margin: '20px 0' },
    infoGrid:      { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
    infoBox:       { background: '#f8fafc', borderRadius: '10px', padding: '14px' },
    infoLabel:     { color: '#666', fontSize: '13px', marginBottom: '6px' },
    infoValue:     { fontWeight: '600', fontSize: '15px', color: '#1e3a5f' },
    infoSub:       { color: '#888', fontSize: '12px', textTransform: 'capitalize', marginTop: '2px' },
    paymentRow:    { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
    txId:          { color: '#888', fontSize: '12px', marginTop: '4px' },
    totalBox:      { textAlign: 'right' },
    totalLabel:    { color: '#666', fontSize: '13px', marginBottom: '6px' },
    totalAmount:   { fontWeight: 'bold', fontSize: '26px', color: '#2563eb' },
    specialText:   { color: '#555', fontSize: '14px', fontStyle: 'italic', marginTop: '6px' },
    actions:       { display: 'flex', gap: '16px', justifyContent: 'center' },
    btnPrimary:    { padding: '12px 28px', background: '#2563eb', color: 'white', borderRadius: '8px', fontSize: '15px', fontWeight: '600', border: 'none', cursor: 'pointer' },
    btnSecondary:  { padding: '12px 28px', background: 'white', color: '#2563eb', borderRadius: '8px', fontSize: '15px', fontWeight: '600', border: '2px solid #2563eb', cursor: 'pointer' },
};