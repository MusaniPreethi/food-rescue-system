import requestModel from "../models/request.js";
import foodModel from "../models/food.js";

const acceptPickup=async(req,res)=>{
    const {foodId,volunteerId}=req.body
    const food=await foodModel.findById(foodId)
    if(!food){
        return res.send("food not found")
    }
    if(food.status==='accepted'){
        return res.send("food already pickup")
    }
    const request=new requestModel({
        foodId:foodId,
        volunteerId:volunteerId,
        status:"accepted"
    })
    await request.save()
 
    await foodModel.findByIdAndUpdate(foodId,{status:"accepted",volunteerId:volunteerId})
    res.send("pickup accepted")
}
const markDelivered=async(req,res)=>{
    const{foodId}=req.body
    await foodModel.findByIdAndUpdate(foodId,{status:"delivered"})
    res.send("food delivered sucessfully")
}
export {acceptPickup,markDelivered}


