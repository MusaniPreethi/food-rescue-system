import express from 'express'
import { acceptPickup,markDelivered } from '../Controllers/requestController.js'
const requestRouter=express.Router()
requestRouter.post("/accept-pickup",acceptPickup)
requestRouter.post("/mark-pickup",markDelivered)
export default requestRouter