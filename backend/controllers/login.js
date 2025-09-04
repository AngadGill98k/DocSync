import jwt from "jsonwebtoken";
import passport from "passport";

import {SECRET_KEY} from "../auth.js"

import User from "../models/User.js"
import bcrypt from "bcrypt";

export const signin=(req,res,next)=>{
    passport.authenticate('local', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ message: info.message || 'Login failed' });
    }
    
    const payload = { id: user.id, username: user.username };
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });

    return res.json({ message: 'Login successful', token });

  })(req, res, next);
}

export const signup=(async (req,res,next)=>{
    try {
    const { name,pass,mail } = req.body;
    const hashedpass = await bcrypt.hash(pass, 10);
    const user = new User({ name,pass:hashedpass,mail });
    await user.save();
    res.status(201).json({ message: 'Signup successful' });
  } catch (err) {
    res.status(500).json({ error: err.message,msg:false }); 
  }
})

export const logout=(req,res)=>{
//   req.logout(err => {
//     if (err) return res.status(500).send('Logout error');
//     req.session.destroy(() => {
//       res.clearCookie('connect.sid');
//       res.send('Logged out');
//     });
//   });
}