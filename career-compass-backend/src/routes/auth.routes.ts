import express from 'express';
import { authController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Demo login routes
router.post('/demo/jobseeker', (req, res) => {
  req.params = { userType: 'jobseeker' };
  return authController.demoLogin(req, res);
});
router.post('/demo/jobcreator', (req, res) => {
  req.params = { userType: 'jobcreator' };
  return authController.demoLogin(req, res);
});

// Protected routes
router.get('/profile', authenticate, authController.getProfile);
router.put('/profile', authenticate, authController.updateProfile);

export default router;