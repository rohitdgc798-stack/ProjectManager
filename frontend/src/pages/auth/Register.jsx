import {useState} from "react";
import {useNavigate,Link} from "react-router-dom";
import api from "../../services/api";

export default function Register(){

const navigate=useNavigate();

const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const register = async () => {
  try {
    const response = await api.post("accounts/register/", {
      username,
      email,
      password,
    });

    console.log(response.data);
    alert("Registration Successful");

    navigate("/");
  } catch (error) {
    console.error(error);

    if (error.response) {
      alert(JSON.stringify(error.response.data));
    } else {
      alert("Cannot connect to Django backend");
    }
  }
};

return(

<div className="min-h-screen bg-slate-100 flex justify-center items-center">

<div className="bg-white shadow-xl rounded-2xl p-10 w-96">

<h1 className="text-3xl font-bold text-center mb-8">

Register

</h1>

<input

className="border w-full p-3 rounded-lg mb-4"

placeholder="Username"

value={username}

onChange={(e)=>setUsername(e.target.value)}

/>

<input

className="border w-full p-3 rounded-lg mb-4"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>

<input

type="password"

className="border w-full p-3 rounded-lg mb-5"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<button

onClick={register}

className="bg-green-600 text-white w-full rounded-lg p-3"

>

Register

</button>

<p className="text-center mt-5">

<Link to="/">

Login

</Link>

</p>

</div>

</div>

)

}