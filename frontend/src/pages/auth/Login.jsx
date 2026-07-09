import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";

export default function Login() {

    const navigate = useNavigate();

    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");

    const login=async()=>{

        try{

            const res=await api.post("accounts/login/",{

                username,
                password

            });

            localStorage.setItem("access",res.data.access);
            localStorage.setItem("refresh",res.data.refresh);

            navigate("/dashboard");

        }

        catch{

            alert("Invalid Username or Password");

        }

    }

    return(

<div className="min-h-screen flex justify-center items-center bg-slate-100">

<div className="bg-white p-10 rounded-2xl shadow-xl w-96">

<h1 className="text-3xl font-bold text-center mb-8">
Login
</h1>

<input

className="border w-full p-3 rounded-lg mb-4"

placeholder="Username"

value={username}

onChange={(e)=>setUsername(e.target.value)}

/>

<input

type="password"

className="border w-full p-3 rounded-lg mb-5"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<button

onClick={login}

className="w-full bg-blue-600 text-white rounded-lg p-3"

>

Login

</button>

<p className="text-center mt-5">

<Link to="/register">

Create Account

</Link>

</p>

</div>

</div>

    )

}