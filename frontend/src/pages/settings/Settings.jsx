import { useNavigate } from "react-router-dom";
export default function Settings() {

    const navigate = useNavigate();


const logout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    navigate("/login");

};
  return (
    <div className="p-6">

      <h1 className="text-4xl font-bold mb-8">
        ⚙ Settings
      </h1>


      <button
        onClick={logout}
        className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
      >
        Logout
      </button>


    </div>
);
}
