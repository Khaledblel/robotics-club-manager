import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import Profile from '../models/profileModel.js';
import { handleError } from '../utils/handleError.js';

export async function register(req, res) {
  try {
    const { name, email, password } = req.body || {};
    if (!name || typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must have 6 characters at least' });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'This email is already used' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email, password: hashedPassword });
    await Profile.create({ user: user._id });
    res.status(201).json({ message: 'Account created' });
  } catch (err) {
    handleError(res, err);
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Wrong email or password' });
    }
    const session = { id: user._id, name: user.name, role: user.role };
    const token = jwt.sign(session, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.status(200).json({ token, user: session });
  } catch (err) {
    handleError(res, err);
  }
}
