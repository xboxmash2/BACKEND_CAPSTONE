import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  status: { type: String, enum: ['submitted','graded'], default: 'submitted' },
  score: Number,
  feedback: String,
  submittedAt: { type: Date, default: Date.now }
}, { timestamps: true });
schema.index({ assignmentId: 1, studentId: 1 }, { unique: true });
export default mongoose.model('Submission', schema);
