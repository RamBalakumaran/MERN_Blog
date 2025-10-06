import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/Table.css';

const Post = props => (
  <tr>
    <td>{props.post.title}</td>
    <td>{props.post.author}</td>
    <td>
      <Link to={"/edit/"+props.post._id} className="action-link">Edit</Link>
      <button onClick={() => { props.deletePost(props.post._id) }} className="delete-btn">Delete</button>
    </td>
  </tr>
)

export default function PostsList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/posts/')
      .then(response => {
        setPosts(response.data);
      })
      .catch((error) => console.log(error));
  }, []);

  const deletePost = (id) => {
    axios.delete('http://localhost:5000/posts/'+id)
      .then(res => console.log(res.data));

    setPosts(posts.filter(el => el._id !== id));
  }

  const postList = () => {
    return posts.map(currentpost => {
      return <Post post={currentpost} deletePost={deletePost} key={currentpost._id}/>;
    })
  }

  return (
    <div>
      <h3>All Blog Posts</h3>
      <table className="posts-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {postList()}
        </tbody>
      </table>
    </div>
  );
}