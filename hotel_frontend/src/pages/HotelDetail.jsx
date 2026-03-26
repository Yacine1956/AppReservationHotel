import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHotel } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function HotelDetail() {
    const { id }                = useParams();
    const [hotel, setHotel]     = useState(null);
    const [loading, setLoading] = useState(true);
    const { user }              = useAuth();
    const navigate              = useNavigate();

    useEffect(() => {
        getHotel(id)
            .then(res => setHotel(res.data))
            .finally(() => setLoading(false));
    }, [id]);

    const handleBook = (roomId) => {
        if (!user) { navigate('/login'); return; }
        navigate(`/booking/${roomId}`);
    };

    // ── Fonction pour gérer les URLs d'images ──────────────
    const imgSrc = (image) => {
        if (!image) return null;
        if (image.startsWith('http')) return image;
        return `http://localhost:8000${image}`;
    };

    if (loading) return <div style={styles.center}>⏳ Chargement...</div>;
    if (!hotel)  return <div style={styles.center}>Hôtel introuvable</div>;

    return (
        <div style={styles.page}>
            <div style={styles.header}>
                <div style={styles.headerContent}>
                    {imgSrc(hotel.image) ? (
                        <img
                            src={imgSrc(hotel.image)}
                            style={{ width: '120px', height: '120px', borderRadius: '12px', objectFit: 'cover' }}
                            alt={hotel.name}
                            onError={e => { e.target.style.display = 'none'; }}
                        />
                    ) : (
                        <div style={styles.emoji}>🏨</div>
                    )}
                    <div>
                        <h1 style={styles.name}>{hotel.name}</h1>
                        <p style={styles.location}>📍 {hotel.address}, {hotel.city}, {hotel.country}</p>
                        <p style={styles.stars}>{'⭐'.repeat(Math.floor(hotel.star_rating))} {hotel.star_rating}/5</p>
                    </div>
                </div>
            </div>

            <div style={styles.container}>
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>À propos</h2>
                    <p style={styles.desc}>{hotel.description}</p>
                    <div style={styles.contacts}>
                        {hotel.phone && <span>📞 {hotel.phone}</span>}
                        {hotel.email && <span>✉️ {hotel.email}</span>}
                    </div>
                </div>

                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>🛏 Chambres disponibles</h2>
                    <div style={styles.roomsGrid}>
                        {hotel.rooms?.map(room => (
                            <div key={room.id} style={styles.roomCard}>
                                {/* Image chambre */}
                                {imgSrc(room.image) ? (
                                    <img
                                        src={imgSrc(room.image)}
                                        style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }}
                                        alt={room.name}
                                        onError={e => { e.target.style.display = 'none'; }}
                                    />
                                ) : (
                                    <div style={styles.roomImgPlaceholder}>🛏</div>
                                )}
                                <div style={styles.roomHeader}>
                                    <h3 style={styles.roomName}>{room.name}</h3>
                                    <span style={styles.roomType}>{room.type}</span>
                                </div>
                                <p style={styles.roomDesc}>{room.description}</p>
                                {room.amenities && (
                                    <div style={styles.amenities}>
                                        {room.amenities.map((a, i) => (
                                            <span key={i} style={styles.amenity}>✓ {a}</span>
                                        ))}
                                    </div>
                                )}
                                <div style={styles.roomFooter}>
                                    <div>
                                        <span style={styles.price}>
                                            {Number(room.price_per_night).toLocaleString()} FCFA
                                        </span>
                                        <span style={styles.perNight}> / nuit</span>
                                        <p style={styles.capacity}>👥 Max {room.capacity} personnes</p>
                                    </div>
                                    <button style={styles.bookBtn} onClick={() => handleBook(room.id)}>
                                        Réserver
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    page:             { minHeight: '100vh', background: '#f0f4f8' },
    center:           { textAlign: 'center', padding: '100px', fontSize: '20px' },
    header:           { background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', padding: '40px 20px', color: 'white' },
    headerContent:    { maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '24px' },
    emoji:            { fontSize: '80px' },
    name:             { fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' },
    location:         { fontSize: '16px', color: '#93c5fd', marginBottom: '6px' },
    stars:            { fontSize: '18px' },
    container:        { maxWidth: '1200px', margin: '40px auto', padding: '0 20px' },
    section:          { background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
    sectionTitle:     { fontSize: '22px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '16px' },
    desc:             { color: '#555', lineHeight: '1.7', fontSize: '16px' },
    contacts:         { display: 'flex', gap: '24px', marginTop: '16px', color: '#666' },
    roomsGrid:        { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
    roomCard:         { border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px', overflow: 'hidden' },
    roomImgPlaceholder: { background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', height: '180px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px', marginBottom: '12px' },
    roomHeader:       { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
    roomName:         { fontSize: '18px', fontWeight: 'bold', color: '#1e3a5f' },
    roomType:         { background: '#dbeafe', color: '#2563eb', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', textTransform: 'capitalize' },
    roomDesc:         { color: '#666', fontSize: '14px', marginBottom: '12px', lineHeight: '1.5' },
    amenities:        { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' },
    amenity:          { background: '#f0fdf4', color: '#16a34a', padding: '4px 10px', borderRadius: '20px', fontSize: '12px' },
    roomFooter:       { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f0f0f0' },
    price:            { fontSize: '22px', fontWeight: 'bold', color: '#2563eb' },
    perNight:         { color: '#666', fontSize: '14px' },
    capacity:         { color: '#666', fontSize: '13px', marginTop: '4px' },
    bookBtn:          { background: '#2563eb', color: 'white', padding: '10px 20px', borderRadius: '8px', fontSize: '15px', fontWeight: '600', border: 'none', cursor: 'pointer' },
};