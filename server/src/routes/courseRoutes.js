import { Router } from 'express';
import Course from '../models/Course.js';
import Section from '../models/Section.js';
import Lesson from '../models/Lesson.js';
import Enrollment from '../models/Enrollment.js';
import { protect, allow } from '../middleware/auth.js';
import notify from '../utils/notify.js';
const router=Router();
router.get('/',async(req,res,next)=>{
 try{
  const q={status:'published'};
  if(req.query.category) q.category=req.query.category;
  if(req.query.level) q.level=req.query.level;
  if(req.query.search) q.title={$regex:req.query.search,$options:'i'};
  const courses=await Course.find(q).populate('instructorId','name').sort({createdAt:-1});
  res.json({courses});
 }catch(e){next(e)}
});
router.get('/mine',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{const q=req.user.role==='admin'?{}:{instructorId:req.user._id};res.json({courses:await Course.find(q).sort({createdAt:-1})})}catch(e){next(e)}
});
router.get('/:id',async(req,res,next)=>{
 try{
  const course=await Course.findById(req.params.id).populate('instructorId','name profile');
  if(!course || (course.status!=='published' && (!req.user || String(course.instructorId._id)!==String(req.user._id)))) return res.status(404).json({message:'Course not found'});
  const sections=await Section.find({courseId:course._id}).sort({order:1});
  const sectionIds=sections.map(s=>s._id);
  const lessons=await Lesson.find({sectionId:{$in:sectionIds}}).sort({order:1});
  res.json({course,sections:sections.map(s=>({...s.toObject(),lessons:lessons.filter(l=>String(l.sectionId)===String(s._id))}))});
 }catch(e){next(e)}
});
router.post('/',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{const course=await Course.create({...req.body,instructorId:req.user._id,status:'draft'});res.status(201).json({course})}catch(e){next(e)}
});
router.put('/:id',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const course=await Course.findById(req.params.id);if(!course)return res.status(404).json({message:'Course not found'});
  if(req.user.role!=='admin' && String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  Object.assign(course,req.body);await course.save();res.json({course});
 }catch(e){next(e)}
});
router.post('/:id/publish',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const course=await Course.findById(req.params.id);if(!course)return res.status(404).json({message:'Course not found'});
  if(req.user.role!=='admin' && String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  course.status=req.body.status==='unpublished'?'unpublished':'published';await course.save();
  if(course.status==='published'){
   const enrollments=await Enrollment.find({courseId:course._id});
   await Promise.all(enrollments.map(e=>notify(e.studentId,`New course update: ${course.title}`,`/courses/${course._id}`)));
  }
  res.json({course});
 }catch(e){next(e)}
});
router.post('/:id/sections',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const course=await Course.findById(req.params.id);if(!course)return res.status(404).json({message:'Course not found'});
  if(req.user.role!=='admin' && String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  const section=await Section.create({courseId:course._id,title:req.body.title,order:req.body.order||0});res.status(201).json({section});
 }catch(e){next(e)}
});
router.post('/sections/:sectionId/lessons',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const section=await Section.findById(req.params.sectionId).populate('courseId');if(!section)return res.status(404).json({message:'Section not found'});
  if(req.user.role!=='admin' && String(section.courseId.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  const lesson=await Lesson.create({...req.body,sectionId:section._id});res.status(201).json({lesson});
 }catch(e){next(e)}
});
export default router;
