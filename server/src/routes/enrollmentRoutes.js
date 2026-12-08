import { Router } from 'express';
import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import {protect,allow} from '../middleware/auth.js';
import notify from '../utils/notify.js';
const router=Router();
router.post('/:courseId',protect,allow('student'),async(req,res,next)=>{
 try{
  const course=await Course.findById(req.params.courseId);
  if(!course || course.status!=='published')return res.status(404).json({message:'Course is not available'});
  let enrollment=await Enrollment.findOne({studentId:req.user._id,courseId:course._id});
  if(enrollment)return res.status(409).json({message:'You are already enrolled'});
  enrollment=await Enrollment.create({studentId:req.user._id,courseId:course._id});
  await notify(course.instructorId,`${req.user.name} enrolled in ${course.title}`);
  res.status(201).json({enrollment});
 }catch(e){next(e)}
});
router.get('/mine',protect,allow('student'),async(req,res,next)=>{
 try{res.json({enrollments:await Enrollment.find({studentId:req.user._id}).populate({path:'courseId',populate:{path:'instructorId',select:'name'}}).sort({updatedAt:-1})})}catch(e){next(e)}
});
router.get('/course/:courseId',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const course=await Course.findById(req.params.courseId);if(!course)return res.status(404).json({message:'Course not found'});
  if(req.user.role!=='admin'&&String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  res.json({enrollments:await Enrollment.find({courseId:course._id}).populate('studentId','name email')});
 }catch(e){next(e)}
});
export default router;
