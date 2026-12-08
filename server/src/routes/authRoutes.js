import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = Router();
const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const safe = user => ({ id: user._id, name: user.name, email: user.email, role: user.role, profile: user.profile });
router.post('/register', async (req,res,next) => {
 try {
  const { name,email,password,role } = req.body;
  if (!name || !email || !password || password.length < 8) return res.status(400).json({message:'Name, email and password (minimum 8 characters) are required'});
  if (await User.findOne({email})) return res.status(409).json({message:'Email already registered'});
  // Public registration cannot create administrators.
  const user = await User.create({name,email,passwordHash:await bcrypt.hash(password,12),role:role === 'instructor' ? 'instructor' : 'student'});
  res.status(201).json({token:tokenFor(user._id),user:safe(user)});
 } catch(e){next(e)}
});
router.post('/login', async (req,res,next) => {
 try {
  const user = await User.findOne({email:req.body.email});
  if (!user || !(await bcrypt.compare(req.body.password || '',user.passwordHash))) return res.status(401).json({message:'Invalid email or password'});
  res.json({token:tokenFor(user._id),user:safe(user)});
 } catch(e){next(e)}
});
router.get('/me',protect,(req,res)=>res.json({user:req.user}));
router.put('/profile',protect,async(req,res,next)=>{
 try {
  const user=await User.findByIdAndUpdate(req.user._id,{name:req.body.name,profile:{...req.user.profile,...req.body.profile}},{new:true}).select('-passwordHash');
  res.json({user});
 }catch(e){next(e)}
});
router.put('/password',protect,async(req,res,next)=>{
 try {
  const user=await User.findById(req.user._id);
  if(!await bcrypt.compare(req.body.currentPassword || '',user.passwordHash)) return res.status(400).json({message:'Current password is incorrect'});
  if(!req.body.newPassword || req.body.newPassword.length<8) return res.status(400).json({message:'New password must be at least 8 characters'});
  user.passwordHash=await bcrypt.hash(req.body.newPassword,12); await user.save(); res.json({message:'Password updated'});
 }catch(e){next(e)}
});
export default router;
