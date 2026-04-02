import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    role:String,
    location:String
})
const userModel=mongoose.model("User",userSchema);
export default userModel