import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    foodName: String,
    quantity: String,
    foodType: String,
    cookedTime: String,
    expiryTime: String,
    location: String,
    status: {
        type: String,
        enum: ["active", "accepted", "delivered"],
        default: "active"
    },
    volunteerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }
})

const foodModel = mongoose.model("Food", foodSchema)
export default foodModel;