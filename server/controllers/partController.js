import Part from '../models/partModel.js';
import { handleError } from '../utils/handleError.js';

export async function getParts(req, res) {
  try {
    const parts = await Part.find({ robot: req.params.id });
    res.status(200).json(parts);
  } catch (err) {
    handleError(res, err);
  }
}

export async function createPart(req, res) {
  try {
    const { name, quantity, installed } = req.body || {};
    const part = await Part.create({ robot: req.params.id, name, quantity, installed });
    res.status(201).json(part);
  } catch (err) {
    handleError(res, err);
  }
}

export async function updatePart(req, res) {
  try {
    const { name, quantity, installed } = req.body || {};
    const part = await Part.findOneAndUpdate(
      { _id: req.params.partId, robot: req.params.id },
      { name, quantity, installed },
      { returnDocument: 'after', runValidators: true }
    );
    if (!part) {
      return res.status(404).json({ message: 'Part not found' });
    }
    res.status(200).json(part);
  } catch (err) {
    handleError(res, err);
  }
}

export async function deletePart(req, res) {
  try {
    const part = await Part.findOneAndDelete({ _id: req.params.partId, robot: req.params.id });
    if (!part) {
      return res.status(404).json({ message: 'Part not found' });
    }
    res.status(200).json({ message: 'Part deleted' });
  } catch (err) {
    handleError(res, err);
  }
}
