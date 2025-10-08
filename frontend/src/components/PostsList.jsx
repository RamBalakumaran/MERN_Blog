import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/Card.css';

const PostCard = ({ post, currentUser, onLike, onComment, onDelete }) => {
  const [commentText, setCommentText] = useState('');

  const isOwner = currentUser && post.user && currentUser._id === post.user._id;
  const isLiked = currentUser && post.likes.includes(currentUser._id);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment(post._id, commentText);
    setCommentText('');
  };

  const handleShare = async () => {
    const shareData = { title: post.title, text: post.content, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else alert('Share functionality is not supported on this browser.');
    } catch (err) { console.error('Error sharing:', err); }
  };

  return (
    <div className="post-card">
      <div className="card-media">
        {post.mediaType === 'image' && post.mediaUrl && <img src={post.mediaUrl} alt={post.title} />}
        {post.mediaType === 'video' && post.mediaUrl && <video src={post.mediaUrl} controls />}
      </div>
      <div className="card-content">
        <h4>{post.title || 'Untitled Post'}</h4>
        <p className="author">by {post.user ? post.user.username : 'Unknown'}</p>
        <p className="text-content">{post.content}</p>
      </div>
      
      <div className="card-social">
        <button onClick={() => onLike(post._id)} className={`social-btn like-btn ${isLiked ? 'liked' : ''}`}>
          ❤️ {post.likes.length} Likes
        </button>
        <button onClick={handleShare} className="social-btn">🔗 Share</button>
      </div>

      <div className="comments-section">
        {post.comments.map(comment => (
          <div key={comment._id} className="comment">
            <strong>{comment.user ? comment.user.username : 'User'}</strong>
            <p>{comment.text}</p>
          </div>
        ))}
      </div>

      {currentUser && (
        <form className="comment-form" onSubmit={handleCommentSubmit}>
          <input type="text" placeholder="Add a comment..." className="comment-input" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
          <button type="submit" className="comment-submit">Post</button>
        </form>
      )}

      {isOwner && (
        <div className="card-actions">
          <Link to={`/edit/${post._id}`} className="action-link">Edit</Link>
          <button onClick={() => onDelete(post._id)} className="delete-btn">Delete</button>
        </div>
      )}
    </div>
  );
};

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) setCurrentUser(JSON.parse(user));
    
    axios.get('http://localhost:5000/api/posts/')
      .then(response => setPosts(response.data))
      .catch((error) => console.log(error));
  }, []);

  const updatePostInState = (updatedPost) => {
    setPosts(posts.map(p => p._id === updatedPost._id ? updatedPost : p));
  };

  const handleLike = async (postId) => {
    if (!currentUser) return alert("You must be logged in to like posts.");
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post(`http://localhost:5000/api/posts/${postId}/like`, {}, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      updatePostInState(res.data);
    } catch (err) { console.error("Failed to like post", err); }
  };

  const handleComment = async (postId, text) => {
    if (!currentUser) return alert("You must be logged in to comment.");
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post(`http://localhost:5000/api/posts/${postId}/comment`, { text }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      updatePostInState(res.data);
    } catch (err) { console.error("Failed to add comment", err); }
  };

  const handleDelete = (postId) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("You must be logged in to delete posts.");
    axios.delete(`http://localhost:5000/api/posts/${postId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(() => setPosts(posts.filter(p => p._id !== postId)))
    .catch(err => {
        const errorMsg = err.response ? err.response.data : "Action failed.";
        alert(errorMsg);
    });
  };

  return (
    <div>
      <h3 style={{ borderBottom: '2px solid #e1e1e1', paddingBottom: '10px' }}>All Posts</h3>
      <div className="posts-container">
        {posts.length > 0 ? (
          posts.map(post => (
            <PostCard 
              post={post}
              currentUser={currentUser}
              onLike={handleLike}
              onComment={handleComment}
              onDelete={handleDelete}
              key={post._id}
            />
          ))
        ) : <p>No posts yet. Be the first to create one!</p>}
      </div>
    </div>
  );
}