import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Calendar,
  Settings
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white fixed left-0 top-0">

      <div className="text-3xl font-bold p-6 border-b border-slate-700">
        🚀 TaskFlow
      </div>

      <nav className="mt-8">

        <Link
to="/dashboard"
className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
>

<LayoutDashboard size={22}/>

Dashboard

</Link>

        <Link
to="/projects"
className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
>

<FolderKanban size={22}/>

Projects

</Link>

       <Link
to="/tasks"
className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
>

<CheckSquare size={22}/>

Tasks

</Link>

        <Link
to="/team"
className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
>

<Users size={22}/>

Team

</Link>

        <Link
to="/calendar"
className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
>

<Calendar size={22}/>

Calendar

</Link>

        <Link
to="/settings"
className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
>

<Settings size={22}/>

Settings

</Link>

      </nav>
    </aside>
  );
}