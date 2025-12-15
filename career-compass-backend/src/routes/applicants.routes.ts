import express from 'express';
import { applicantsController } from '../controllers/applicants.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = express.Router();

// Applicants routes (Job Creator only)
router.get('/job/:jobPostId', authenticate, authorize('jobCreator'), applicantsController.getApplicants);
router.get('/:id', authenticate, authorize('jobCreator'), applicantsController.getApplicant);
router.put('/:id/status', authenticate, authorize('jobCreator'), applicantsController.updateApplicantStatus);
router.delete('/:id', authenticate, authorize('jobCreator'), applicantsController.deleteApplicant);

export default router;