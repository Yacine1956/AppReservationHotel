import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getReservation, confirmStripe, capturePaypal, confirmOnsite } from '../services/api';

export default function Payment() {
    const { reservationId }             = useParams();
    const [reservation, setReservation] = useState(null);
    const [loading, setLoading]         = useState(true);
    const [method, setMethod]           = useState('stripe');
    const [step, setStep]               = useState('form');
    const [error, setError]             = useState('');
    const [cardForm, setCardForm]       = useState({
        number: '', name: '', expiry: '', cvv: ''
    });
    const [paypalEmail, setPaypalEmail] = useState('');
    const navigate                      = useNavigate();

    useEffect(() => {
        getReservation(reservationId)
            .then(res => setReservation(res.data))
            .finally(() => setLoading(false));
    }, [reservationId]);

    const formatCard = (val) => {
        return val.replace(/\D/g, '').slice(0, 16)
            .replace(/(.{4})/g, '$1 ').trim();
    };

    const formatExpiry = (val) => {
        return val.replace(/\D/g, '').slice(0, 4)
            .replace(/^(\d{2})(\d)/, '$1/$2');
    };

    const validateCard = () => {
        const num = cardForm.number.replace(/\s/g, '');
        if (num.length !== 16)          return 'Numéro de carte invalide (16 chiffres requis)';
        if (!cardForm.name.trim())      return 'Nom du titulaire requis';
        if (cardForm.expiry.length < 5) return 'Date d\'expiration invalide';
        if (cardForm.cvv.length < 3)    return 'CVV invalide';
        return null;
    };

    // ── Fonction image ──────────────────────────────────────
    const imgSrc = (image) => {
        if (!image) return null;
        if (image.startsWith('http')) return image;
        return `http://localhost:8000${image}`;
    };

    // ── Stripe ──────────────────────────────────────────────
    const handleStripePayment = async () => {
        const err = validateCard();
        if (err) { setError(err); return; }
        setError('');
        setStep('processing');
        await new Promise(r => setTimeout(r, 3000));
        try {
            await confirmStripe({
                reservation_id: reservation.id,
                transaction_id: 'stripe_sim_' + Date.now(),
            });
            setStep('success');
            setTimeout(() => navigate(`/confirmation/${reservation.id}`), 2000);
        } catch (e) {
            setStep('form');
            setError('Erreur lors de la confirmation');
        }
    };

    // ── PayPal ──────────────────────────────────────────────
    const handlePaypalPayment = async () => {
        if (!paypalEmail.includes('@')) {
            setError('Email PayPal invalide');
            return;
        }
        setError('');
        setStep('processing');
        await new Promise(r => setTimeout(r, 3000));
        try {
            await capturePaypal({
                reservation_id: reservation.id,
                order_id: 'paypal_sim_' + Date.now(),
            });
            setStep('success');
            setTimeout(() => navigate(`/confirmation/${reservation.id}`), 2000);
        } catch (e) {
            setStep('form');
            setError('Erreur lors de la confirmation PayPal');
        }
    };

    // ── Payer à l'arrivée ───────────────────────────────────
    const handleOnsitePayment = async () => {
        setError('');
        setStep('processing');
        await new Promise(r => setTimeout(r, 2000));
        try {
            await confirmOnsite({
                reservation_id: reservation.id,
            });
            setStep('success_onsite');
            setTimeout(() => navigate(`/confirmation/${reservation.id}`), 2000);
        } catch (e) {
            setStep('form');
            setError('Erreur lors de la confirmation');
        }
    };

    if (loading)      return <div style={styles.center}>⏳ Chargement...</div>;
    if (!reservation) return <div style={styles.center}>Réservation introuvable</div>;

    const room  = reservation.room;
    const hotel = room?.hotel;

    // ── Écran de traitement ─────────────────────────────────
    if (step === 'processing') return (
        <div style={styles.processingPage}>
            <div style={styles.processingCard}>
                <div style={styles.spinner}></div>
                <h2 style={styles.processingTitle}>Traitement en cours...</h2>
                <p style={styles.processingText}>
                    {method === 'stripe'  && '🔒 Connexion sécurisée avec votre banque...'}
                    {method === 'paypal'  && '🔒 Connexion à PayPal...'}
                    {method === 'onsite'  && '🏨 Confirmation de votre réservation...'}
                </p>
                <div style={styles.processingSteps}>
                    <div style={styles.processingStep}>✅ Vérification des informations</div>
                    <div style={styles.processingStep}>✅ Connexion sécurisée établie</div>
                    <div style={{...styles.processingStep, color: '#2563eb'}}>⏳ Confirmation en cours...</div>
                </div>
            </div>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
    );

    // ── Écran succès paiement ───────────────────────────────
    if (step === 'success') return (
        <div style={styles.processingPage}>
            <div style={styles.successCard}>
                <div style={styles.successIcon}>✅</div>
                <h2 style={styles.successTitle}>Paiement accepté !</h2>
                <p style={styles.successText}>
                    {Number(reservation.total_price).toLocaleString()} FCFA débités avec succès
                </p>
                <p style={styles.redirectText}>Redirection vers la confirmation...</p>
            </div>
        </div>
    );

    // ── Écran succès payer à l'arrivée ──────────────────────
    if (step === 'success_onsite') return (
        <div style={styles.processingPage}>
            <div style={styles.successCard}>
                <div style={styles.successIcon}>🏨</div>
                <h2 style={styles.successTitle}>Réservation confirmée !</h2>
                <p style={styles.successText}>
                    Vous paierez {Number(reservation.total_price).toLocaleString()} FCFA à l'arrivée
                </p>
                <p style={styles.redirectText}>Redirection vers la confirmation...</p>
            </div>
        </div>
    );

    // ── Formulaire principal ────────────────────────────────
    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <h1 style={styles.title}>💳 Paiement sécurisé</h1>

                <div style={styles.grid}>
                    <div style={styles.card}>

                        {/* Sélection méthode */}
                        <div style={styles.methodsGrid}>
                            <div
                                style={{...styles.methodCard, ...(method === 'stripe' ? styles.methodActive : {})}}
                                onClick={() => { setMethod('stripe'); setError(''); }}
                            >
                                {method === 'stripe' && <div style={styles.methodCheck}>✓</div>}
                                <div style={styles.methodIcon}>💳</div>
                                <p style={styles.methodName}>Carte bancaire</p>
                                <p style={styles.methodSub}>Visa · Mastercard · Amex</p>
                            </div>
                            <div
                                style={{...styles.methodCard, ...(method === 'paypal' ? styles.methodActive : {})}}
                                onClick={() => { setMethod('paypal'); setError(''); }}
                            >
                                {method === 'paypal' && <div style={styles.methodCheck}>✓</div>}
                                <div style={styles.methodIcon}>🅿️</div>
                                <p style={styles.methodName}>PayPal</p>
                                <p style={styles.methodSub}>Paiement en ligne sécurisé</p>
                            </div>
                            <div
                                style={{...styles.methodCard, ...(method === 'onsite' ? styles.methodActive : {})}}
                                onClick={() => { setMethod('onsite'); setError(''); }}
                            >
                                {method === 'onsite' && <div style={styles.methodCheck}>✓</div>}
                                <div style={styles.methodIcon}>🏨</div>
                                <p style={styles.methodName}>Payer à l'arrivée</p>
                                <p style={styles.methodSub}>Espèces ou carte à l'hôtel</p>
                            </div>
                        </div>

                        {error && <div style={styles.error}>{error}</div>}

                        {/* ── Stripe ── */}
                        {method === 'stripe' && (
                            <div>
                                <div style={styles.secureBar}>
                                    🔒 Connexion SSL sécurisée · Powered by Stripe
                                </div>
                                <label style={styles.label}>Numéro de carte</label>
                                <div style={styles.inputWrapper}>
                                    <input
                                        style={styles.input}
                                        placeholder="1234 5678 9012 3456"
                                        value={cardForm.number}
                                        onChange={e => setCardForm({...cardForm, number: formatCard(e.target.value)})}
                                        maxLength={19}
                                    />
                                    <span style={styles.inputIcon}>💳</span>
                                </div>
                                <label style={styles.label}>Nom sur la carte</label>
                                <input
                                    style={styles.inputFull}
                                    placeholder="YACINE SARR"
                                    value={cardForm.name}
                                    onChange={e => setCardForm({...cardForm, name: e.target.value.toUpperCase()})}
                                />
                                <div style={styles.cardRow}>
                                    <div>
                                        <label style={styles.label}>Date d'expiration</label>
                                        <input
                                            style={styles.inputFull}
                                            placeholder="MM/AA"
                                            value={cardForm.expiry}
                                            onChange={e => setCardForm({...cardForm, expiry: formatExpiry(e.target.value)})}
                                            maxLength={5}
                                        />
                                    </div>
                                    <div>
                                        <label style={styles.label}>CVV</label>
                                        <div style={styles.inputWrapper}>
                                            <input
                                                style={styles.input}
                                                placeholder="123"
                                                value={cardForm.cvv}
                                                onChange={e => setCardForm({...cardForm, cvv: e.target.value.replace(/\D/g, '').slice(0, 4)})}
                                                maxLength={4}
                                                type="password"
                                            />
                                            <span style={styles.inputIcon}>🔒</span>
                                        </div>
                                    </div>
                                </div>
                                <div style={styles.testInfo}>
                                    💡 Carte de test : <strong>4242 4242 4242 4242</strong> · 12/26 · 123
                                </div>
                                <button style={styles.payBtn} onClick={handleStripePayment}>
                                    🔒 Payer {Number(reservation.total_price).toLocaleString()} FCFA
                                </button>
                            </div>
                        )}

                        {/* ── PayPal ── */}
                        {method === 'paypal' && (
                            <div>
                                <div style={styles.paypalHeader}>
                                    <div style={styles.paypalLogo}>🅿️ PayPal</div>
                                    <p style={styles.paypalSub}>Connectez-vous à votre compte PayPal</p>
                                </div>
                                <div style={styles.secureBar}>
                                    🔒 Connexion sécurisée · paypal.com
                                </div>
                                <label style={styles.label}>Email PayPal</label>
                                <input
                                    style={styles.inputFull}
                                    type="email"
                                    placeholder="votre@email.com"
                                    value={paypalEmail}
                                    onChange={e => setPaypalEmail(e.target.value)}
                                />
                                <label style={styles.label}>Mot de passe PayPal</label>
                                <input
                                    style={styles.inputFull}
                                    type="password"
                                    placeholder="••••••••"
                                    defaultValue="simulation"
                                />
                                <div style={styles.testInfo}>
                                    💡 Email de test : <strong>test@paypal.com</strong>
                                </div>
                                <button style={styles.paypalBtn} onClick={handlePaypalPayment}>
                                    🅿️ Payer avec PayPal — {Number(reservation.total_price).toLocaleString()} FCFA
                                </button>
                            </div>
                        )}

                        {/* ── Payer à l'arrivée ── */}
                        {method === 'onsite' && (
                            <div>
                                <div style={styles.onsiteHeader}>
                                    <div style={styles.onsiteIcon}>🏨</div>
                                    <h3 style={styles.onsiteTitle}>Paiement à l'arrivée</h3>
                                    <p style={styles.onsiteSub}>
                                        Aucun paiement requis maintenant. Vous réglerez directement à l'hôtel.
                                    </p>
                                </div>
                                <div style={styles.onsiteInfo}>
                                    <div style={styles.onsiteRow}>
                                        <span>💵</span>
                                        <span>Espèces acceptées</span>
                                    </div>
                                    <div style={styles.onsiteRow}>
                                        <span>💳</span>
                                        <span>Carte bancaire acceptée à l'hôtel</span>
                                    </div>
                                    <div style={styles.onsiteRow}>
                                        <span>📅</span>
                                        <span>Règlement le jour de l'arrivée</span>
                                    </div>
                                    <div style={styles.onsiteRow}>
                                        <span>❌</span>
                                        <span>Annulation gratuite avant l'arrivée</span>
                                    </div>
                                </div>
                                <div style={styles.onsiteWarning}>
                                    ⚠️ Votre chambre sera réservée mais non garantie.
                                    Veuillez arriver avant <strong>18h00</strong> ou contacter l'hôtel.
                                </div>
                                <button style={styles.onsiteBtn} onClick={handleOnsitePayment}>
                                    🏨 Confirmer — Payer à l'arrivée
                                </button>
                            </div>
                        )}
                    </div>

                    {/* ── Récapitulatif ── */}
                    <div style={styles.summaryCard}>
                        <h2 style={styles.cardTitle}>📋 Récapitulatif</h2>

                        {/* Image hôtel corrigée */}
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

                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Chambre</span>
                            <span style={styles.infoValue}>{room?.name}</span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Arrivée</span>
                            <span style={styles.infoValue}>
                                {new Date(reservation.check_in).toLocaleDateString('fr-FR')}
                            </span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Départ</span>
                            <span style={styles.infoValue}>
                                {new Date(reservation.check_out).toLocaleDateString('fr-FR')}
                            </span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Voyageurs</span>
                            <span style={styles.infoValue}>{reservation.guests} personne(s)</span>
                        </div>

                        <div style={styles.divider} />

                        <div style={styles.totalBox}>
                            <span style={styles.totalLabel}>Total</span>
                            <span style={styles.totalAmount}>
                                {Number(reservation.total_price).toLocaleString()} FCFA
                            </span>
                        </div>

                        <div style={styles.secureBox}>
                            🔒 Paiement 100% sécurisé
                        </div>

                        <div style={styles.cardsRow}>
                            <span>💳 Visa</span>
                            <span>💳 Mastercard</span>
                            <span>🅿️ PayPal</span>
                            <span>🏨 Sur place</span>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

const styles = {
    page:            { minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' },
    center:          { textAlign: 'center', padding: '100px', fontSize: '20px' },
    container:       { maxWidth: '1100px', margin: '0 auto' },
    title:           { fontSize: '28px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '30px' },
    grid:            { display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px' },
    card:            { background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
    summaryCard:     { background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', height: 'fit-content' },
    cardTitle:       { fontSize: '20px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '20px' },
    methodsGrid:     { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '24px' },
    methodCard:      { border: '2px solid #e5e7eb', borderRadius: '12px', padding: '16px', textAlign: 'center', cursor: 'pointer', position: 'relative', transition: 'all 0.2s' },
    methodActive:    { border: '2px solid #2563eb', background: '#eff6ff' },
    methodCheck:     { position: 'absolute', top: '8px', right: '8px', background: '#2563eb', color: 'white', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px' },
    methodIcon:      { fontSize: '28px', marginBottom: '6px' },
    methodName:      { fontWeight: 'bold', color: '#1e3a5f', fontSize: '14px', marginBottom: '2px' },
    methodSub:       { color: '#888', fontSize: '11px' },
    error:           { background: '#fee2e2', color: '#dc2626', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' },
    secureBar:       { background: '#f0fdf4', color: '#16a34a', padding: '10px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', marginBottom: '20px', textAlign: 'center' },
    label:           { display: 'block', fontWeight: '600', color: '#444', marginBottom: '6px', fontSize: '14px', marginTop: '14px' },
    inputWrapper:    { position: 'relative' },
    input:           { width: '100%', padding: '11px 40px 11px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', outline: 'none', boxSizing: 'border-box' },
    inputFull:       { width: '100%', padding: '11px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', outline: 'none', boxSizing: 'border-box' },
    inputIcon:       { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' },
    cardRow:         { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
    testInfo:        { background: '#fef3c7', color: '#92400e', padding: '10px 14px', borderRadius: '8px', fontSize: '12px', marginTop: '16px', marginBottom: '4px' },
    payBtn:          { width: '100%', padding: '14px', background: '#2563eb', color: 'white', borderRadius: '8px', fontSize: '16px', fontWeight: '700', border: 'none', cursor: 'pointer', marginTop: '20px' },
    paypalHeader:    { textAlign: 'center', marginBottom: '16px' },
    paypalLogo:      { fontSize: '28px', fontWeight: 'bold', color: '#003087', marginBottom: '4px' },
    paypalSub:       { color: '#666', fontSize: '13px' },
    paypalBtn:       { width: '100%', padding: '14px', background: '#0070ba', color: 'white', borderRadius: '8px', fontSize: '16px', fontWeight: '700', border: 'none', cursor: 'pointer', marginTop: '20px' },
    onsiteHeader:    { textAlign: 'center', marginBottom: '20px' },
    onsiteIcon:      { fontSize: '50px', marginBottom: '12px' },
    onsiteTitle:     { fontSize: '20px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '8px' },
    onsiteSub:       { color: '#666', fontSize: '14px' },
    onsiteInfo:      { background: '#f8fafc', borderRadius: '12px', padding: '16px', marginBottom: '16px' },
    onsiteRow:       { display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px', color: '#444' },
    onsiteWarning:   { background: '#fef3c7', color: '#92400e', padding: '12px 16px', borderRadius: '8px', fontSize: '13px', marginBottom: '20px', lineHeight: '1.5' },
    onsiteBtn:       { width: '100%', padding: '14px', background: '#16a34a', color: 'white', borderRadius: '8px', fontSize: '16px', fontWeight: '700', border: 'none', cursor: 'pointer' },
    hotelInfo:       { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' },
    hotelEmoji:      { fontSize: '36px' },
    hotelName:       { fontWeight: 'bold', fontSize: '16px', color: '#1e3a5f' },
    hotelCity:       { color: '#666', fontSize: '13px' },
    divider:         { height: '1px', background: '#f0f0f0', margin: '16px 0' },
    infoRow:         { display: 'flex', justifyContent: 'space-between', marginBottom: '10px' },
    infoLabel:       { color: '#666', fontSize: '14px' },
    infoValue:       { fontWeight: '600', fontSize: '14px', color: '#333' },
    totalBox:        { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
    totalLabel:      { fontWeight: 'bold', fontSize: '16px', color: '#1e3a5f' },
    totalAmount:     { fontWeight: 'bold', fontSize: '22px', color: '#2563eb' },
    secureBox:       { background: '#f0fdf4', color: '#16a34a', padding: '10px', borderRadius: '8px', textAlign: 'center', fontSize: '13px', fontWeight: '600', marginBottom: '12px' },
    cardsRow:        { display: 'flex', gap: '10px', justifyContent: 'center', color: '#666', fontSize: '12px', flexWrap: 'wrap' },
    processingPage:  { minHeight: '100vh', background: '#f0f4f8', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    processingCard:  { background: 'white', borderRadius: '20px', padding: '50px 40px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', maxWidth: '400px', width: '100%' },
    spinner:         { width: '60px', height: '60px', border: '5px solid #e5e7eb', borderTop: '5px solid #2563eb', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 24px' },
    processingTitle: { fontSize: '22px', fontWeight: 'bold', color: '#1e3a5f', marginBottom: '10px' },
    processingText:  { color: '#666', fontSize: '14px', marginBottom: '24px' },
    processingSteps: { textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '10px' },
    processingStep:  { fontSize: '14px', color: '#16a34a', fontWeight: '500' },
    successCard:     { background: 'white', borderRadius: '20px', padding: '50px 40px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', maxWidth: '400px', width: '100%' },
    successIcon:     { fontSize: '70px', marginBottom: '20px' },
    successTitle:    { fontSize: '26px', fontWeight: 'bold', color: '#16a34a', marginBottom: '10px' },
    successText:     { color: '#333', fontSize: '16px', marginBottom: '8px' },
    redirectText:    { color: '#888', fontSize: '13px' },
};