import { useEffect, useState } from "react";
import axios from "axios";
function Login(){
    const[email,setEmail]=useState("")
    const[phone,setPhone]=useState("")
    const handleLogin=async()=>{
        const res=await axios.post("http://localhost:5000/users/login",{email,phone})
        localStorage.setItem("user",JSON.stringify(res.data.user))
        console.log(res.data)
           localStorage.setItem("user", JSON.stringify(res.data));
        alert("login success")
        if(res.data.role==="hostel"){
            window.location.href="/hostel"
        }
        else{
            window.location.href="/volunteer"
        }
    }
    return( <div className="container">
        <h2>Login</h2>
        <input placeholder="email" onChange={(e)=>setEmail(e.target.value)}/>
        <input placeholder="phone" onChange={(e)=>setPhone(e.target.value)}/>
        <button onClick={handleLogin}>Login</button>
    </div>
    )
}
export default Login