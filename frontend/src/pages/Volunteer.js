import { useEffect, useState } from "react";
import axios from "axios";

function Volunteer() {
  const [foods, setFoods] = useState([]);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
console.log(user._id)
  // Fetch both active foods and your accepted foods
  const getDashboardFoods = async () => {
    try {
      // All foods
      const resAll = await axios.get("http://localhost:5000/food/foods");
      // Foods accepted by this volunteer
      const resMy = await axios.get(
        `http://localhost:5000/food/my-requests/${user._id}`
      );

      // Merge: Active foods + My accepted foods (avoid duplicates)
      const activeFoods = resAll.data.filter((f) => f.status === "active");
      const mergedFoods = [...activeFoods, ...resMy.data];

      setFoods(mergedFoods);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user) {
      getDashboardFoods();
    }
  }, []);

  // Accept a food pickup
  const acceptPickup = async (foodId) => {
    try {
      await axios.post("http://localhost:5000/request/accept-pickup", {
        foodId,
        volunteerId: user._id,
      });
      alert("Pickup accepted");
      getDashboardFoods(); // Refresh dashboard
    } catch (err) {
      console.log(err);
    }
  };

  // Mark food as delivered
  const markDelivered = async (foodId) => {
    try {
      await axios.post("http://localhost:5000/request/mark-pickup", {
        foodId,
      });
      alert("Food delivered");
      getDashboardFoods(); // Refresh dashboard
    } catch (err) {
      console.log(err);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  if (!user) {
    return <h2>Login first</h2>;
  }

  return (
    <div className="container">
      <h2>Volunteer Dashboard</h2>
      <button className="logout" onClick={logout}>Logout</button>
      <button onClick={getDashboardFoods}>Refresh</button>

      {foods.map((food) => (
        <div className="card" key={food._id} style={{ border: "1px solid gray", padding: 10, margin: 10 }}>
          <h3>{food.foodName}</h3>
          <p>Quantity: {food.quantity}</p>
          <p>Location: {food.location}</p>
          <p>Status: {food.status}</p>

          {/* Accept button for active foods */}
          {food.status === "active" && (
            <button className="accept" onClick={() => acceptPickup(food._id)}>Accept Food</button>
          )}

          {/* Mark delivered button only for foods accepted by this volunteer */}
          {food.status === "accepted" && food.volunteerId === user._id && (
            <button className="deliver" onClick={() => markDelivered(food._id)}>Mark Delivered</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Volunteer;