import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);
    
    const { login, isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    React.useEffect(() => {
        if (isAuthenticated && user) {
            const role = user.role?.toLowerCase();
            if (role === 'admin') navigate('/admin');
            else if (role === 'doctor') navigate('/doctor');
            else if (role === 'receptionist') navigate('/receptionist');
            else if (role === 'patient') navigate('/patient');
        }
    }, [isAuthenticated, user, navigate]);

    const onLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSending(true);

        try {
            const data = await login(email, password);
            const role = data.user?.role?.toLowerCase();
            if (role === 'admin') navigate('/admin');
            else if (role === 'doctor') navigate('/doctor');
            else if (role === 'receptionist') navigate('/receptionist');
            else if (role === 'patient') navigate('/patient');
            else navigate('/admin');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        } finally {
            setSending(false);
        }
    };

    const styles = {
        container: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(145deg, #0f172a 0%, #134e4a 50%, #0f766e 100%)',
            color: '#f0fdfa',
            fontFamily: "'Inter', sans-serif",
            padding: '20px',
        },
        card: {
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(13, 148, 136, 0.25)',
            borderRadius: '16px',
            padding: '44px',
            width: '100%',
            maxWidth: '400px',
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.5)',
        },
        header: {
            textAlign: 'center',
            marginBottom: '32px',
        },
        logoMark: {
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #0d9488, #14b8a6)',
            borderRadius: '10px',
            margin: '0 auto 16px',
        },
        title: {
            fontSize: '26px',
            fontWeight: '800',
            color: '#f0fdfa',
            marginBottom: '6px',
            letterSpacing: '-0.5px',
        },
        subtitle: {
            color: '#94a3b8',
            fontSize: '14px',
        },
        fieldBlock: {
            marginBottom: '20px',
        },
        label: {
            display: 'block',
            fontSize: '12px',
            fontWeight: '600',
            color: '#94a3b8',
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
        },
        input: {
            width: '100%',
            padding: '12px 16px',
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(13, 148, 136, 0.2)',
            borderRadius: '8px',
            color: '#f0fdfa',
            fontSize: '16px',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            boxSizing: 'border-box',
        },
        button: {
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #0d9488, #0f766e)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'opacity 0.2s, transform 0.1s',
            marginTop: '12px',
            letterSpacing: '0.3px',
        },
        errorBox: {
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#f87171',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '20px',
            textAlign: 'center',
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <div style={styles.logoMark}></div>
                    <h1 style={styles.title}>CliQ</h1>
                    <p style={styles.subtitle}>Clinic Management System</p>
                </div>

                {error && <div style={styles.errorBox}>{error}</div>}

                <form onSubmit={onLogin}>
                    <div style={styles.fieldBlock}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@clinic.com"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.fieldBlock}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            style={styles.input}
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        style={{
                            ...styles.button,
                            opacity: sending ? 0.7 : 1,
                            transform: sending ? 'scale(0.98)' : 'scale(1)',
                        }}
                        disabled={sending}
                    >
                        {sending ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
