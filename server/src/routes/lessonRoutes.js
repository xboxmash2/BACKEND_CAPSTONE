import {Router} from 'express';
import {protect,allow} from '../middleware/auth.js';
import Enrollment from '../models/Enrollment.js';
import Lesson from '../models/Lesson.js';
import Section from '../models/Section.js';
import notify from '../utils/notify.js';
const router=Router();
router.post('/:lessonId/complete',protect,allow('student'),async(req,res,next)=>{
 try{
  const lesson=await Lesson.findById(req.params.lessonId);if(!lesson)return res.status(404).json({message:'Lesson not found'});
  const section=await Section.findById(lesson.sectionId);
  const enrollment=await Enrollment.findOne({studentId:req.user._id,courseId:section.courseId});
  if(!enrollment)return res.status(403).json({message:'Enrol in this course first'});
  if(!enrollment.completedLessons.some(id=>String(id)===String(lesson._id)))enrollment.completedLessons.push(lesson._id);
  const sections=await Section.find({courseId:section.courseId});
  const all=await Lesson.find({sectionId:{$in:sections.map(s=>s._id)}});
  enrollment.progress=all.length?Math.round(enrollment.completedLessons.length/all.length*100):0;
  enrollment.status=enrollment.progress===100?'completed':'active';
  await enrollment.save();
  await notify(req.user._id,`Progress updated: ${enrollment.progress}%`);
  res.json({enrollment});
 }catch(e){next(e)}
});
export default router;
