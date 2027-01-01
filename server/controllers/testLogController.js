import TestLog from '../models/testLogModel.js';
import { handleError } from '../utils/handleError.js';

export async function getTestLogs(req, res) {
  try {
    const testLogs = await TestLog.find({ robot: req.params.id }).populate('author', 'name');
    res.status(200).json(testLogs);
  } catch (err) {
    handleError(res, err);
  }
}

export async function createTestLog(req, res) {
  try {
    const { result, note } = req.body || {};
    const testLog = await TestLog.create({
      robot: req.params.id,
      author: req.user.id,
      result,
      note
    });
    res.status(201).json(testLog);
  } catch (err) {
    handleError(res, err);
  }
}

export async function updateTestLog(req, res) {
  try {
    const { result, note } = req.body || {};
    const testLog = await TestLog.findOneAndUpdate(
      { _id: req.params.testId, robot: req.params.id },
      { result, note },
      { returnDocument: 'after', runValidators: true }
    );
    if (!testLog) {
      return res.status(404).json({ message: 'Test not found' });
    }
    res.status(200).json(testLog);
  } catch (err) {
    handleError(res, err);
  }
}

export async function deleteTestLog(req, res) {
  try {
    const testLog = await TestLog.findOneAndDelete({ _id: req.params.testId, robot: req.params.id });
    if (!testLog) {
      return res.status(404).json({ message: 'Test not found' });
    }
    res.status(200).json({ message: 'Test deleted' });
  } catch (err) {
    handleError(res, err);
  }
}
