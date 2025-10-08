const router = require('express').Router();
const Post = require('../models/post.model');
const upload = require('../cloudinary');
const verifyToken = require('../verifyToken');

// GET all posts
router.get('/', async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate('user', 'username')
      .populate('comments.user', 'username')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) { next(err); }
});

// POST a new post
router.post('/add', verifyToken, upload.single('media'), async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json("Title and content are required.");
    const newPostData = { title, content, user: req.user.id };
    if (req.file) {
      newPostData.mediaUrl = req.file.path;
      if (req.file.mimetype.startsWith('image/')) newPostData.mediaType = 'image';
      else if (req.file.mimetype.startsWith('video/')) newPostData.mediaType = 'video';
    }
    const newPost = new Post(newPostData);
    const savedPost = await newPost.save();
    res.status(201).json({ message: 'Post added!', post: savedPost });
  } catch (err) { next(err); }
});

// LIKE/UNLIKE a post
router.post('/:id/like', verifyToken, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json("Post not found.");
    const userId = req.user.id;
    if (post.likes.includes(userId)) post.likes.pull(userId);
    else post.likes.push(userId);
    const updatedPost = await post.save();
    await updatedPost.populate(['user', 'comments.user'], 'username');
    res.status(200).json(updatedPost);
  } catch (err) { next(err); }
});

// COMMENT on a post
router.post('/:id/comment', verifyToken, async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json("Comment text is required.");
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json("Post not found.");
    post.comments.push({ text: text, user: req.user.id });
    const savedPost = await post.save();
    await savedPost.populate(['user', 'comments.user'], 'username');
    res.status(201).json(savedPost);
  } catch (err) { next(err); }
});

// DELETE a post
router.delete('/:id', verifyToken, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json("Post not found.");
    if (post.user.toString() !== req.user.id) return res.status(403).json("You can only delete your own posts.");
    await Post.findByIdAndDelete(req.params.id);
    res.json('Post deleted.');
  } catch (err) { next(err); }
});

// UPDATE a post
router.post('/update/:id', verifyToken, upload.single('media'), async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json("Post not found.");
    if (post.user.toString() !== req.user.id) return res.status(403).json("You can only update your own posts.");
    post.title = req.body.title;
    post.content = req.body.content;
    if (req.file) {
      post.mediaUrl = req.file.path;
      if (req.file.mimetype.startsWith('image/')) post.mediaType = 'image';
      else if (req.file.mimetype.startsWith('video/')) post.mediaType = 'video';
    }
    const updatedPost = await post.save();
    res.json({ message: 'Post updated!', post: updatedPost });
  } catch (err) { next(err); }
});

// GET a single post (for editing)
router.get('/:id', verifyToken, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json("Post not found.");
    res.json(post);
  } catch (err) { next(err); }
});

module.exports = router;