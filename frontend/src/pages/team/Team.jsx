import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Team() {

    const [team, setTeam] = useState([]);

    useEffect(() => {

        loadTeam();

    }, []);

    const loadTeam = async () => {

        try {

            const token = localStorage.getItem("access");

            const res = await api.get(
                "accounts/users/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTeam(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="p-10">

            <h1 className="text-4xl font-bold mb-8">

                Team Members

            </h1>

            <div className="grid gap-5">

                {

                    team.map(user => (

                        <div
                            key={user.id}
                            className="bg-white rounded-xl shadow p-6 flex justify-between"
                        >

                            <div>

                                <h2 className="font-bold">

                                    {user.username}

                                </h2>

                                <p>

                                    {user.email}

                                </p>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}