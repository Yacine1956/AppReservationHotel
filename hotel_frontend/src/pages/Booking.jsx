import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { createReservation, checkAvailability } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Booking() {
    const { roomId }              = useParams();
    const [room, setRoom]         = useState(null);
    const [hotel, setHotel]       = useState(null);
    const [checkIn, setCheckIn]   = useState(null);
    const [checkOut, setCheckOut] = useState(null);
    const [guests, setGuests]     = useState(1);
    const [special, setSpecial]   = useState('');
    const [loading, setLoading]   = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError]       = useState('');
    const [available, setAvailable] = useState(null);
    const { user }                = useAuth();
    const navigate                = useNavigate();

    // ── Fonction image ──────────────────────────────────────
    const imgSrc = (image) => {
        if (!image) return null;
        if (image.startsWith('http')) return image;
        return `http://localhost:8000${image}`;
    };

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        fetch(`http://localhost:8000/api/hotels`)
            .then(r => r.json())
            .then(hotels => {
                for (const h of hotels) {
                    const found = h.rooms?.find(r => r.id == roomId);
                    if (found) {
                        setRoom(found);
                        setHotel(h);
                        break;
                    }
                }
            })
            .finally(() => setLoading(false));
    }, [roomId]);

    const nights = checkIn && checkOut
        ? Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
        : 0;

    const totalPrice = nights * (room?.price_per_night || 0);

    useEffect(() => {
        if (checkIn && checkOut && room) {
            const cin  = checkIn.toISOString().split('T')[0];
            const cout = checkOut.toISOString().split('T')[0];
            checkAvailability(roomId, { check_in: cin, check_out: cout })
                .then(res => setAvailable(res.data.available))
                .catch(() => setAvailable(null));
        }
    }, [checkIn, checkOut]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!checkIn || !checkOut) { setError('Sélectionnez les dates'); return; }
        if (!available) { setError('Chambre non disponible pour ces dates'); return; }
        setSubmitting(true);
        setError('');
        try {
            const res = await createReservation({
                room_id:          parseInt(roomId),
                check_in:         checkIn.toISOString().split('T')[0],
                check_out:        checkOut.toISOString().split('T')[0],
                guests,
                special_requests: special,
            });
            navigate(`/payment/${res.data.reservation.id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la réservation');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div style={styles.center}>⏳ Chargement...</div>;
    if (!room)   return <div style={styles.center}>Chambre introuvable</div>;

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <h1 style={styles.title}>📅 Réserver une chambre</h1>

                <div style={styles.grid}>
                    {/* Formulaire */}
                    <div style={styles.formCard}>
                        <h2 style={styles.cardTitle}>Sélectionnez vos dates</h2>
                        {error && <div style={styles.error}>{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div style={styles.datesRow}>
                                <div style={styles.dateField}>
                                    <label style={styles.label}>📅 Date d'arrivée</label>
                                    <DatePicker
                                        selected={checkIn}
                                        onChange={date => { setCheckIn(date); setCheckOut(null); }}
                                        minDate={new Date()}
                                        placeholderText="Choisir une date"
                                        dateFormat="dd/MM/yyyy"
                                        className="date-input"
                                    />
                                </div>
                                <div style={styles.dateField}>
                                    <label style={styles.label}>📅 Date de départ</label>
                                    <DatePicker
                                        selected={checkOut}
                                        onChange={date => setCheckOut(date)}
                                        minDate={checkIn || new Date()}
                                        placeholderText="Choisir une date"
                                        dateFormat="dd/MM/yyyy"
                                        className="date-input"
                                        disabled={!checkIn}
                                    />
                                </div>
                            </div>

                            {available !== null && checkIn && checkOut && (
                                <div style={available ? styles.available : styles.unavailable}>
                                    {available ? '✅ Chambre disponible !' : '❌ Chambre non disponible pour ces dates'}
                                </div>
                            )}

                            <label style={styles.label}>👥 Nombre de personnes</label>
                            <select
                                value={guests}
                                onChange={e => setGuests(parseInt(e.target.value))}
                                style={styles.select}
                            >
                                {[...Array(room.capacity)].map((_, i) => (
                                    <option key={i+1} value={i+1}>{i+1} personne{i > 0 ? 's' : ''}</option>
                                ))}
                            </select>

                            <label style={styles.label}>💬 Demandes spéciales (optionnel)</label>
                            <textarea
                                placeholder="Ex: chambre non-fumeur, lit bébé..."
                                value={special}
                                onChange={e => setSpecial(e.target.value)}
                                style={styles.textarea}
                                rows={3}
                            />

                            <button
                                type="submit"
                                style={{ ...styles.btn, opacity: submitting || !available ? 0.7 : 1 }}
                                disabled={submitting || available === false}
                            >
                                {submitting ? '⏳ Création...' : '➡️ Continuer vers le paiement'}
                            </button>
                        </form>
                    </div>

                    {/* Récapitulatif */}
                    <div style={styles.summaryCard}>
                        <h2 style={styles.cardTitle}>📋 Récapitulatif</h2>

                        {/* ── Image hôtel corrigée ── */}
                        <div style={styles.hotelInfo}>
                            {imgSrc(hotel?.image) ? (
                                <img
                                    src={imgSrc(hotel.image)}
                                    style={{ width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover' }}
                                    alt={hotel?.name}
                                    onError={e => { e.target.style.display = 'none'; }}
                                />
                            ) : (
                                <div style={styles.hotelEmoji}>🏨</div>
                            )}
                            <div>
                                <p style={styles.hotelName}>{hotel?.name}</p>
                                <p style={styles.hotelCity}>📍 {hotel?.city}</p>
                            </div>
                        </div>

                        <div style={styles.divider} />

                        {/* ── Image chambre ── */}
                        {imgSrc(room?.image) && (
                            <img
                                src={imgSrc(room.image)}
                                style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }}
                                alt={room.name}
                                onError={e => { e.target.style.display = 'none'; }}
                            />
                        )}

                        <div style={styles.roomInfo}>
                            <p style={styles.roomName}>{room.name}</p>
                            <span style={styles.roomType}>{room.type}</span>
                        </div>

                        <div style={styles.amenities}>
                            {room.amenities?.map((a, i) => (
                                <span key={i} style={styles.amenity}>✓ {a}</span>
                            ))}
                        </div>

                        <div style={styles.divider} />

                        <div style={styles.priceRows}>
                            <div style={styles.priceRow}>
                                <span>Prix / nuit</span>
                                <span>{Number(room.price_per_night).toLocaleString()} FCFA</span>
                            </div>
                            <div style={styles.priceRow}>
                                <span>Nombre de nuits</span>
                                <span>{nights} nuit{nights > 1 ? 's' : ''}</span>
                            </div>
                            <div style={styles.divider} />
                            <div style={{...styles.priceRow, ...styles.totalRow}}>
                                <span>TOTAL</span>
                                <span style={styles.totalPrice}>
                                    {Number(totalPrice).toLocaleString()} FCFA
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .date-input {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    font-size: 15px;
                    outline: none;
                    cursor: pointer;
                }
                .date-input:focus { border-color: #2563eb; }
                .react-datepicker-wrapper { width: 100%; }
            `}</style>
        </div>
    );
}

const styles = {
    page:        { minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' },
    center:      { textAlign: 'center', padding: '100px', fontSize: '20px' },
    container:   { maxWidth: '1100px', margin: '0 auto' },
    title:       { fontSize: '28px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '30px' },
    grid:        { display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' },
    formCard:    { background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
    summaryCard: { background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', height: 'fit-content' },
    cardTitle:   { fontSize: '20px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '20px' },
    label:       { display: 'block', fontWeight: '600', color: '#444', marginBottom: '8px', marginTop: '16px' },
    datesRow:    { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
    dateField:   { display: 'flex', flexDirection: 'column' },
    select:      { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', marginTop: '4px' },
    textarea:    { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', marginTop: '4px', resize: 'vertical' },
    btn:         { width: '100%', padding: '14px', background: '#2563eb', color: 'white', borderRadius: '8px', fontSize: '16px', fontWeight: '600', marginTop: '24px', border: 'none', cursor: 'pointer' },
    error:       { background: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginBottom: '16px' },
    available:   { background: '#f0fdf4', color: '#16a34a', padding: '10px', borderRadius: '8px', marginTop: '12px', fontWeight: '600' },
    unavailable: { background: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginTop: '12px', fontWeight: '600' },
    hotelInfo:   { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' },
    hotelEmoji:  { fontSize: '40px' },
    hotelName:   { fontWeight: 'bold', fontSize: '16px', color: '#1e3a5f' },
    hotelCity:   { color: '#666', fontSize: '14px' },
    divider:     { height: '1px', background: '#f0f0f0', margin: '16px 0' },
    roomInfo:    { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
    roomName:    { fontWeight: 'bold', fontSize: '16px', color: '#333' },
    roomType:    { background: '#dbeafe', color: '#2563eb', padding: '4px 10px', borderRadius: '20px', fontSize: '12px' },
    amenities:   { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' },
    amenity:     { background: '#f0fdf4', color: '#16a34a', padding: '3px 8px', borderRadius: '20px', fontSize: '12px' },
    priceRows:   { display: 'flex', flexDirection: 'column', gap: '8px' },
    priceRow:    { display: 'flex', justifyContent: 'space-between', color: '#555', fontSize: '15px' },
    totalRow:    { fontWeight: 'bold', fontSize: '17px', color: '#1e3a5f' },
    totalPrice:  { color: '#2563eb', fontSize: '20px' },
};