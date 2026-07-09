import Projects from "./pages/projects/Projects";
import Tasks from "./pages/tasks/Tasks";
import Team from "./pages/team/Team";
import Calendar from "./pages/calendar/Calendar";
import Settings from "./pages/settings/Settings";
import {Routes,Route} from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";

export default function AppRoutes(){

return(

<Routes>
    <Route path="/projects" element={<Projects />} />
<Route path="/tasks" element={<Tasks />} />
<Route path="/team" element={<Team />} />
<Route path="/calendar" element={<Calendar />} />
<Route path="/settings" element={<Settings />} />

<Route path="/" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>

<Route path="/dashboard" element={<Dashboard/>}/>

</Routes>

)

}