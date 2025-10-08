import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  const token = localStorage.getItem('token');
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">MERN Blog</Link>
      <ul className="navbar-nav">
        <li className="nav-item"><Link to="/" className="nav-link">All Posts</Link></li>
        {token ? (
          <>
            <li className="nav-item"><Link to="/create" className="nav-link">Create Post</Link></li>
            <li className="nav-item"><button onClick={handleLogout} className="nav-link logout-btn">Logout</button></li>
          </>
        ) : (
          <>
            <li className="nav-item"><Link to="/login" className="nav-link">Login</Link></li>
            <li className="nav-item"><Link to="/register" className="nav-link">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}