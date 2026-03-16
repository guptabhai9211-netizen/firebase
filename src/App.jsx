import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./Components/Pages/Home";
import Login from "./Components/Pages/Login";
import Signup from "./Components/Pages/Signup";
import ForgotPassword from "./Components/Pages/ForgetPassword";
import ProtectedRoute from "./Components/ProtectetdRoute";
import Dashboard from "./Components/Pages/Dashboard";

export default function App(){

return(

<>

<Toaster/>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/signup" element={<Signup/>}/>
<Route path="/forgot" element={<ForgotPassword/>}/>

<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}
/>

</Routes>

</>

);

}