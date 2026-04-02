import logo from './logo.svg';
import './styles.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import HostelDashboard from './pages/HostelDashboard';
import Volunteer from './pages/Volunteer';
import BASE_URL from "./config";



function App() {
  useEffect(()=>{
  fetch(`${BASE_URL}/api/endpoint`)
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.error("API fetch error:", err));
  }, []);

  return (
<Router>

<Routes>

 <Route path="/" element={<Login/>}/>
 <Route path="/register" element={<Register/>}></Route>
 <Route path="/hostel" element={<HostelDashboard/>}></Route>
 <Route path="/volunteer" element={<Volunteer/>}></Route>
 </Routes>
 </Router>
  )
}

export default App;
