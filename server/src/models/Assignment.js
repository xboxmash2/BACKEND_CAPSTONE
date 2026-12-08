import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  instructions: { type: String, required: true },
  dueDate: Date,
  marks: { type: Number, default: 100 }
}, { timestamps: true });
export default mongoose.model('Assignment', schema);
