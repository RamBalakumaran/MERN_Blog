const router = require('express').Router();
const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
router.post('/register', async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json("Please enter all fields.");
    const userExists = await User.findOne({ username });
    if (userExists) return res.status(400).json("Username already exists.");
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();
    res.status(201).json("User registered successfully!");
  } catch (err) { next(err); }
});

// LOGIN
router.post('/login', async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) return res.status(401).json("Wrong credentials!");
    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(401).json("Wrong credentials!");
    const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" });
    const { password, ...others } = user._doc;
    res.status(200).json({ ...others, accessToken });
  } catch (err) { next(err); }
});

module.exports = router;