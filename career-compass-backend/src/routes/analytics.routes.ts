import express from 'express';
import { analyticsController } from '../controllers/analytics.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

// Analytics routes (both user types)
router.get('/', authenticate, analyticsController.getAnalytics);
router.get('/quiz', authenticate, analyticsController.getQuizAnalytics);

export default router;