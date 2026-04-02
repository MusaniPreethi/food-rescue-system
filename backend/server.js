import express from 'express'
import cors from 'cors'
import foodRouter from './Router/foodRouter.js'
import userRouter from './Router/userRouter.js'
import requestRouter from './Router/requestRouter.js'
import dbConnect from './config/db.js'
const app=express();
app.use(express.json());
app.use(cors())
app.use(express.urlencoded({extended:true}))
const port=5000;
const startServer=async()=>{
  await dbConnect()
app.listen(port,()=>{
    console.log(`http://localhost:${port}`);
})
}
app.get("/",(req,res)=>{
  res.send("Api is runnig");
})
app.use("/users",userRouter)
app.use("/food",foodRouter)
app.use("/request",requestRouter)
startServer()
