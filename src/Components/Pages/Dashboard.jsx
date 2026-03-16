import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){

const user = auth.currentUser;
const navigate = useNavigate();

const logout = async()=>{
await signOut(auth);
navigate("/login");
};

return(

<div className="flex flex-col items-center justify-center h-screen bg-gray-100">

<div className="bg-white p-8 rounded shadow-md text-center">

<img
src={user?.photoURL}
className="w-20 h-20 rounded-full mx-auto"
/>

<h2 className="text-xl font-bold mt-4">
{user?.displayName}
</h2>

<p className="text-gray-500">
{user?.email}
</p>

<button
onClick={logout}
className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
>
Logout
</button>

</div>

</div>

);

}