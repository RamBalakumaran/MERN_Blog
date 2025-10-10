# 📝 MERN Blog Application

A full-stack **MERN** (MongoDB, Express, React, Node.js) blog application that allows users to register, login, create, edit, and view blog posts with optional media uploads (images/videos). This project includes both the frontend React app and a backend API with MongoDB for data persistence.

---

## Features

- **User Authentication**  
  - Register new users  
  - Login with JWT-based authentication  
  - Secure routes for creating and editing posts  

- **Posts Management**  
  - Create new blog posts with title, content, and optional media (image/video)  
  - Edit existing posts and update media  
  - View all posts  
  - Upload progress indicator for media uploads  

- **Responsive UI**  
  - React-based frontend with clean, user-friendly forms and navigation  
  - Navbar showing different options based on authentication status  

- **Backend API**  
  - RESTful API built with Express.js  
  - MongoDB for data storage  
  - Media file handling with multer (or similar)  
  - JWT token validation for protected routes  

---

## Technologies Used

| Frontend                  | Backend                  |
|--------------------------|--------------------------|
| React.js (Hooks)          | Node.js with Express.js  |
| React Router              | MongoDB with Mongoose    |
| Axios                     | JWT Authentication       |
| CSS Modules / Plain CSS   | Multer for File Uploads  |
|                          | Bcrypt for Password Hash |

---

## Getting Started

### Prerequisites

- Node.js and npm installed  
- MongoDB installed and running locally or a MongoDB Atlas account  
- Optional: Postman or similar tool for API testing  

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/mern-blog.git
   cd mern-blog
2. **Setup Backend**

cd backend
npm install


Create a .env file in the backend folder with the following:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key


3. **Start Backend Server
**
npm start


The backend API will run at http://localhost:5000.

4. **Setup Frontend**

In a new terminal:

cd frontend
npm install
npm start


This starts the React app at http://localhost:3000.

**Usage**

- Open http://localhost:3000 in your browser.

- Register or login.

- Create, edit, or view posts.

- Upload images/videos in posts.

- Logout when finished.

**Important Notes**

- JWT tokens stored in localStorage for authentication.

- Passwords hashed using bcrypt before database storage.

- Media uploads restricted to images/videos, validated on backend.

- Upload progress displayed during media uploads.

- Protected API routes require valid JWT tokens.

**Troubleshooting**

- Ensure MongoDB service is running before backend startup.

- Double-check .env variables for accuracy.

- Backend should allow CORS requests from localhost:3000.

- Check browser console and server logs for detailed error messages.
