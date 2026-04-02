import { useState } from "react";
import axios from "axios";
function HostelDashboard(){
    const [food,setFood]=useState({
        foodName:"",
        quantity:"",
        foodType:"",
        cookedTime:"",
        expiryTime:"",
        location:""
       
    })
    const storedUser=localStorage.getItem("user")
    const user=storedUser?JSON.parse(storedUser):null
    if(!user){
        return <h2>please login first</h2>
    }
    const handleChange=(e)=>{
        setFood({...food,[e.target.name]:e.target.value})

    }
    const addFood=async()=>{
        try{
        await axios.post(
        "http://localhost:5000/food/add-food",
        food
        )
        alert("food added");
    
    setFood({
        foodName:"",
        quantity:"",
        foodType:"",
        cookedTime:"",
        expiryTime:"",
      
        location:""
    }
    )
} catch(err){
    console.log(err)
    alert("error in adding food");
}
    }

    const logout=()=>{
        localStorage.removeItem("user")
        window.location.href="/"
    }
    return(
        <div className="container">
            <h2>Hostel Manager Dashboard</h2>
            <button onClick={logout}>Logout</button>
            <input name="foodName" value={food.foodName} placeholder="Food Name" onChange={handleChange}/>
            <div className="card">
<h3>Add Food</h3>
             <input name="quantity" value={food.quantity}placeholder="Quantity" onChange={handleChange}/>
                <input name="foodType" value={food.foodType} placeholder="Food Type" onChange={handleChange}/>
   <input name="cookedTime" placeholder="cooked Time"  value={food.cookedTime} onChange={handleChange}/>
   <input name="expiryTime" placeholder="Expiry Time" value={food.expiryTime} onChange={handleChange}/>

              <input name="location" placeholder="Location" value={food.location} onChange={handleChange}/>
<button onClick={addFood} >ADD FOOD</button>   
</div>        
            
        </div>
    )
}
export default HostelDashboard;