import mongoose from 'mongoose';

const robotSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    description: { type: String, default: '', trim: true },
    status: { type: String, enum: ['planned', 'building', 'finished'], default: 'planned' },
    builders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

export default mongoose.model('Robot', robotSchema);
