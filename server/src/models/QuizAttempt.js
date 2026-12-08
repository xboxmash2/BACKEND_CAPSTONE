import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: [{ type: Number }],
  score: Number,
  total: Number,
  attemptedAt: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model('QuizAttempt', schema);
