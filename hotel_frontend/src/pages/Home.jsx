import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHotels } from '../services/api';

export default function Home() {
    const [hotels, setHotels]   = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch]   = useState('');
    const navigate              = useNavigate();

    useEffect(() => {
        getHotels()
            .then(res => setHotels(res.data))
            .finally(() => setLoading(false));
    }, []);

    const filtered = hotels.filter(h =>
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        h.city.toLowerCase().includes(search.toLowerCase())
    );

    // ── Fonction pour gérer les URLs d'images ──────────────
    const imgSrc = (image) => {
        if (!image) return null;
        if (image.startsWith('http')) return image;
        return `http://localhost:8000${image}`;
    };

    return (
        <div style={styles.page}>
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}>🌍 Trouvez votre hôtel idéal</h1>
                <p style={styles.heroSub}>Réservez facilement parmi nos meilleurs établissements</p>
                <input
                    style={styles.searchInput}
                    placeholder="🔍 Rechercher par nom ou ville..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div style={styles.container}>
                {loading ? (
                    <div style={styles.center}>⏳ Chargement des hôtels...</div>
                ) : filtered.length === 0 ? (
                    <div style={styles.center}>Aucun hôtel trouvé</div>
                ) : (
                    <div style={styles.grid}>
                        {filtered.map(hotel => (
                            <div key={hotel.id} style={styles.card}>
                                <div style={styles.cardImg}>
                                    {imgSrc(hotel.image) ? (
                                        <img
                                            src={imgSrc(hotel.image)}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            alt={hotel.name}
                                            onError={e => {
                                                e.target.style.display = 'none';
                                                e.target.parentElement.innerHTML = '<span style="font-size:60px">🏨</span>';
                                            }}
                                        />
                                    ) : (
                                        <span style={{ fontSize: '60px' }}>🏨</span>
                                    )}
                                </div>
                                <div style={styles.cardBody}>
                                    <div style={styles.stars}>
                                        {'⭐'.repeat(Math.floor(hotel.star_rating))}
                                        <span style={styles.starNum}> {hotel.star_rating}</span>
                                    </div>
                                    <h3 style={styles.hotelName}>{hotel.name}</h3>
                                    <p style={styles.location}>📍 {hotel.city}, {hotel.country}</p>
                                    <p style={styles.desc}>{hotel.description?.substring(0, 100)}...</p>
                                    <div style={styles.cardFooter}>
                                        <span style={styles.rooms}>
                                            🛏 {hotel.rooms?.length || 0} types de chambres
                                        </span>
                                        <button
                                            style={styles.btn}
                                            onClick={() => navigate(`/hotels/${hotel.id}`)}
                                        >
                                            Voir →
                                        </button>
                                    </div>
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
    page:        { minHeight: '100vh', background: '#f0f4f8' },
    hero:        { background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', padding: '60px 20px', textAlign: 'center' },
    heroTitle:   { color: 'white', fontSize: '36px', fontWeight: 'bold', marginBottom: '12px' },
    heroSub:     { color: '#93c5fd', fontSize: '18px', marginBottom: '30px' },
    searchInput: { width: '100%', maxWidth: '500px', padding: '14px 20px', borderRadius: '50px', border: 'none', fontSize: '16px', outline: 'none' },
    container:   { maxWidth: '1200px', margin: '40px auto', padding: '0 20px' },
    grid:        { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' },
    card:        { background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
    cardImg:     { background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '60px', overflow: 'hidden' },
    cardBody:    { padding: '20px' },
    stars:       { marginBottom: '8px' },
    starNum:     { color: '#666', fontSize: '14px' },
    hotelName:   { fontSize: '20px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '6px' },
    location:    { color: '#666', fontSize: '14px', marginBottom: '8px' },
    desc:        { color: '#555', fontSize: '14px', lineHeight: '1.5', marginBottom: '16px' },
    cardFooter:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    rooms:       { color: '#666', fontSize: '13px' },
    btn:         { background: '#2563eb', color: 'white', padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', border: 'none', cursor: 'pointer' },
    center:      { textAlign: 'center', padding: '60px', fontSize: '18px', color: '#666' },
};