import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import foodRouter from './Router/foodRouter.js'
import userRouter from './Router/userRouter.js'
import requestRouter from './Router/requestRouter.js'
import dbConnect from './config/db.js'
const app=express();
app.use(express.json());
app.use(cors())
app.use(express.urlencoded({extended:true}))
dotenv.config()
const PORT=process.env.PORT || 5000;

const startServer=async()=>{
  await dbConnect()
app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})
}
app.get("/",(req,res)=>{
  res.send("Api is runnig");
})
app.use("/users",userRouter)
app.use("/food",foodRouter)
app.use("/request",requestRouter)
startServer()
