import Profile from '../models/profileModel.js';
import { handleError } from '../utils/handleError.js';

export async function getProfile(req, res) {
  try {
    const profile = await Profile.findOne({ user: req.user.id }).populate('user', 'name email role');
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.status(200).json(profile);
  } catch (err) {
    handleError(res, err);
  }
}

export async function updateProfile(req, res) {
  try {
    const { bio, speciality, phone } = req.body || {};
    const profile = await Profile.findOneAndUpdate(
      { user: req.user.id },
      { bio, speciality, phone },
      { returnDocument: 'after', runValidators: true }
    ).populate('user', 'name email role');
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.status(200).json(profile);
  } catch (err) {
    handleError(res, err);
  }
}
