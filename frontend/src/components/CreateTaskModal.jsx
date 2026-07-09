import {useState} from "react";
import api from "../services/api";


export default function CreateTaskModal({close,refresh,projects}){


const [title,setTitle]=useState("");
const [description,setDescription]=useState("");
const [project,setProject]=useState("");



const createTask=async()=>{

try{

const token=localStorage.getItem("access");


await api.post(
"projects/tasks/",
{
title,
description,
project,
status:"todo"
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
Create Task
</h2>



<input

className="border w-full p-3 mb-4 rounded"

placeholder="Task title"

value={title}

onChange={(e)=>setTitle(e.target.value)}

/>



<textarea

className="border w-full p-3 mb-4 rounded"

placeholder="Description"

value={description}

onChange={(e)=>setDescription(e.target.value)}

/>




<select

className="border w-full p-3 mb-4 rounded"

value={project}

onChange={(e)=>setProject(e.target.value)}

>


<option value="">
Select Project
</option>


{

projects.map((p)=>(

<option key={p.id} value={p.id}>

{p.name}

</option>

))

}


</select>




<button

onClick={createTask}

className="bg-green-600 text-white w-full p-3 rounded"

>

Create Task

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