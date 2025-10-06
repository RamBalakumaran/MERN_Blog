import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import CSS
import './styles/App.css';

// Import Components
import Navbar from './components/Navbar.jsx';
import PostsList from './components/PostsList.jsx';
import EditPost from './components/EditPost.jsx';
import CreatePost from './components/CreatePost.jsx';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" exact element={<PostsList />} />
          <Route path="/edit/:id" element={<EditPost />} />
          <Route path="/create" element={<CreatePost />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;