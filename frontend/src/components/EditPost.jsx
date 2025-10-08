import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import '../styles/Form.css';

export default function EditPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [media, setMedia] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentMediaUrl, setCurrentMediaUrl] = useState('');
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get(`http://localhost:5000/api/posts/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => {
      setTitle(res.data.title);
      setContent(res.data.content);
      setCurrentMediaUrl(res.data.mediaUrl);
    })
    .catch(err => {
      console.error("Failed to fetch post for editing:", err);
      setError("Failed to load post data.");
    });
  }, [id]);

  const handleMediaChange = (e) => setMedia(e.target.files[0]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (media) formData.append('media', media);
    const token = localStorage.getItem('token');
    try {
      await axios.post(`http://localhost:5000/api/posts/update/${id}`, formData, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      navigate('/');
    } catch (err) {
      const errorMsg = err.response ? err.response.data.message : err.message;
      setError(`Failed to update post: ${errorMsg}`);
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Edit Post</h3>
      <div className="form-container">
        <form onSubmit={onSubmit}>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <div className="form-group"><label>Title:</label><input type="text" required className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="form-group">
              <label>Current Media:</label>
              {currentMediaUrl ? <img src={currentMediaUrl} alt="Current media" style={{maxWidth: '200px', display: 'block', marginBottom: '10px'}}/> : <p>No media attached.</p>}
              <label>Upload New Media (optional):</label>
              <input type="file" className="form-control" accept="image/*,video/*" onChange={handleMediaChange} />
          </div>
          <div className="form-group"><label>Content:</label><textarea required rows="10" className="form-control" value={content} onChange={(e) => setContent(e.target.value)} /></div>
          <div className="form-group"><input type="submit" value={loading ? "Updating..." : "Update Post"} className="btn-primary" disabled={loading} /></div>
        </form>
      </div>
    </div>
  );
}