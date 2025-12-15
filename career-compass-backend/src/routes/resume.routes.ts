import express from 'express';
import multer from 'multer';
import path from 'path';
import { resumesController } from '../controllers/resumes.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/resumes/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

// Resume routes (Job Seeker only)
router.get('/', authenticate, authorize('jobSeeker'), resumesController.getResumes);
router.get('/:id', authenticate, authorize('jobSeeker'), resumesController.getResume);
router.post('/upload', authenticate, authorize('jobSeeker'), upload.single('resume'), resumesController.uploadResume);
router.put('/:id', authenticate, authorize('jobSeeker'), resumesController.updateResume);
router.delete('/:id', authenticate, authorize('jobSeeker'), resumesController.deleteResume);
router.post('/:id/analyze', authenticate, authorize('jobSeeker'), resumesController.analyzeResume);
router.put('/:id/set-default', authenticate, authorize('jobSeeker'), resumesController.setDefaultResume);

export default router;