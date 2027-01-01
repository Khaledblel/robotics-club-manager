import express from 'express';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';
import { builderOnly } from '../middlewares/robotMiddleware.js';
import {
  getRobots,
  getRobotById,
  createRobot,
  updateRobot,
  deleteRobot,
  joinRobot,
  leaveRobot
} from '../controllers/robotController.js';
import { getParts, createPart, updatePart, deletePart } from '../controllers/partController.js';
import {
  getTestLogs,
  createTestLog,
  updateTestLog,
  deleteTestLog
} from '../controllers/testLogController.js';
import { getAdvice } from '../controllers/adviceController.js';

const router = express.Router();

router.get('/', protect, getRobots);
router.get('/:id', protect, getRobotById);
router.post('/', protect, adminOnly, createRobot);
router.put('/:id', protect, adminOnly, updateRobot);
router.delete('/:id', protect, adminOnly, deleteRobot);
router.post('/:id/join', protect, joinRobot);
router.post('/:id/leave', protect, leaveRobot);

router.get('/:id/parts', protect, getParts);
router.post('/:id/parts', protect, builderOnly, createPart);
router.put('/:id/parts/:partId', protect, builderOnly, updatePart);
router.delete('/:id/parts/:partId', protect, builderOnly, deletePart);

router.get('/:id/tests', protect, getTestLogs);
router.post('/:id/tests', protect, builderOnly, createTestLog);
router.put('/:id/tests/:testId', protect, builderOnly, updateTestLog);
router.delete('/:id/tests/:testId', protect, builderOnly, deleteTestLog);

router.post('/:id/advice', protect, builderOnly, getAdvice);

export default router;
