import { useState } from "react";
import { auth } from "../../firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import toast from "react-hot-toast";

export default function ForgotPassword(){

const [email,setEmail]=useState("");

const resetPassword = async(e)=>{
e.preventDefault();

try{
await sendPasswordResetEmail(auth,email);
toast.success("Password reset email sent");
}catch(error){
toast.error(error.message);
}
};

return(

<div className="flex items-center justify-center h-screen bg-gray-100">

<div className="bg-white p-8 rounded shadow-md w-96">

<h2 className="text-2xl font-bold mb-4 text-center">
Reset Password
</h2>

<form onSubmit={resetPassword} className="space-y-4">

<input
type="email"
placeholder="Enter Email"
className="w-full border p-2 rounded"
onChange={(e)=>setEmail(e.target.value)}
/>

<button className="w-full bg-purple-500 text-white p-2 rounded">
Send Reset Email
</button>

</form>

</div>

</div>

);

}