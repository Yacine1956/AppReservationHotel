import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api, {
    getAdminStats, getAdminHotels, getAdminReservations,
    getAdminUsers, deleteHotel,
    deleteRoom, updateReservationStatus
} from '../services/api';

// ── Composant HotelsTab ─────────────────────────────────────
function HotelsTab({ hotels, openHotelForm, openRoomForm, handleDeleteHotel, handleDeleteRoom, imgSrc, styles }) {
    const [search, setSearch]               = useState('');
    const [filterStars, setFilterStars]     = useState('');
    const [filterCity, setFilterCity]       = useState('');
    const [page, setPage]                   = useState(1);
    const [expandedHotel, setExpandedHotel] = useState(null);
    const [roomSearch, setRoomSearch]       = useState('');
    const PER_PAGE = 5;

    const cities = [...new Set(hotels.map(h => h.city))].sort();

    const filtered = hotels.filter(h => {
        const matchSearch = h.name.toLowerCase().includes(search.toLowerCase()) ||
                            h.city.toLowerCase().includes(search.toLowerCase()) ||
                            h.country.toLowerCase().includes(search.toLowerCase());
        const matchStars  = filterStars ? Math.floor(h.star_rating) === parseInt(filterStars) : true;
        const matchCity   = filterCity  ? h.city === filterCity : true;
        return matchSearch && matchStars && matchCity;
    });

    const totalPages = Math.ceil(filtered.length / PER_PAGE);
    const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

    const resetFilters = () => {
        setSearch(''); setFilterStars(''); setFilterCity(''); setPage(1);
    };

    return (
        <div>
            {/* Header */}
            <div style={styles.actionBar}>
                <h2 style={styles.sectionTitle}>
                    🏨 Hôtels
                    <span style={tabStyles.badge}>{filtered.length} / {hotels.length}</span>
                </h2>
                <button style={styles.btnAdd} onClick={() => openHotelForm()}>+ Ajouter un hôtel</button>
            </div>

            {/* Barre de recherche */}
            <div style={tabStyles.searchBar}>
                <div style={tabStyles.searchWrapper}>
                    <span style={tabStyles.searchIcon}>🔍</span>
                    <input
                        style={tabStyles.searchInput}
                        placeholder="Rechercher par nom, ville, pays..."
                        value={search}
                        onChange={e => { setSearch(e.target.value); setPage(1); }}
                    />
                    {search && (
                        <button style={tabStyles.clearBtn} onClick={() => { setSearch(''); setPage(1); }}>✕</button>
                    )}
                </div>
                <select
                    style={tabStyles.filterSelect}
                    value={filterCity}
                    onChange={e => { setFilterCity(e.target.value); setPage(1); }}
                >
                    <option value="">📍 Toutes les villes</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select
                    style={tabStyles.filterSelect}
                    value={filterStars}
                    onChange={e => { setFilterStars(e.target.value); setPage(1); }}
                >
                    <option value="">⭐ Toutes étoiles</option>
                    {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} ⭐</option>)}
                </select>
                {(search || filterStars || filterCity) && (
                    <button style={tabStyles.resetBtn} onClick={resetFilters}>🔄 Réinitialiser</button>
                )}
            </div>

            {/* Résultats */}
            {filtered.length === 0 ? (
                <div style={styles.empty}>Aucun hôtel trouvé pour cette recherche</div>
            ) : (
                <>
                    {paginated.map(hotel => (
                        <div key={hotel.id} style={tabStyles.hotelCard}>
                            {/* Header hôtel */}
                            <div style={tabStyles.hotelHeader}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    {imgSrc(hotel.image) ? (
                                        <img src={imgSrc(hotel.image)} style={tabStyles.hotelImg} alt={hotel.name} onError={e => { e.target.style.display='none'; }} />
                                    ) : (
                                        <div style={tabStyles.hotelImgPlaceholder}>🏨</div>
                                    )}
                                    <div>
                                        <h3 style={styles.hotelName}>{hotel.name}</h3>
                                        <p style={styles.hotelMeta}>📍 {hotel.city}, {hotel.country} — {'⭐'.repeat(Math.floor(hotel.star_rating))}</p>
                                        <p style={tabStyles.roomCount}>
                                            🛏 {hotel.rooms?.length || 0} chambre(s)
                                            {hotel.phone && ` · 📞 ${hotel.phone}`}
                                        </p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                                    <button
                                        style={tabStyles.btnExpand}
                                        onClick={() => {
                                            setExpandedHotel(expandedHotel === hotel.id ? null : hotel.id);
                                            setRoomSearch('');
                                        }}
                                    >
                                        {expandedHotel === hotel.id ? '▲ Masquer' : `▼ Chambres (${hotel.rooms?.length || 0})`}
                                    </button>
                                    <button style={styles.btnEdit} onClick={() => openHotelForm(hotel)}>✏️ Modifier</button>
                                    <button style={styles.btnAddRoom} onClick={() => openRoomForm(hotel)}>+ Chambre</button>
                                    <button style={styles.btnDelete} onClick={() => handleDeleteHotel(hotel.id)}>🗑</button>
                                </div>
                            </div>

                            {/* Chambres expandable */}
                            {expandedHotel === hotel.id && (
                                <div style={tabStyles.roomsSection}>
                                    {hotel.rooms?.length > 3 && (
                                        <input
                                            style={tabStyles.roomSearchInput}
                                            placeholder="🔍 Rechercher une chambre..."
                                            value={roomSearch}
                                            onChange={e => setRoomSearch(e.target.value)}
                                        />
                                    )}
                                    {hotel.rooms?.length === 0 ? (
                                        <p style={{ color: '#888', fontSize: '13px', padding: '12px' }}>
                                            Aucune chambre — Cliquez sur "+ Chambre"
                                        </p>
                                    ) : (
                                        <div style={tabStyles.roomsGrid}>
                                            {hotel.rooms
                                                ?.filter(r =>
                                                    r.name.toLowerCase().includes(roomSearch.toLowerCase()) ||
                                                    r.type.toLowerCase().includes(roomSearch.toLowerCase())
                                                )
                                                .map(room => (
                                                    <div key={room.id} style={tabStyles.roomCard}>
                                                        {imgSrc(room.image) && (
                                                            <img
                                                                src={imgSrc(room.image)}
                                                                style={tabStyles.roomImg}
                                                                alt={room.name}
                                                                onError={e => { e.target.style.display='none'; }}
                                                            />
                                                        )}
                                                        <div style={tabStyles.roomCardBody}>
                                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                                <div>
                                                                    <p style={tabStyles.roomName}>{room.name}</p>
                                                                    <span style={tabStyles.roomTypeBadge}>{room.type}</span>
                                                                </div>
                                                                <div style={{ display: 'flex', gap: '4px' }}>
                                                                    <button style={styles.btnEditSm} onClick={() => openRoomForm(hotel, room)}>✏️</button>
                                                                    <button style={styles.btnDeleteSm} onClick={() => handleDeleteRoom(room.id)}>🗑</button>
                                                                </div>
                                                            </div>
                                                            <p style={tabStyles.roomPrice}>{Number(room.price_per_night).toLocaleString()} FCFA/nuit</p>
                                                            <p style={tabStyles.roomMeta}>👥 {room.capacity} pers. · 🛏 {room.quantity} dispo</p>
                                                        </div>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div style={tabStyles.pagination}>
                            <button
                                style={{...tabStyles.pageBtn, opacity: page === 1 ? 0.4 : 1}}
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >← Précédent</button>

                            <div style={tabStyles.pageNumbers}>
                                {[...Array(Math.min(totalPages, 7))].map((_, i) => {
                                    let pageNum;
                                    if (totalPages <= 7) {
                                        pageNum = i + 1;
                                    } else if (page <= 4) {
                                        pageNum = i + 1;
                                    } else if (page >= totalPages - 3) {
                                        pageNum = totalPages - 6 + i;
                                    } else {
                                        pageNum = page - 3 + i;
                                    }
                                    return (
                                        <button
                                            key={pageNum}
                                            style={{...tabStyles.pageNumber, ...(page === pageNum ? tabStyles.pageNumberActive : {})}}
                                            onClick={() => setPage(pageNum)}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                            </div>

                            <button
                                style={{...tabStyles.pageBtn, opacity: page === totalPages ? 0.4 : 1}}
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                            >Suivant →</button>
                        </div>
                    )}

                    <p style={tabStyles.resultsInfo}>
                        Affichage {Math.min((page-1)*PER_PAGE+1, filtered.length)}–{Math.min(page*PER_PAGE, filtered.length)} sur {filtered.length} hôtel(s)
                    </p>
                </>
            )}
        </div>
    );
}

// ── Styles HotelsTab ────────────────────────────────────────
const tabStyles = {
    badge:               { background: '#dbeafe', color: '#2563eb', padding: '2px 10px', borderRadius: '20px', fontSize: '13px', marginLeft: '10px', fontWeight: '600' },
    searchBar:           { display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap', alignItems: 'center' },
    searchWrapper:       { flex: 1, minWidth: '250px', position: 'relative', display: 'flex', alignItems: 'center' },
    searchIcon:          { position: 'absolute', left: '12px', fontSize: '16px', zIndex: 1 },
    searchInput:         { width: '100%', padding: '10px 36px 10px 36px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
    clearBtn:            { position: 'absolute', right: '10px', background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '14px' },
    filterSelect:        { padding: '10px 14px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', background: 'white', cursor: 'pointer' },
    resetBtn:            { padding: '10px 16px', background: '#f3f4f6', color: '#666', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600' },
    hotelCard:           { background: 'white', borderRadius: '16px', padding: '20px', marginBottom: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0' },
    hotelHeader:         { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
    hotelImg:            { width: '70px', height: '70px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 },
    hotelImgPlaceholder: { width: '70px', height: '70px', borderRadius: '10px', background: 'linear-gradient(135deg, #1e3a5f, #2563eb)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', flexShrink: 0 },
    roomCount:           { color: '#888', fontSize: '12px', marginTop: '4px' },
    btnExpand:           { padding: '8px 14px', background: '#f3f4f6', color: '#444', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px' },
    roomsSection:        { marginTop: '16px', paddingTop: '16px', borderTop: '2px dashed #e5e7eb' },
    roomSearchInput:     { width: '100%', padding: '8px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', marginBottom: '12px', outline: 'none', boxSizing: 'border-box' },
    roomsGrid:           { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' },
    roomCard:            { border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden', background: '#fafafa' },
    roomImg:             { width: '100%', height: '100px', objectFit: 'cover' },
    roomCardBody:        { padding: '10px' },
    roomName:            { fontWeight: '600', fontSize: '14px', color: '#1e3a5f', marginBottom: '4px' },
    roomTypeBadge:       { background: '#dbeafe', color: '#2563eb', padding: '2px 8px', borderRadius: '20px', fontSize: '11px', display: 'inline-block', marginBottom: '6px' },
    roomPrice:           { fontWeight: '700', color: '#2563eb', fontSize: '14px' },
    roomMeta:            { color: '#888', fontSize: '12px', marginTop: '4px' },
    pagination:          { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '20px', flexWrap: 'wrap' },
    pageBtn:             { padding: '8px 16px', background: 'white', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600' },
    pageNumbers:         { display: 'flex', gap: '6px' },
    pageNumber:          { width: '36px', height: '36px', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    pageNumberActive:    { background: '#2563eb', color: 'white', border: '1px solid #2563eb' },
    resultsInfo:         { textAlign: 'center', color: '#888', fontSize: '13px', marginTop: '12px' },
};

// ── Composant principal Admin ───────────────────────────────
export default function Admin() {
    const { user }                              = useAuth();
    const navigate                              = useNavigate();
    const [tab, setTab]                         = useState('stats');
    const [stats, setStats]                     = useState(null);
    const [hotels, setHotels]                   = useState([]);
    const [reservations, setReservations]       = useState([]);
    const [users, setUsers]                     = useState([]);
    const [loading, setLoading]                 = useState(true);
    const [showHotelForm, setShowHotelForm]     = useState(false);
    const [showRoomForm, setShowRoomForm]       = useState(false);
    const [editingHotel, setEditingHotel]       = useState(null);
    const [editingRoom, setEditingRoom]         = useState(null);
    const [selectedHotel, setSelectedHotel]     = useState(null);
    const [hotelImageFile, setHotelImageFile]   = useState(null);
    const [roomImageFile, setRoomImageFile]     = useState(null);
    const [errorMsg, setErrorMsg]               = useState('');
    const [successMsg, setSuccessMsg]           = useState('');

    const emptyHotel = { name: '', description: '', address: '', city: '', country: '', star_rating: 4, phone: '', email: '' };
    const emptyRoom  = { hotel_id: '', name: '', type: 'simple', description: '', price_per_night: '', capacity: 2, quantity: 1, amenities: '' };

    const [hotelForm, setHotelForm] = useState(emptyHotel);
    const [roomForm, setRoomForm]   = useState(emptyRoom);

    useEffect(() => {
        if (!user?.is_admin) { navigate('/'); return; }
        loadAll();
    }, [user]);

    const loadAll = async () => {
        setLoading(true);
        try {
            const [s, h, r, u] = await Promise.all([
                getAdminStats(), getAdminHotels(),
                getAdminReservations(), getAdminUsers()
            ]);
            setStats(s.data);
            setHotels(h.data);
            setReservations(r.data);
            setUsers(u.data);
        } catch (err) {
            setErrorMsg('Erreur : ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    const showMsg = (msg) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 4000);
    };

    const openHotelForm = (hotel = null) => {
        setEditingHotel(hotel);
        setHotelForm(hotel ? {
            name: hotel.name, description: hotel.description,
            address: hotel.address, city: hotel.city,
            country: hotel.country, star_rating: hotel.star_rating,
            phone: hotel.phone || '', email: hotel.email || '',
        } : emptyHotel);
        setHotelImageFile(null);
        setShowHotelForm(true);
        setErrorMsg('');
    };

    const openRoomForm = (hotel, room = null) => {
        setSelectedHotel(hotel);
        setEditingRoom(room);
        setRoomForm(room ? {
            hotel_id: hotel.id, name: room.name, type: room.type,
            description: room.description, price_per_night: room.price_per_night,
            capacity: room.capacity, quantity: room.quantity,
            amenities: Array.isArray(room.amenities) ? room.amenities.join(', ') : '',
        } : { ...emptyRoom, hotel_id: hotel.id });
        setRoomImageFile(null);
        setShowRoomForm(true);
        setErrorMsg('');
    };

    const handleSaveHotel = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        try {
            if (hotelImageFile) {
                const formData = new FormData();
                Object.entries(hotelForm).forEach(([k, v]) => { if (v !== null && v !== '') formData.append(k, v); });
                formData.append('image', hotelImageFile);
                if (editingHotel) { formData.append('_method', 'PUT'); await api.post(`/admin/hotels/${editingHotel.id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }); }
                else { await api.post('/admin/hotels', formData, { headers: { 'Content-Type': 'multipart/form-data' } }); }
            } else {
                if (editingHotel) { await api.put(`/admin/hotels/${editingHotel.id}`, hotelForm); }
                else { await api.post('/admin/hotels', hotelForm); }
            }
            setShowHotelForm(false); setEditingHotel(null); setHotelImageFile(null); setHotelForm(emptyHotel);
            showMsg(editingHotel ? '✅ Hôtel modifié !' : '✅ Hôtel créé !');
            loadAll();
        } catch (err) {
            setErrorMsg('Erreur : ' + JSON.stringify(err.response?.data?.errors || err.message));
        }
    };

    const handleDeleteHotel = async (id) => {
        if (!window.confirm('Supprimer cet hôtel et toutes ses chambres ?')) return;
        await deleteHotel(id);
        showMsg('✅ Hôtel supprimé !');
        loadAll();
    };

    const handleSaveRoom = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        try {
            const amenitiesArray = roomForm.amenities ? roomForm.amenities.split(',').map(a => a.trim()).filter(Boolean) : [];
            if (roomImageFile) {
                const formData = new FormData();
                Object.entries(roomForm).forEach(([k, v]) => { if (k === 'amenities') return; if (v !== null && v !== '') formData.append(k, v); });
                amenitiesArray.forEach(a => formData.append('amenities[]', a));
                formData.append('image', roomImageFile);
                if (editingRoom) { formData.append('_method', 'PUT'); await api.post(`/admin/rooms/${editingRoom.id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }); }
                else { await api.post('/admin/rooms', formData, { headers: { 'Content-Type': 'multipart/form-data' } }); }
            } else {
                if (editingRoom) { await api.put(`/admin/rooms/${editingRoom.id}`, { ...roomForm, amenities: amenitiesArray }); }
                else { await api.post('/admin/rooms', { ...roomForm, amenities: amenitiesArray }); }
            }
            setShowRoomForm(false); setEditingRoom(null); setSelectedHotel(null); setRoomImageFile(null); setRoomForm(emptyRoom);
            showMsg(editingRoom ? '✅ Chambre modifiée !' : '✅ Chambre créée !');
            loadAll();
        } catch (err) {
            setErrorMsg('Erreur : ' + JSON.stringify(err.response?.data?.errors || err.message));
        }
    };

    const handleDeleteRoom = async (id) => {
        if (!window.confirm('Supprimer cette chambre ?')) return;
        await deleteRoom(id);
        showMsg('✅ Chambre supprimée !');
        loadAll();
    };

    const handleStatusChange = async (id, status) => {
        await updateReservationStatus(id, status);
        loadAll();
    };

    const statusColor = (s) => ({ pending: '#fef3c7', confirmed: '#d1fae5', cancelled: '#fee2e2', completed: '#dbeafe' }[s] || '#f0f0f0');
    const imgSrc = (img) => img ? (img.startsWith('http') ? img : `http://localhost:8000${img}`) : null;

    if (loading) return <div style={styles.center}>⏳ Chargement...</div>;

    return (
        <div style={styles.page}>

            {/* ── MODALE Hôtel ── */}
            {showHotelForm && (
                <div style={styles.overlay} onClick={() => { setShowHotelForm(false); setEditingHotel(null); }}>
                    <div style={styles.modal} onClick={e => e.stopPropagation()}>
                        <div style={styles.modalHeader}>
                            <h3 style={styles.formTitle}>{editingHotel ? '✏️ Modifier l\'hôtel' : '🏨 Nouvel hôtel'}</h3>
                            <button style={styles.closeBtn} onClick={() => { setShowHotelForm(false); setEditingHotel(null); }}>✕</button>
                        </div>
                        <form onSubmit={handleSaveHotel}>
                            <div style={styles.formGrid}>
                                <div><label style={styles.label}>Nom *</label><input value={hotelForm.name} onChange={e => setHotelForm({...hotelForm, name: e.target.value})} required style={styles.input} placeholder="Ex: Le Grand Hôtel" /></div>
                                <div><label style={styles.label}>Ville *</label><input value={hotelForm.city} onChange={e => setHotelForm({...hotelForm, city: e.target.value})} required style={styles.input} placeholder="Ex: Dakar" /></div>
                                <div><label style={styles.label}>Pays *</label><input value={hotelForm.country} onChange={e => setHotelForm({...hotelForm, country: e.target.value})} required style={styles.input} placeholder="Ex: Sénégal" /></div>
                                <div><label style={styles.label}>Étoiles *</label><select value={hotelForm.star_rating} onChange={e => setHotelForm({...hotelForm, star_rating: e.target.value})} style={styles.input}>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n} ⭐</option>)}</select></div>
                                <div><label style={styles.label}>Téléphone</label><input value={hotelForm.phone} onChange={e => setHotelForm({...hotelForm, phone: e.target.value})} style={styles.input} placeholder="+221 33 000 0000" /></div>
                                <div><label style={styles.label}>Email</label><input type="email" value={hotelForm.email} onChange={e => setHotelForm({...hotelForm, email: e.target.value})} style={styles.input} placeholder="hotel@email.com" /></div>
                            </div>
                            <div style={{marginTop:'12px'}}><label style={styles.label}>Adresse *</label><input value={hotelForm.address} onChange={e => setHotelForm({...hotelForm, address: e.target.value})} required style={styles.input} placeholder="Adresse complète" /></div>
                            <div style={{marginTop:'12px'}}><label style={styles.label}>Description *</label><textarea value={hotelForm.description} onChange={e => setHotelForm({...hotelForm, description: e.target.value})} required style={{...styles.input, height:'80px'}} placeholder="Description..." /></div>
                            <div style={{marginTop:'12px'}}>
                                <label style={styles.label}>Photo</label>
                                <input type="file" accept="image/*" onChange={e => setHotelImageFile(e.target.files[0])} style={styles.input} />
                                {hotelImageFile && <img src={URL.createObjectURL(hotelImageFile)} style={{width:'100%', height:'120px', objectFit:'cover', borderRadius:'8px', marginTop:'8px'}} alt="preview" />}
                                {!hotelImageFile && editingHotel?.image && (<div style={{marginTop:'8px'}}><p style={{fontSize:'12px', color:'#888', marginBottom:'4px'}}>Photo actuelle :</p><img src={imgSrc(editingHotel.image)} style={{width:'100%', height:'120px', objectFit:'cover', borderRadius:'8px'}} alt="actuelle" /></div>)}
                            </div>
                            {errorMsg && <div style={styles.error}>{errorMsg}</div>}
                            <button type="submit" style={{...styles.btnSubmit, width:'100%', marginTop:'16px'}}>{editingHotel ? '✓ Enregistrer les modifications' : '✓ Créer l\'hôtel'}</button>
                        </form>
                    </div>
                </div>
            )}

            {/* ── MODALE Chambre ── */}
            {showRoomForm && selectedHotel && (
                <div style={styles.overlay} onClick={() => { setShowRoomForm(false); setEditingRoom(null); setSelectedHotel(null); }}>
                    <div style={styles.modal} onClick={e => e.stopPropagation()}>
                        <div style={styles.modalHeader}>
                            <h3 style={styles.formTitle}>{editingRoom ? '✏️ Modifier la chambre' : `🛏 Nouvelle chambre — ${selectedHotel.name}`}</h3>
                            <button style={styles.closeBtn} onClick={() => { setShowRoomForm(false); setEditingRoom(null); setSelectedHotel(null); }}>✕</button>
                        </div>
                        <form onSubmit={handleSaveRoom}>
                            <div style={styles.formGrid}>
                                <div><label style={styles.label}>Nom *</label><input value={roomForm.name} onChange={e => setRoomForm({...roomForm, name: e.target.value})} required style={styles.input} placeholder="Ex: Suite Deluxe" /></div>
                                <div><label style={styles.label}>Type *</label><select value={roomForm.type} onChange={e => setRoomForm({...roomForm, type: e.target.value})} style={styles.input}><option value="simple">Simple</option><option value="double">Double</option><option value="suite">Suite</option><option value="familiale">Familiale</option></select></div>
                                <div><label style={styles.label}>Prix / nuit (FCFA) *</label><input type="number" value={roomForm.price_per_night} onChange={e => setRoomForm({...roomForm, price_per_night: e.target.value})} required style={styles.input} placeholder="Ex: 50000" /></div>
                                <div><label style={styles.label}>Capacité *</label><input type="number" value={roomForm.capacity} onChange={e => setRoomForm({...roomForm, capacity: e.target.value})} required style={styles.input} min="1" /></div>
                                <div><label style={styles.label}>Quantité *</label><input type="number" value={roomForm.quantity} onChange={e => setRoomForm({...roomForm, quantity: e.target.value})} required style={styles.input} min="1" /></div>
                            </div>
                            <div style={{marginTop:'12px'}}><label style={styles.label}>Description *</label><textarea value={roomForm.description} onChange={e => setRoomForm({...roomForm, description: e.target.value})} required style={{...styles.input, height:'70px'}} placeholder="Description..." /></div>
                            <div style={{marginTop:'12px'}}><label style={styles.label}>Équipements (séparés par virgule)</label><input value={roomForm.amenities} onChange={e => setRoomForm({...roomForm, amenities: e.target.value})} style={styles.input} placeholder="WiFi, TV, Climatisation, Minibar" /></div>
                            <div style={{marginTop:'12px'}}>
                                <label style={styles.label}>Photo</label>
                                <input type="file" accept="image/*" onChange={e => setRoomImageFile(e.target.files[0])} style={styles.input} />
                                {roomImageFile && <img src={URL.createObjectURL(roomImageFile)} style={{width:'100%', height:'100px', objectFit:'cover', borderRadius:'8px', marginTop:'8px'}} alt="preview" />}
                                {!roomImageFile && editingRoom?.image && (<div style={{marginTop:'8px'}}><p style={{fontSize:'12px', color:'#888', marginBottom:'4px'}}>Photo actuelle :</p><img src={imgSrc(editingRoom.image)} style={{width:'100%', height:'100px', objectFit:'cover', borderRadius:'8px'}} alt="actuelle" /></div>)}
                            </div>
                            {errorMsg && <div style={styles.error}>{errorMsg}</div>}
                            <div style={{display:'flex', gap:'12px', marginTop:'20px'}}>
                                <button type="submit" style={{...styles.btnSubmit, flex:1}}>{editingRoom ? '✓ Enregistrer' : '✓ Créer la chambre'}</button>
                                <button type="button" style={{...styles.btnCancel, flex:1}} onClick={() => { setShowRoomForm(false); setEditingRoom(null); setSelectedHotel(null); }}>Annuler</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div style={styles.container}>
                <h1 style={styles.title}>⚙️ Dashboard Admin</h1>

                {successMsg && <div style={styles.success}>{successMsg}</div>}
                {errorMsg && !showHotelForm && !showRoomForm && <div style={styles.error}>{errorMsg}</div>}

                {/* Tabs */}
                <div style={styles.tabs}>
                    {[
                        { key: 'stats',        label: '📊 Statistiques' },
                        { key: 'hotels',       label: `🏨 Hôtels (${hotels.length})` },
                        { key: 'reservations', label: `📋 Réservations (${reservations.length})` },
                        { key: 'users',        label: `👥 Utilisateurs (${users.length})` },
                    ].map(t => (
                        <button key={t.key} style={{ ...styles.tab, ...(tab === t.key ? styles.tabActive : {}) }} onClick={() => setTab(t.key)}>
                            {t.label}
                        </button>
                    ))}
                </div>

                {/* ── STATS ── */}
                {tab === 'stats' && stats && (
                    <div>
                        <div style={styles.statsGrid}>
                            {[
                                { label: 'Hôtels',       value: stats.total_hotels,       icon: '🏨', color: '#dbeafe' },
                                { label: 'Chambres',     value: stats.total_rooms,        icon: '🛏', color: '#d1fae5' },
                                { label: 'Réservations', value: stats.total_reservations, icon: '📋', color: '#fef3c7' },
                                { label: 'Utilisateurs', value: stats.total_users,        icon: '👥', color: '#fce7f3' },
                            ].map((s, i) => (
                                <div key={i} style={{ ...styles.statCard, background: s.color }}>
                                    <div style={styles.statIcon}>{s.icon}</div>
                                    <div style={styles.statValue}>{s.value}</div>
                                    <div style={styles.statLabel}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                        <div style={styles.revenueCard}>
                            <h2 style={styles.revenueTitle}>💰 Revenus totaux</h2>
                            <p style={styles.revenueAmount}>{Number(stats.revenue).toLocaleString()} FCFA</p>
                            <div style={styles.revenueDetails}>
                                <span style={{ background: '#fef3c7', color: '#92400e', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>⏳ {stats.pending} en attente</span>
                                <span style={{ background: '#d1fae5', color: '#065f46', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>✅ {stats.confirmed} confirmées</span>
                                <span style={{ background: '#fee2e2', color: '#991b1b', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>❌ {stats.cancelled} annulées</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── HOTELS ── avec recherche et pagination */}
                {tab === 'hotels' && (
                    <HotelsTab
                        hotels={hotels}
                        openHotelForm={openHotelForm}
                        openRoomForm={openRoomForm}
                        handleDeleteHotel={handleDeleteHotel}
                        handleDeleteRoom={handleDeleteRoom}
                        imgSrc={imgSrc}
                        styles={styles}
                    />
                )}

                {/* ── RESERVATIONS ── */}
                {tab === 'reservations' && (
                    <div>
                        <h2 style={styles.sectionTitle}>📋 Toutes les réservations</h2>
                        {reservations.length === 0 ? (
                            <div style={styles.empty}>Aucune réservation.</div>
                        ) : (
                            <div style={styles.tableCard}>
                                <table style={styles.table}>
                                    <thead>
                                        <tr style={styles.thead}>
                                            <th style={styles.th}>#</th>
                                            <th style={styles.th}>Client</th>
                                            <th style={styles.th}>Hôtel / Chambre</th>
                                            <th style={styles.th}>Dates</th>
                                            <th style={styles.th}>Total</th>
                                            <th style={styles.th}>Statut</th>
                                            <th style={styles.th}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reservations.map(r => (
                                            <tr key={r.id} style={styles.tr}>
                                                <td style={styles.td}>#{r.id}</td>
                                                <td style={styles.td}>{r.user?.name}</td>
                                                <td style={styles.td}>
                                                    <p style={{fontWeight:'600'}}>{r.room?.hotel?.name}</p>
                                                    <p style={{color:'#888', fontSize:'12px'}}>{r.room?.name}</p>
                                                </td>
                                                <td style={styles.td}>
                                                    {new Date(r.check_in).toLocaleDateString('fr-FR')} →<br/>
                                                    {new Date(r.check_out).toLocaleDateString('fr-FR')}
                                                </td>
                                                <td style={styles.td}>{Number(r.total_price).toLocaleString()} F</td>
                                                <td style={styles.td}><span style={{...styles.statusBadge, background: statusColor(r.status)}}>{r.status}</span></td>
                                                <td style={styles.td}>
                                                    <select value={r.status} onChange={e => handleStatusChange(r.id, e.target.value)} style={styles.selectSm}>
                                                        <option value="pending">pending</option>
                                                        <option value="confirmed">confirmed</option>
                                                        <option value="cancelled">cancelled</option>
                                                        <option value="completed">completed</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* ── USERS ── */}
                {tab === 'users' && (
                    <div>
                        <h2 style={styles.sectionTitle}>👥 Utilisateurs ({users.length})</h2>
                        <div style={styles.tableCard}>
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.thead}>
                                        <th style={styles.th}>#</th>
                                        <th style={styles.th}>Nom</th>
                                        <th style={styles.th}>Email</th>
                                        <th style={styles.th}>Réservations</th>
                                        <th style={styles.th}>Rôle</th>
                                        <th style={styles.th}>Inscrit le</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u.id} style={styles.tr}>
                                            <td style={styles.td}>#{u.id}</td>
                                            <td style={styles.td}>{u.name}</td>
                                            <td style={styles.td}>{u.email}</td>
                                            <td style={styles.td}>{u.reservations_count}</td>
                                            <td style={styles.td}><span style={{...styles.statusBadge, background: u.is_admin ? '#dbeafe' : '#f3f4f6'}}>{u.is_admin ? '👑 Admin' : '👤 User'}</span></td>
                                            <td style={styles.td}>{new Date(u.created_at).toLocaleDateString('fr-FR')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    page:            { minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' },
    center:          { textAlign: 'center', padding: '100px', fontSize: '20px' },
    container:       { maxWidth: '1200px', margin: '0 auto' },
    title:           { fontSize: '28px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '24px' },
    success:         { background: '#d1fae5', color: '#065f46', padding: '12px 20px', borderRadius: '8px', marginBottom: '16px', fontWeight: '600' },
    error:           { background: '#fee2e2', color: '#dc2626', padding: '12px 20px', borderRadius: '8px', marginBottom: '16px' },
    tabs:            { display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' },
    tab:             { padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: 'white', color: '#666', fontWeight: '600', fontSize: '14px' },
    tabActive:       { background: '#2563eb', color: 'white' },
    statsGrid:       { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' },
    statCard:        { borderRadius: '16px', padding: '24px', textAlign: 'center' },
    statIcon:        { fontSize: '36px', marginBottom: '8px' },
    statValue:       { fontSize: '32px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '4px' },
    statLabel:       { color: '#666', fontSize: '14px' },
    revenueCard:     { background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', textAlign: 'center' },
    revenueTitle:    { fontSize: '20px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '12px' },
    revenueAmount:   { fontSize: '40px', fontWeight: 'bold', color: '#2563eb', marginBottom: '16px' },
    revenueDetails:  { display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' },
    actionBar:       { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
    sectionTitle:    { fontSize: '20px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '16px' },
    btnAdd:          { padding: '10px 20px', background: '#2563eb', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600' },
    formTitle:       { fontSize: '18px', fontWeight: 'bold', color: '#1e3a5f' },
    formGrid:        { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px', marginBottom: '12px' },
    label:           { display: 'block', fontWeight: '600', color: '#444', marginBottom: '4px', fontSize: '13px', marginTop: '8px' },
    input:           { width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' },
    btnSubmit:       { padding: '10px 24px', background: '#16a34a', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600' },
    btnCancel:       { padding: '10px 24px', background: '#f3f4f6', color: '#666', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600' },
    empty:           { background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center', color: '#888', marginBottom: '16px' },
    hotelName:       { fontSize: '18px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '4px' },
    hotelMeta:       { color: '#666', fontSize: '14px' },
    btnEdit:         { padding: '8px 14px', background: '#dbeafe', color: '#2563eb', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px' },
    btnEditSm:       { padding: '4px 8px', background: '#dbeafe', color: '#2563eb', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '12px' },
    btnAddRoom:      { padding: '8px 14px', background: '#d1fae5', color: '#065f46', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px' },
    btnDelete:       { padding: '8px 14px', background: '#fee2e2', color: '#dc2626', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '13px' },
    btnDeleteSm:     { padding: '4px 8px', background: '#fee2e2', color: '#dc2626', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '12px' },
    tableCard:       { background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
    table:           { width: '100%', borderCollapse: 'collapse' },
    thead:           { background: '#f8fafc' },
    th:              { padding: '14px 16px', textAlign: 'left', fontWeight: '600', color: '#444', fontSize: '13px', borderBottom: '1px solid #e5e7eb' },
    tr:              { borderBottom: '1px solid #f0f0f0' },
    td:              { padding: '14px 16px', fontSize: '14px', color: '#333' },
    statusBadge:     { padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' },
    selectSm:        { padding: '4px 8px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '13px' },
    overlay:         { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' },
    modal:           { background: 'white', borderRadius: '16px', padding: '30px', width: '100%', maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
    modalHeader:     { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    closeBtn:        { background: '#f3f4f6', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '16px' },
};