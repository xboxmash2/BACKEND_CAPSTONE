import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  sectionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Section', required: true },
  title: { type: String, required: true },
  description: String,
  type: { type: String, enum: ['video','pdf','link','text'], default: 'video' },
  resourceUrl: String,
  content: String,
  order: { type: Number, default: 0 }
}, { timestamps: true });
export default mongoose.model('Lesson', schema);
