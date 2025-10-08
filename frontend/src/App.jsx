import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/App.css'; // Import global styles

import Navbar from './components/Navbar.jsx';
import PostsList from './components/PostsList.jsx';
import EditPost from './components/EditPost.jsx';
import CreatePost from './components/CreatePost.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';

function App() {
  const token = localStorage.getItem('token');
  return (
    <Router>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<PostsList />} />
          <Route path="/login" element={token ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={token ? <Navigate to="/" /> : <Register />} />
          <Route path="/create" element={token ? <CreatePost /> : <Navigate to="/login" />} />
          <Route path="/edit/:id" element={token ? <EditPost /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </Router>
  );
}
export default App;