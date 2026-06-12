import express from 'express';
import { registerUser, loginUser, getProfile, refreshUserToken, logoutUser } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public Routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refresh', refreshUserToken);
router.post('/logout', logoutUser);

// Protected Routes
router.get('/profile', protect, getProfile);

export default router;
