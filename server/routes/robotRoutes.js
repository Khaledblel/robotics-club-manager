import express from 'express';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';
import {
  getRobots,
  getRobotById,
  createRobot,
  updateRobot,
  deleteRobot,
  joinRobot,
  leaveRobot
} from '../controllers/robotController.js';

const router = express.Router();

router.get('/', protect, getRobots);
router.get('/:id', protect, getRobotById);
router.post('/', protect, adminOnly, createRobot);
router.put('/:id', protect, adminOnly, updateRobot);
router.delete('/:id', protect, adminOnly, deleteRobot);
router.post('/:id/join', protect, joinRobot);
router.post('/:id/leave', protect, leaveRobot);

export default router;
