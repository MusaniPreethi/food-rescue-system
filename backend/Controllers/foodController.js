import foodModel from "../models/food.js";
import mongoose from "mongoose";
const addFood=async(req,res)=>{
    try{
        const food=foodModel.create(req.body)
        await food.save()
        res.send("Food added succesfully")
    }
    catch(err){
        res.send(err);
    }
}
const getFood=async(req,res)=>{
    try{
        const food=await foodModel.find({status:"active"})
        res.send(food)
    }
    catch(err){
        res.send(err)
    }
}
const getMyRequests=async(req,res)=>{
    const {volunteerId}=req.params
    const foods=await foodModel.find({
        volunteerId:new mongoose.Types.ObjectId(volunteerId),
        status:"accepted"
    })
    res.send(foods)
}
export {addFood,getFood,getMyRequests}