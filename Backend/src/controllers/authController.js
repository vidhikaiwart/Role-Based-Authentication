import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import generateTokens from '../utils/generateToken.js';

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};

    // 1. Check if email already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 2. Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Save User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'employee' // default to employee if not provided
    });

    // 4. Return Success
    if (user) {
      res.status(201).json({
        message: 'User registered successfully',
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('Error in registerUser:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login API
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    // 1. Find User by Email
    const user = await User.findOne({ email });

    // 2. Compare Password
    if (user && (await bcrypt.compare(password, user.password))) {
      
      // 3 & 4. Generate Access and Refresh Tokens
      const { accessToken, refreshToken } = generateTokens(user._id);

      // Store refresh token in the database
      user.refreshToken = refreshToken;
      await user.save();

      // 5. Return Tokens and User
      res.status(200).json({
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        accessToken,
        refreshToken
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Error in loginUser:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Profile API
export const getProfile = async (req, res) => {
  try {
    // req.user is attached by the protect middleware
    const user = req.user;

    if (user) {
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Error in getProfile:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Refresh Token API
export const refreshUserToken = async (req, res) => {
  try {
    const { refreshToken } = req.body || {};

    if (!refreshToken) {
      return res.status(401).json({ message: 'No refresh token provided' });
    }

    // 1. Verify Refresh Token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // 2. Check if user exists and token matches the one in DB
    const user = await User.findById(decoded.id);
    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }

    // 3. Generate New Access Token
    const payload = { id: user._id };
    const newAccessToken = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // 4. Return New Access Token
    res.status(200).json({ accessToken: newAccessToken });
  } catch (error) {
    console.error('Error in refreshUserToken:', error.message);
    res.status(403).json({ message: 'Invalid or expired refresh token' });
  }
};

// Logout API
export const logoutUser = async (req, res) => {
  try {
    const { refreshToken } = req.body || {};
    
    // If a refresh token is provided, clear it from the database to invalidate it
    if (refreshToken) {
      const user = await User.findOne({ refreshToken });
      if (user) {
        user.refreshToken = '';
        await user.save();
      }
    }
    
    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Error in logoutUser:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
