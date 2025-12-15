import express from 'express';
import { jobsController } from '../controllers/jobs.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = express.Router();

// Job Applications routes (Job Seeker only)
router.get('/applications', authenticate, authorize('jobSeeker'), jobsController.getJobApplications);
router.get('/applications/:id', authenticate, authorize('jobSeeker'), jobsController.getJobApplication);
router.post('/applications', authenticate, authorize('jobSeeker'), jobsController.createJobApplication);
router.put('/applications/:id', authenticate, authorize('jobSeeker'), jobsController.updateJobApplication);
router.delete('/applications/:id', authenticate, authorize('jobSeeker'), jobsController.deleteJobApplication);

// Job Posts routes (Job Creator only)
router.get('/posts', authenticate, authorize('jobCreator'), jobsController.getJobPosts);
router.get('/posts/:id', authenticate, authorize('jobCreator'), jobsController.getJobPost);
router.post('/posts', authenticate, authorize('jobCreator'), jobsController.createJobPost);
router.put('/posts/:id', authenticate, authorize('jobCreator'), jobsController.updateJobPost);
router.delete('/posts/:id', authenticate, authorize('jobCreator'), jobsController.deleteJobPost);

// Stats route (both user types)
router.get('/stats', authenticate, jobsController.getStats);

export default router;