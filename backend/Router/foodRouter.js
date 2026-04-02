import express from 'express'
import { addFood,getFood, getMyRequests } from '../Controllers/foodController.js'
const foodRouter=express.Router()
foodRouter.post("/add-food",addFood)
foodRouter.get("/foods",getFood) 
foodRouter.get("/my-requests/:volunteerId",getMyRequests)
export default foodRouter;