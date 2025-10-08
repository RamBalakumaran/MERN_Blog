import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../styles/Form.css';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
            localStorage.setItem('token', res.data.accessToken);
            localStorage.setItem('user', JSON.stringify(res.data));
            window.location.href = "/";
        } catch (err) {
            setError("Login failed! Please check your credentials.");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-branding">
                    <h2>Welcome Back!</h2>
                    <p>Log in to create and interact with posts.</p>
                </div>
                <div className="form-container">
                    <h3>Login</h3>
                    <form onSubmit={handleSubmit}>
                        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                        <div className="form-group">
                            <label>Username</label>
                            <input type="text" required value={username} onChange={e => setUsername(e.target.value)} className="form-control" />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="form-control" />
                        </div>
                        <button type="submit" className="btn-primary">Login</button>
                    </form>
                    <p style={{ marginTop: '20px', textAlign: 'center' }}>
                        Don't have an account? <Link to="/register" style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Register here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}