import userModel from "../models/user.js";
const registerUser=async (req,res)=>{
    try{
        const user=userModel.create(req.body)
        await user.save()
        res.send("Register successfully");
    }
    catch(err){
        res.send(err);
    }
}
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email, password });
  if (user) res.send(user);
  else res.send("user not found");
};
export {registerUser,loginUser}
