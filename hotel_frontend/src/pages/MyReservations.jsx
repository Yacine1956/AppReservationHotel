import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getReservations, cancelReservation } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function MyReservations() {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading]           = useState(true);
    const { user }                        = useAuth();
    const navigate                        = useNavigate();

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        getReservations()
            .then(res => setReservations(res.data))
            .finally(() => setLoading(false));
    }, [user]);

    const handleCancel = async (id) => {
        if (!window.confirm('Annuler cette réservation ?')) return;
        await cancelReservation(id);
        setReservations(prev =>
            prev.map(r => r.id === id ? {...r, status: 'cancelled'} : r)
        );
    };

    const statusStyle = (status) => {
        const map = {
            pending:   { background: '#fef3c7', color: '#92400e' },
            confirmed: { background: '#d1fae5', color: '#065f46' },
            cancelled: { background: '#fee2e2', color: '#991b1b' },
            completed: { background: '#dbeafe', color: '#1e40af' },
        };
        return map[status] || {};
    };

    const statusLabel = (status) => {
        const map = {
            pending:   '⏳ En attente',
            confirmed: '✅ Confirmée',
            cancelled: '❌ Annulée',
            completed: '🏁 Terminée',
        };
        return map[status] || status;
    };

    if (loading) return <div style={styles.center}>⏳ Chargement...</div>;

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <h1 style={styles.title}>📋 Mes Réservations</h1>

                {reservations.length === 0 ? (
                    <div style={styles.empty}>
                        <div style={styles.emptyIcon}>🏨</div>
                        <p style={styles.emptyText}>Vous n'avez pas encore de réservation</p>
                        <button style={styles.btnPrimary} onClick={() => navigate('/')}>
                            Découvrir nos hôtels
                        </button>
                    </div>
                ) : (
                    <div style={styles.list}>
                        {reservations.map(r => (
                            <div key={r.id} style={styles.card}>
                                <div style={styles.cardLeft}>
                                    <div style={styles.emoji}>🏨</div>
                                </div>
                                <div style={styles.cardBody}>
                                    <div style={styles.cardHeader}>
                                        <div>
                                            <h3 style={styles.hotelName}>
                                                {r.room?.hotel?.name}
                                            </h3>
                                            <p style={styles.roomName}>{r.room?.name}</p>
                                        </div>
                                        <span style={{...styles.statusBadge, ...statusStyle(r.status)}}>
                                            {statusLabel(r.status)}
                                        </span>
                                    </div>

                                    <div style={styles.infoRow}>
                                        <span>📅 {new Date(r.check_in).toLocaleDateString('fr-FR')} → {new Date(r.check_out).toLocaleDateString('fr-FR')}</span>
                                        <span>👥 {r.guests} personne(s)</span>
                                        <span style={styles.price}>
                                            {Number(r.total_price).toLocaleString()} FCFA
                                        </span>
                                    </div>

                                    {r.payment && (
                                        <p style={styles.paymentInfo}>
                                            {r.payment.method === 'stripe' ? '💳' : '🅿️'} Payé par {r.payment.method}
                                        </p>
                                    )}
                                </div>

                                <div style={styles.cardActions}>
                                    <button
                                        style={styles.btnDetail}
                                        onClick={() => navigate(`/confirmation/${r.id}`)}
                                    >
                                        Voir
                                    </button>
                                    {r.status === 'pending' || r.status === 'confirmed' ? (
                                        <button
                                            style={styles.btnCancel}
                                            onClick={() => handleCancel(r.id)}
                                        >
                                            Annuler
                                        </button>
                                    ) : null}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    page:        { minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' },
    center:      { textAlign: 'center', padding: '100px', fontSize: '20px' },
    container:   { maxWidth: '900px', margin: '0 auto' },
    title:       { fontSize: '28px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '30px' },
    empty:       { background: 'white', borderRadius: '16px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
    emptyIcon:   { fontSize: '60px', marginBottom: '16px' },
    emptyText:   { color: '#666', fontSize: '18px', marginBottom: '24px' },
    btnPrimary:  { padding: '12px 28px', background: '#2563eb', color: 'white', borderRadius: '8px', fontSize: '15px', fontWeight: '600', border: 'none', cursor: 'pointer' },
    list:        { display: 'flex', flexDirection: 'column', gap: '16px' },
    card:        { background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: '16px' },
    cardLeft:    { fontSize: '48px', flexShrink: 0 },
    emoji:       { fontSize: '48px' },
    cardBody:    { flex: 1 },
    cardHeader:  { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' },
    hotelName:   { fontWeight: 'bold', fontSize: '18px', color: '#1e3a5f', marginBottom: '2px' },
    roomName:    { color: '#666', fontSize: '14px' },
    statusBadge: { padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap' },
    infoRow:     { display: 'flex', gap: '20px', color: '#555', fontSize: '14px', marginBottom: '8px', flexWrap: 'wrap' },
    price:       { fontWeight: 'bold', color: '#2563eb' },
    paymentInfo: { color: '#888', fontSize: '13px' },
    cardActions: { display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 },
    btnDetail:   { padding: '8px 16px', background: '#dbeafe', color: '#2563eb', borderRadius: '8px', fontSize: '14px', fontWeight: '600', border: 'none', cursor: 'pointer' },
    btnCancel:   { padding: '8px 16px', background: '#fee2e2', color: '#dc2626', borderRadius: '8px', fontSize: '14px', fontWeight: '600', border: 'none', cursor: 'pointer' },
};