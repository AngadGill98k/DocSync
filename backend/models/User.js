import mongoose from '../db.js'

const userschema=new mongoose.Schema({
    name:String,
    mail:String,
    pass:String,
    project:[{id:String,name:String}],
    request:[String],
    friend:[{id:String,name:String}]
})
const User=mongoose.model('User',userschema)
export default User 