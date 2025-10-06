import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">MERN Blog</Link>
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link to="/" className="nav-link">All Posts</Link>
        </li>
        <li className="nav-item">
          <Link to="/create" className="nav-link">Create Post</Link>
        </li>
      </ul>
    </nav>
  );
}