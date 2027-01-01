import mongoose from 'mongoose';

const testLogSchema = new mongoose.Schema(
  {
    robot: { type: mongoose.Schema.Types.ObjectId, ref: 'Robot', required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    result: { type: String, enum: ['pass', 'fail'], required: [true, 'Result is required'] },
    note: { type: String, default: '', trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('TestLog', testLogSchema);
