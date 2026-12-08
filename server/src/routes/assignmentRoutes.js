import {Router} from 'express';
import Assignment from '../models/Assignment.js';
import Submission from '../models/Submission.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import {protect,allow} from '../middleware/auth.js';
import notify from '../utils/notify.js';
const router=Router();
router.post('/',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const course=await Course.findById(req.body.courseId);if(!course)return res.status(404).json({message:'Course not found'});
  if(req.user.role!=='admin'&&String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  const assignment=await Assignment.create(req.body);
  const enrollments=await Enrollment.find({courseId:course._id});
  await Promise.all(enrollments.map(e=>notify(e.studentId,`New assignment: ${assignment.title}`)));
  res.status(201).json({assignment});
 }catch(e){next(e)}
});
router.get('/course/:courseId',protect,async(req,res,next)=>{
 try{
  const assignments=await Assignment.find({courseId:req.params.courseId}).sort({dueDate:1});
  if(req.user.role==='student'&&!await Enrollment.findOne({studentId:req.user._id,courseId:req.params.courseId}))return res.status(403).json({message:'Not enrolled'});
  res.json({assignments});
 }catch(e){next(e)}
});
router.post('/:id/submit',protect,allow('student'),async(req,res,next)=>{
 try{
  const assignment=await Assignment.findById(req.params.id);if(!assignment)return res.status(404).json({message:'Assignment not found'});
  if(!await Enrollment.findOne({studentId:req.user._id,courseId:assignment.courseId}))return res.status(403).json({message:'Not enrolled'});
  const submission=await Submission.findOneAndUpdate({assignmentId:assignment._id,studentId:req.user._id},{content:req.body.content,status:'submitted',submittedAt:new Date(),score:null,feedback:''},{new:true,upsert:true,setDefaultsOnInsert:true});
  const course=await Course.findById(assignment.courseId);await notify(course.instructorId,`New submission for ${assignment.title}`);
  res.status(201).json({submission});
 }catch(e){next(e)}
});
router.get('/:id/submissions',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const assignment=await Assignment.findById(req.params.id);if(!assignment)return res.status(404).json({message:'Assignment not found'});
  const course=await Course.findById(assignment.courseId);
  if(req.user.role!=='admin'&&String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  res.json({submissions:await Submission.find({assignmentId:assignment._id}).populate('studentId','name email')});
 }catch(e){next(e)}
});
router.put('/submissions/:submissionId/grade',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const sub=await Submission.findById(req.params.submissionId).populate('assignmentId');
  if(!sub)return res.status(404).json({message:'Submission not found'});
  const course=await Course.findById(sub.assignmentId.courseId);
  if(req.user.role!=='admin'&&String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  const score=Number(req.body.score);
  if(!Number.isFinite(score)||score<0||score>sub.assignmentId.marks)return res.status(400).json({message:'Score is outside the allowed range'});
  sub.score=score;sub.feedback=req.body.feedback||'';sub.status='graded';await sub.save();
  await notify(sub.studentId,`Your assignment "${sub.assignmentId.title}" has been graded`);
  res.json({submission:sub});
 }catch(e){next(e)}
});
router.get('/mine/submissions',protect,allow('student'),async(req,res,next)=>{
 try{res.json({submissions:await Submission.find({studentId:req.user._id}).populate('assignmentId')})}catch(e){next(e)}
});
export default router;
