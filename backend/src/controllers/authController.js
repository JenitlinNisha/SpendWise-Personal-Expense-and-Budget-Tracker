const asyncHandler = require('../utils/asyncHandler');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email });

exports.register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
  if (String(name).trim().length < 2) return res.status(400).json({ success: false, message: 'Name must contain at least 2 characters.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
  if (String(password).length < 8) return res.status(400).json({ success: false, message: 'Password must be at least 8 characters.' });
  const normalizedEmail = String(email).trim().toLowerCase();
  if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name: String(name).trim(), email: normalizedEmail, password: hashed });
  res.status(201).json({ success: true, message: 'Account created successfully.', token: createToken(user._id), user: safeUser(user) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required.' });
  const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: 'Incorrect email or password.' });
  res.json({ success: true, message: 'Login successful.', token: createToken(user._id), user: safeUser(user) });
};

exports.me = async (req, res) => res.json({ success: true, user: safeUser(req.user) });

Object.keys(exports).forEach(key => { exports[key] = asyncHandler(exports[key]); });
