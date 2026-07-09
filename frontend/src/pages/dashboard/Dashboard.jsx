import Sidebar from "../../components/Sidebar";
import AddTeamModal from "../../components/AddTeamModal";
import CreateProjectModal from "../../components/CreateProjectModal";

import CreateTaskModal from "../../components/CreateTaskModal";

import { useEffect, useState } from "react";

import api from "../../services/api";



export default function Dashboard(){


const [team, setTeam] = useState([]);
const [projects,setProjects] = useState([]);

const [tasks,setTasks] = useState([]);

const [showModal,setShowModal] = useState(false);

const [showTaskModal,setShowTaskModal] = useState(false);
const [showTeamModal, setShowTeamModal] = useState(false);



useEffect(()=>{

    loadDashboard();

},[]);





const loadDashboard = async()=>{



    try{



        const token = localStorage.getItem("access");



        const config = {

            headers:{

                Authorization:`Bearer ${token}`

            }

        };





        const projectResponse = await api.get(
    "projects/projects/",
    config
);

const taskResponse = await api.get(
    "projects/tasks/",
    config
);

const teamResponse = await api.get(
    "accounts/users/",
    config
);

setProjects(projectResponse.data);

setTasks(taskResponse.data);

setTeam(teamResponse.data);





    }

    catch(error){



        console.log(error);



    }



};







return(



<div className="min-h-screen bg-slate-100 flex">





<Sidebar />







{/* Main Dashboard */}



<div className="flex-1 ml-64 p-10">









<div className="flex gap-4">



<button

onClick={()=>setShowModal(true)}

className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow"

>

+ New Project

</button>





<button

onClick={()=>setShowTaskModal(true)}

className="bg-green-600 text-white px-6 py-3 rounded-xl shadow"

>

+ New Task

</button>

<button
  onClick={() => setShowTeamModal(true)}
  className="bg-purple-600 text-white px-6 py-3 rounded-xl shadow"
>
  + Add Team
</button>



</div>







{/* Cards */}



<div className="grid grid-cols-3 gap-6 mb-10">





<div className="bg-white rounded-2xl shadow p-6">



<p className="text-gray-500">

Projects

</p>



<h2 className="text-5xl font-bold mt-3">

{projects.length}

</h2>



</div>







<div className="bg-white rounded-2xl shadow p-6">



<p className="text-gray-500">

Tasks

</p>



<h2 className="text-5xl font-bold mt-3">

{tasks.length}

</h2>



</div>







<div className="bg-white rounded-2xl shadow p-6">



<p className="text-gray-500">

Team Members

</p>



<h2 className="text-5xl font-bold mt-3">
{team.length}
</h2>



</div>





</div>











{/* Recent Projects */}



<div className="bg-white rounded-2xl shadow p-6 mb-8">



<h2 className="text-2xl font-bold mb-5">

Recent Projects

</h2>





{

projects.length === 0 ?



<p className="text-gray-500">

No projects found

</p>



:



projects.slice(0,5).map(project=>(



<div

key={project.id}

className="border-b py-3"

>



<h3 className="font-semibold">

{project.name}

</h3>



<p className="text-gray-500">

{project.description}

</p>





</div>



))



}





</div>











{/* Recent Tasks */}



<div className="bg-white rounded-2xl shadow p-6">





<h2 className="text-2xl font-bold mb-5">

Recent Tasks

</h2>





{



tasks.length === 0 ?



<p className="text-gray-500">

No tasks found

</p>





:



tasks.slice(0,5).map(task=>(



<div

key={task.id}

className="border-b py-3 flex justify-between"

>



<span>

{task.title}

</span>





<span className="text-blue-600">

{task.status}

</span>





</div>





))



}





</div>







</div>





{

showModal &&

<CreateProjectModal

close={()=>setShowModal(false)}

refresh={loadDashboard}

/>

}



{

showTaskModal && (



<CreateTaskModal



close={()=>setShowTaskModal(false)}



refresh={loadDashboard}



projects={projects}



/>




)

}

{
  showTeamModal && (
    <AddTeamModal
      close={() => setShowTeamModal(false)}
      refresh={loadDashboard}
    />
  )
}





</div>







)

}