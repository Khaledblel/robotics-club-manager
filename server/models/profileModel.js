import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    bio: {
      type: String,
      default: '',
      trim: true,
      maxlength: [200, 'Bio must have 200 characters at most']
    },
    speciality: { type: String, default: '', trim: true },
    phone: {
      type: String,
      default: '',
      trim: true,
      match: [/^\d{8}$/, 'Phone must have 8 digits']
    }
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
