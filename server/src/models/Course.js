import mongoose from 'mongoose';
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  level: { type: String, enum: ['Beginner','Intermediate','Advanced'], default: 'Beginner' },
  thumbnail: String,
  instructorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['draft','published','unpublished'], default: 'draft' }
}, { timestamps: true });
export default mongoose.model('Course', courseSchema);
