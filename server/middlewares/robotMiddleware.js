import Robot from '../models/robotModel.js';
import { handleError } from '../utils/handleError.js';

export async function builderOnly(req, res, next) {
  try {
    const robot = await Robot.findById(req.params.id);
    if (!robot) {
      return res.status(404).json({ message: 'Robot not found' });
    }
    const isBuilder = robot.builders.some((id) => id.toString() === req.user.id);
    if (!isBuilder && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Join this robot first' });
    }
    next();
  } catch (err) {
    handleError(res, err);
  }
}
