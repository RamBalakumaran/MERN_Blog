import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Form.css';

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password.length < 6) {
            return setError("Password must be at least 6 characters long.");
        }
        try {
            await axios.post('http://localhost:5000/api/auth/register', { username, password });
            alert("Registration successful! Please log in.");
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || "Registration failed. Please try again.");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-branding">
                    <h2>Join Us!</h2>
                    <p>Create an account to start sharing your stories.</p>
                </div>
                <div className="form-container">
                    <h3>Register</h3>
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
                        <button type="submit" className="btn-primary">Create Account</button>
                    </form>
                    <p style={{ marginTop: '20px', textAlign: 'center' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '500' }}>Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}