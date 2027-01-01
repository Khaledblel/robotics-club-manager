import Robot from '../models/robotModel.js';
import Part from '../models/partModel.js';
import TestLog from '../models/testLogModel.js';
import { askGemini } from '../services/geminiService.js';

export async function getAdvice(req, res) {
  try {
    const robot = await Robot.findById(req.params.id).select('name description status -_id');
    const parts = await Part.find({ robot: req.params.id }).select('name quantity installed -_id');
    const tests = await TestLog.find({ robot: req.params.id }).select('result note createdAt -_id');
    const advice = await askGemini({ robot, parts, tests });
    res.status(200).json({ advice });
  } catch (err) {
    console.error('Gemini error:', err.body || err.message);
    res.status(503).json({ message: 'Gemini is not available right now' });
  }
}
