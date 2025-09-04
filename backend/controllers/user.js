import User from "../models/User.js"
import Project from "../models/Project.js"
export const user=async (req,res,next)=>{
    try{
        let userid=req.user
        console.log("Getting user (user.user)",userid);
        let user=await User.findById(userid).select("name friend project");
        res.json({msg:true,user});
    }catch(err){
        console.error(err);
        res.status(500).json({ error: "Server error",err });
    }
}

export const search_user = async (req, res, next) => {
    try {
        let { name } = req.query
        console.log("Searhcing for user (user.search_user)", name);
        let user = await User.findOne({ name: name }).select("name _id");
        if (user) {
            res.json({ msg: true, user: user })
        } else {
            res.json({ msg: "not found" })
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error",err });
    }
}

export const add_friend=async(req,res,next)=>{
    try{
        let {friend}=req.body;
        let userid=req.user
        console.log("Adding friend (user.add_friend)",userid,friend);
        let friend_profile=await User.findById(friend._id);
        let user_profile=await User.findById(userid);
        if(!user_profile.friend.includes(friend._id)){
            user_profile.friend.push({id:friend._id,name:friend.name});
            friend_profile.friend.push({id:userid,name:user_profile.name});
        }
        await user_profile.save();
        await friend_profile.save();
        res.json({msg:"friend added"})
        
    }catch(err){
        console.error(err);
        res.status(500).json({ error: "Server error",err });
    }

}

export const adding_project=async(req,res,next)=>{
    try{
        let {friends,name}=req.body;
        let userid=req.user
        console.log("Adding project (user.adding_project)",userid,friends,name);
        let project=new Project({ 
            name,
            users:friends.map(friend=>({id:friend.id,name:friend.name}))
        })
        await project.save()
        let user_profile=await User.findById(userid);
        project.users.push({id:userid,name:user_profile.name}); 
        await project.save();
        user_profile.project.push({id:project._id,name:project.name});
        await user_profile.save();

        friends.forEach(async(friend,index)=>{
            console.log(friend);
            let friend_profile= await User.findById(friend.id);
            friend_profile.project.push({id:project._id,name:project.name});
            await friend_profile.save();
        });
        
        res.json({msg:true,project:{name:project.name,id:project._id},user_profile})
    }catch(err){
        console.error(err);
        res.status(500).json({ error: "Server error",err });
    }
}

export const get_project=async (req,res,next)=>{
    try{
        let userid=req.user
        console.log("Getting project (user.get_project)",userid);
        let user=await User.findById(userid).select("project");
        res.json({msg:true,projects:user});
    }   catch(err){
        console.error(err);
        res.status(500).json({ error: "Server error",err });
    }
}