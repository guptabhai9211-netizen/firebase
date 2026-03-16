import { useState } from "react";
import { auth } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Signup(){

const navigate = useNavigate();

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleSignup = async(e)=>{
e.preventDefault();

try{
await createUserWithEmailAndPassword(auth,email,password);
toast.success("Account Created");
navigate("/dashboard");
}catch(error){
toast.error(error.message);
}
};

return(

<div className="flex items-center justify-center h-screen bg-gray-100">

<div className="bg-white p-8 rounded shadow-md w-96">

<h2 className="text-2xl font-bold mb-4 text-center">
Signup
</h2>

<form onSubmit={handleSignup} className="space-y-4">

<input
type="email"
placeholder="Email"
className="w-full border p-2 rounded"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="w-full border p-2 rounded"
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="w-full bg-green-500 text-white p-2 rounded">
Signup
</button>

</form>

<p className="mt-3 text-center text-sm">
Already have account? <Link to="/login">Login</Link>
</p>

</div>

</div>

);

}