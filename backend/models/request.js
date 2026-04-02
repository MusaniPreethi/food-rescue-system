import mongoose from "mongoose";
const requestSchema=new mongoose.Schema({
    foodId:String,
    volunteerId:String,
    status:String,
    pickupTime:String,
    deliveryLocation:String,
   

})
const requestModel=mongoose.model("Request",requestSchema);
export default requestModel;
