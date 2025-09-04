import User from "../models/User.js"
import Project from "../models/Project.js";

export const project=async (req,res,next)=>{
   try {
    let {project}=req.body;
    console.log("Project (project.project)",project);
    let proj=await Project.findById(project.id)
    res.json({msg:true,project:proj})
   } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error",err });
   } 
}