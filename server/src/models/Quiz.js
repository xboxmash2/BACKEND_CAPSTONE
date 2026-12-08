import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  questions: [{
    prompt: { type: String, required: true },
    options: [{ type: String }],
    correctIndex: { type: Number, required: true },
    points: { type: Number, default: 1 }
  }]
}, { timestamps: true });
export default mongoose.model('Quiz', schema);
