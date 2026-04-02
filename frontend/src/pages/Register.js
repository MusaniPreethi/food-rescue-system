import { useEffect, useState } from "react";
import axios from "axios";
function Register(){
    const[user,setUser]=useState({
        name:"",
        email:"",
        phone:"",
        role:"",
        location:""
    })
    const handleChange=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
    }
    const handleSubmit=async(e)=>{
        e.preventDefault()
        await axios.post("http://localhost:5000/users/register",user)
        alert("user Registered")
    }
    return(
        <div>
            <h2>Register</h2>
            
                <input name="name" placeholder="name" onChange={handleChange}></input>
                 <input name="email" placeholder="email" onChange={handleChange}></input>
                 <input name="phone" placeholder="phone" onChange={handleChange}></input>
                 <input name="role" placeholder="role (hostel/volunteer)" onChange={handleChange}></input>
                  <input name="location" placeholder="location" onChange={handleChange}></input>
                  <button onClick={handleSubmit}>Register</button>

                
            
        </div>
    )

}
export default Register