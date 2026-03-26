import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [form, setForm]       = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [error, setError]     = useState('');
    const [loading, setLoading] = useState(false);
    const { loginUser }         = useAuth();
    const navigate              = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        if (form.password !== form.password_confirmation) {
            setError('Les mots de passe ne correspondent pas');
            setLoading(false);
            return;
        }
        try {
            const res = await register(form);
            loginUser(res.data.user, res.data.token);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h2 style={styles.title}>📝 Créer un compte</h2>
                {error && <div style={styles.error}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <label style={styles.label}>Nom complet</label>
                    <input
                        type="text"
                        placeholder="Yacine Sarr"
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        required
                    />
                    <label style={styles.label}>Email</label>
                    <input
                        type="email"
                        placeholder="votre@email.com"
                        value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})}
                        required
                    />
                    <label style={styles.label}>Mot de passe</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        value={form.password}
                        onChange={e => setForm({...form, password: e.target.value})}
                        required
                    />
                    <label style={styles.label}>Confirmer le mot de passe</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        value={form.password_confirmation}
                        onChange={e => setForm({...form, password_confirmation: e.target.value})}
                        required
                    />
                    <button type="submit" style={styles.btn} disabled={loading}>
                        {loading ? 'Inscription...' : 'S\'inscrire'}
                    </button>
                </form>
                <p style={styles.footer}>
                    Déjà un compte ? <Link to="/login">Se connecter</Link>
                </p>
            </div>
        </div>
    );
}

const styles = {
    page:  { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f4f8' },
    card:  { background: 'white', padding: '40px', borderRadius: '16px', width: '100%', maxWidth: '420px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
    title: { textAlign: 'center', marginBottom: '24px', fontSize: '24px', color: '#1e3a5f' },
    label: { display: 'block', marginBottom: '6px', fontWeight: '600', color: '#444' },
    btn:   { width: '100%', padding: '12px', background: '#2563eb', color: 'white', borderRadius: '8px', fontSize: '16px', fontWeight: '600', marginTop: '8px', border: 'none', cursor: 'pointer' },
    error: { background: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginBottom: '16px', textAlign: 'center' },
    footer:{ textAlign: 'center', marginTop: '20px', color: '#666' },
};