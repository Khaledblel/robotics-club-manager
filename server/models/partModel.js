import mongoose from 'mongoose';

const partSchema = new mongoose.Schema(
  {
    robot: { type: mongoose.Schema.Types.ObjectId, ref: 'Robot', required: true },
    name: { type: String, required: [true, 'Name is required'], trim: true },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be 1 at least'],
      default: 1
    },
    installed: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Part', partSchema);
