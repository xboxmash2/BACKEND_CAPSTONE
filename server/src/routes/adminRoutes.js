import {Router} from 'express';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import {protect,allow} from '../middleware/auth.js';
const router=Router();
router.use(protect,allow('admin'));
router.get('/overview',async(_req,res,next)=>{
 try{
  const [users,courses,enrollments,publishedCourses]=await Promise.all([
   User.countDocuments(),Course.countDocuments(),Enrollment.countDocuments(),Course.countDocuments({status:'published'})
  ]);
  res.json({stats:{users,courses,enrollments,publishedCourses}});
 }catch(e){next(e)}
});
router.get('/users',async(_req,res,next)=>{try{res.json({users:await User.find().select('-passwordHash').sort({createdAt:-1})})}catch(e){next(e)}});
router.put('/users/:id/role',async(req,res,next)=>{
 try{
  if(!['student','instructor','admin'].includes(req.body.role))return res.status(400).json({message:'Invalid role'});
  if(String(req.user._id)===req.params.id&&req.body.role!=='admin')return res.status(400).json({message:'You cannot remove your own admin role'});
  const user=await User.findByIdAndUpdate(req.params.id,{role:req.body.role},{new:true}).select('-passwordHash');
  if(!user)return res.status(404).json({message:'User not found'});res.json({user});
 }catch(e){next(e)}
});
router.delete('/users/:id',async(req,res,next)=>{
 try{if(String(req.user._id)===req.params.id)return res.status(400).json({message:'You cannot delete your own account'});await User.findByIdAndDelete(req.params.id);res.json({message:'User deleted'})}catch(e){next(e)}
});
router.get('/courses',async(_req,res,next)=>{try{res.json({courses:await Course.find().populate('instructorId','name email').sort({createdAt:-1})})}catch(e){next(e)}});
router.put('/courses/:id/status',async(req,res,next)=>{
 try{if(!['published','unpublished','draft'].includes(req.body.status))return res.status(400).json({message:'Invalid status'});const course=await Course.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true});if(!course)return res.status(404).json({message:'Course not found'});res.json({course})}catch(e){next(e)}
});
export default router;
