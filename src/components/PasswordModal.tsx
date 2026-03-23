import { useState, useEffect } from 'react';

interface PasswordModalProps {
    onClose: () => void;
    onConfirm: (password: string) => void;
}

export default function PasswordModal({ onClose, onConfirm }: PasswordModalProps) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === '2266') {
            onConfirm(password);
        } else {
            setError(true);
            setPassword('');
            // Shake animation effect could be added here
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal" style={{ maxWidth: '350px', textAlign: 'center' }}>
                <div className="modal-header">
                    <h2 style={{ width: '100%' }}>Admin Access</h2>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                    Please enter the password to enable Minimum Price Mode.
                </p>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(false); }}
                            placeholder="Enter password"
                            autoFocus
                            style={{ textAlign: 'center', letterSpacing: '0.5rem', fontSize: '1.25rem', borderColor: error ? 'var(--danger)' : 'var(--border-color)' }}
                        />
                        {error && <p style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Incorrect password. Please try again.</p>}
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button type="button" onClick={onClose} style={{ flex: 1, background: '#f1f5f9', color: '#475569', padding: '0.75rem' }}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary" style={{ flex: 2 }}>
                            Unlock
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
