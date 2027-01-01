import Robot from '../models/robotModel.js';
import Part from '../models/partModel.js';
import TestLog from '../models/testLogModel.js';
import { handleError } from '../utils/handleError.js';

export async function getRobots(req, res) {
  try {
    const robots = await Robot.find().populate('builders', 'name');
    res.status(200).json(robots);
  } catch (err) {
    handleError(res, err);
  }
}

export async function getRobotById(req, res) {
  try {
    const robot = await Robot.findById(req.params.id).populate('builders', 'name');
    if (!robot) {
      return res.status(404).json({ message: 'Robot not found' });
    }
    res.status(200).json(robot);
  } catch (err) {
    handleError(res, err);
  }
}

export async function createRobot(req, res) {
  try {
    const { name, description, status } = req.body || {};
    const robot = await Robot.create({ name, description, status });
    res.status(201).json(robot);
  } catch (err) {
    handleError(res, err);
  }
}

export async function updateRobot(req, res) {
  try {
    const { name, description, status } = req.body || {};
    const robot = await Robot.findByIdAndUpdate(
      req.params.id,
      { name, description, status },
      { returnDocument: 'after', runValidators: true }
    );
    if (!robot) {
      return res.status(404).json({ message: 'Robot not found' });
    }
    res.status(200).json(robot);
  } catch (err) {
    handleError(res, err);
  }
}

export async function deleteRobot(req, res) {
  try {
    const robot = await Robot.findByIdAndDelete(req.params.id);
    if (!robot) {
      return res.status(404).json({ message: 'Robot not found' });
    }
    await Part.deleteMany({ robot: robot._id });
    await TestLog.deleteMany({ robot: robot._id });
    res.status(200).json({ message: 'Robot deleted' });
  } catch (err) {
    handleError(res, err);
  }
}

export async function joinRobot(req, res) {
  try {
    const robot = await Robot.findById(req.params.id);
    if (!robot) {
      return res.status(404).json({ message: 'Robot not found' });
    }
    if (robot.builders.some((id) => id.toString() === req.user.id)) {
      return res.status(409).json({ message: 'You already joined this robot' });
    }
    robot.builders.push(req.user.id);
    await robot.save();
    res.status(200).json({ message: 'You joined this robot' });
  } catch (err) {
    handleError(res, err);
  }
}

export async function leaveRobot(req, res) {
  try {
    const robot = await Robot.findById(req.params.id);
    if (!robot) {
      return res.status(404).json({ message: 'Robot not found' });
    }
    robot.builders = robot.builders.filter((id) => id.toString() !== req.user.id);
    await robot.save();
    res.status(200).json({ message: 'You left this robot' });
  } catch (err) {
    handleError(res, err);
  }
}
