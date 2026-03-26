import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logout } from '../services/api';

export default function Navbar() {
    const { user, logoutUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        logoutUser();
        navigate('/');
    };

    return (
        <nav style={styles.nav}>
            <div style={styles.container}>
                <Link to="/" style={styles.logo}> HôtelReserv</Link>
                <div style={styles.links}>
                    <Link to="/" style={styles.link}>Accueil</Link>
                    {user ? (
                        <>
                            <Link to="/my-reservations" style={styles.link}>
                                Mes Réservations
                            </Link>
                            {/* ← Lien Admin ici, DANS le bloc user */}
                            {user.is_admin && (
                                <Link to="/admin" style={styles.adminLink}>
                                    Admin
                                </Link>
                            )}
                            <span style={styles.username}>👤 {user.name}</span>
                            <button onClick={handleLogout} style={styles.btnLogout}>
                                Déconnexion
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login"    style={styles.link}>Connexion</Link>
                            <Link to="/register" style={styles.btnRegister}>Inscription</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

const styles = {
    nav:         { background: '#1e3a5f', padding: '15px 0', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 10px rgba(0,0,0,0.2)' },
    container:   { maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    logo:        { color: 'white', fontSize: '22px', fontWeight: 'bold', textDecoration: 'none' },
    links:       { display: 'flex', alignItems: 'center', gap: '20px' },
    link:        { color: '#ccc', textDecoration: 'none', fontSize: '15px' },
    username:    { color: '#93c5fd', fontSize: '15px' },
    btnLogout:   { background: '#dc2626', color: 'white', padding: '8px 16px', borderRadius: '6px', fontSize: '14px' },
    btnRegister: { background: '#2563eb', color: 'white', padding: '8px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px' },
    adminLink:   { background: '#7c3aed', color: 'white', padding: '8px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px' },
};