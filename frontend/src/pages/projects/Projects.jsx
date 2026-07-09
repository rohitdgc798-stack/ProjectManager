import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Projects() {

    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await api.get(
                "projects/projects/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProjects(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const deleteProject = async (id) => {

    try {

        const token = localStorage.getItem("access");

        await api.delete(
            `projects/projects/${id}/`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        loadProjects();

    } catch (error) {

        console.log(error);

    }

};

    return (

        <div className="p-10">

            <h1 className="text-4xl font-bold mb-8">
                📁 Projects
            </h1>
            <input
    type="text"
    placeholder="Search project..."
    className="border rounded-xl p-3 w-80 mb-8"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
<div className="space-y-4">

{
projects
.filter(project =>
project.name.toLowerCase().includes(search.toLowerCase())
)
.map(project => (

<div
key={project.id}
className="bg-white shadow rounded-xl p-5"
>

<h2 className="text-2xl font-bold">
{project.name}
</h2>

<p className="text-gray-500 mt-2">
{project.description}
</p>

<div className="flex gap-3 mt-4">

<button
className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
>
Edit
</button>

<button
onClick={() => deleteProject(project.id)}
className="bg-red-600 text-white px-4 py-2 rounded-lg"
>
Delete
</button>

</div>

</div>

))
}

</div>

        </div>

    );

}