import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Form.css';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [media, setMedia] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const navigate = useNavigate();

  const handleMediaChange = (e) => setMedia(e.target.files[0]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setUploadProgress(0);
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (media) formData.append('media', media);
    const token = localStorage.getItem('token');
    try {
      const config = {
        headers: { 'Authorization': `Bearer ${token}` },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percentCompleted);
        }
      };
      await axios.post('http://localhost:5000/api/posts/add', formData, config);
      setTimeout(() => navigate('/'), 500);
    } catch (err) {
      const errorMsg = err.response ? err.response.data.message : err.message;
      setError(`Failed to create post: ${errorMsg}`);
      setLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div>
      <h3>Create New Post</h3>
      <div className="form-container">
        <form onSubmit={onSubmit}>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <div className="form-group"><label>Title:</label><input type="text" required className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="form-group"><label>Media (Photo or Video):</label><input type="file" className="form-control" accept="image/*,video/*" onChange={handleMediaChange} /></div>
          {loading && (
            <div className="form-group">
              <label>Upload Progress:</label>
              <progress value={uploadProgress} max="100" style={{ width: '100%' }} />
              <span style={{ marginLeft: '10 '}}></span>
            </div>
          )}
          <div className="form-group">
            <label>Content:</label>
            <textarea required rows="10" className="form-control" value={content} onChange={(e) => setContent(e.target.value)} />
          </div>
          <div className="form-group">
            <input 
              type="submit" 
              value={loading ? "Uploading..." : "Create Post"} 
              className="btn-primary" 
              disabled={loading} 
            />
          </div>
        </form>
      </div>
    </div>
  );
}