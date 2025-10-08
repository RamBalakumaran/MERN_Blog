const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: { type: String, required: true, unique: true, trim: true, minlength: 3 },
  password: { type: String, required: true, minlength: 6 },
}, { timestamps: true });

// Apply the same fix here for the User model
module.exports = mongoose.models.User || mongoose.model('User', userSchema);