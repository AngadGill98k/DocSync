import mongoose from '../db.js'
const projectschema=new mongoose.Schema({
    name:String,
    users:[{id:String,name:String}],
    content:String
})
const Project=mongoose.model('project',projectschema)
export default Project