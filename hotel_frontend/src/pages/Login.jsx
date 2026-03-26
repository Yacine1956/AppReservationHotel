import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [form, setForm]       = useState({ email: '', password: '' });
    const [error, setError]     = useState('');
    const [loading, setLoading] = useState(false);
    const { loginUser }         = useAuth();
    const navigate              = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await login(form);
            loginUser(res.data.user, res.data.token);
            navigate('/');
        } catch (err) {
            setError('Email ou mot de passe incorrect');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h2 style={styles.title}>🔐 Connexion</h2>
                {error && <div style={styles.error}>{error}</div>}
                <form onSubmit={handleSubmit}>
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
                    <button type="submit" style={styles.btn} disabled={loading}>
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>
                <p style={styles.footer}>
                    Pas de compte ? <Link to="/register">S'inscrire</Link>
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