import {useState} from "react";
import api from "../services/api";


export default function CreateProjectModal({close,refresh}){


const [name,setName]=useState("");
const [description,setDescription]=useState("");


const createProject=async()=>{

try{

const token=localStorage.getItem("access");


await api.post(
"projects/projects/",
{
name,
description
},
{
headers:{
Authorization:`Bearer ${token}`
}
}
);


refresh();
close();


}
catch(error){

console.log(error);

}

}



return(

<div className="fixed inset-0 bg-black/40 flex items-center justify-center">


<div className="bg-white p-8 rounded-2xl w-96">


<h2 className="text-2xl font-bold mb-5">
Create Project
</h2>


<input
className="border w-full p-3 mb-4 rounded"
placeholder="Project name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>


<textarea
className="border w-full p-3 mb-4 rounded"
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>



<button
onClick={createProject}
className="bg-blue-600 text-white w-full p-3 rounded"
>
Create
</button>


<button
onClick={close}
className="mt-3 w-full"
>
Cancel
</button>



</div>


</div>


)

}