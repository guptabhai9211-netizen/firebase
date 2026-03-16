import { useState } from "react";
import { auth, googleProvider, githubProvider } from "../../firebase";
import {
signInWithEmailAndPassword,
signInWithPopup
} from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export default function Login() {

const navigate = useNavigate();

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleLogin = async(e)=>{
e.preventDefault();

try{
await signInWithEmailAndPassword(auth,email,password);
toast.success("Login Successful");
navigate("/dashboard");
}catch(error){
toast.error(error.message);
}
};

const googleLogin = async()=>{
try{
await signInWithPopup(auth,googleProvider);
navigate("/dashboard");
}catch(error){
toast.error(error.message);
}
};

const githubLogin = async()=>{
try{
await signInWithPopup(auth,githubProvider);
navigate("/dashboard");
}catch(error){
toast.error(error.message);
}
};

return(

<div className="flex items-center justify-center h-screen bg-gray-100">

<div className="bg-white p-8 rounded-lg shadow-md w-96">

<h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

<form onSubmit={handleLogin} className="space-y-4">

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

<button className="w-full bg-blue-500 text-white p-2 rounded">
Login
</button>

</form>

<div className="flex justify-between mt-3 text-sm">

<Link to="/signup">Signup</Link>

<Link to="/forgot">Forgot Password</Link>

</div>

<div className="mt-4 space-y-2">

<button
onClick={googleLogin}
className="flex items-center justify-center gap-2 w-full border p-2 rounded"
>
<FcGoogle/> Sign in with Google
</button>

<button
onClick={githubLogin}
className="flex items-center justify-center gap-2 w-full border p-2 rounded"
>
<FaGithub/> Sign in with GitHub
</button>

</div>

</div>

</div>

);

}