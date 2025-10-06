import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import '../styles/Form.css';

export default function EditPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:5000/posts/${id}`)
      .then(response => {
        setTitle(response.data.title);
        setContent(response.data.content);
        setAuthor(response.data.author);
      })
      .catch(error => console.log(error));
  }, [id]);

  const onSubmit = (e) => {
    e.preventDefault();
    const post = { title, content, author };

    axios.post(`http://localhost:5000/posts/update/${id}`, post)
      .then(res => console.log(res.data));

    window.location = '/';
  };

  return (
    <div>
      <h3>Edit Blog Post</h3>
      <div className="form-container">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>Title: </label>
            <input type="text" required className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Content: </label>
            <textarea required className="form-control" value={content} onChange={(e) => setContent(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Author: </label>
            <input type="text" required className="form-control" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>
          <div className="form-group">
            <input type="submit" value="Update Post" className="btn-primary" />
          </div>
        </form>
      </div>
    </div>
  );
}