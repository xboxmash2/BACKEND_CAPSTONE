import {Router} from 'express';
import Quiz from '../models/Quiz.js';
import QuizAttempt from '../models/QuizAttempt.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import {protect,allow} from '../middleware/auth.js';
import notify from '../utils/notify.js';
const router=Router();
router.post('/',protect,allow('instructor','admin'),async(req,res,next)=>{
 try{
  const course=await Course.findById(req.body.courseId);if(!course)return res.status(404).json({message:'Course not found'});
  if(req.user.role!=='admin'&&String(course.instructorId)!==String(req.user._id))return res.status(403).json({message:'Not your course'});
  const quiz=await Quiz.create(req.body);
  const enrollments=await Enrollment.find({courseId:course._id});
  await Promise.all(enrollments.map(e=>notify(e.studentId,`New quiz available: ${quiz.title}`)));
  res.status(201).json({quiz});
 }catch(e){next(e)}
});
router.get('/course/:courseId',protect,async(req,res,next)=>{
 try{
  if(req.user.role==='student'&&!await Enrollment.findOne({studentId:req.user._id,courseId:req.params.courseId}))return res.status(403).json({message:'Not enrolled'});
  const quizzes=await Quiz.find({courseId:req.params.courseId}).select('-questions.correctIndex');
  res.json({quizzes});
 }catch(e){next(e)}
});
router.get('/:id',protect,async(req,res,next)=>{
 try{
  const quiz=await Quiz.findById(req.params.id);if(!quiz)return res.status(404).json({message:'Quiz not found'});
  if(req.user.role==='student'&&!await Enrollment.findOne({studentId:req.user._id,courseId:quiz.courseId}))return res.status(403).json({message:'Not enrolled'});
  const questions=quiz.questions.map(q=>({id:q._id,prompt:q.prompt,options:q.options,points:q.points}));
  res.json({quiz:{_id:quiz._id,title:quiz.title,courseId:quiz.courseId,questions}});
 }catch(e){next(e)}
});
router.post('/:id/attempt',protect,allow('student'),async(req,res,next)=>{
 try{
  const quiz=await Quiz.findById(req.params.id);if(!quiz)return res.status(404).json({message:'Quiz not found'});
  if(!await Enrollment.findOne({studentId:req.user._id,courseId:quiz.courseId}))return res.status(403).json({message:'Not enrolled'});
  const answers=Array.isArray(req.body.answers)?req.body.answers:[];
  let score=0,total=0;
  quiz.questions.forEach((q,i)=>{total+=q.points;if(Number(answers[i])===q.correctIndex)score+=q.points});
  const attempt=await QuizAttempt.create({quizId:quiz._id,studentId:req.user._id,answers,score,total});
  await notify(req.user._id,`Quiz result: ${score}/${total}`);
  res.status(201).json({attempt});
 }catch(e){next(e)}
});
router.get('/history/mine',protect,allow('student'),async(req,res,next)=>{
 try{res.json({attempts:await QuizAttempt.find({studentId:req.user._id}).populate('quizId','title').sort({createdAt:-1})})}catch(e){next(e)}
});
export default router;
