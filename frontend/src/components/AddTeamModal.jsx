import { useState } from "react";
import api from "../services/api";

export default function AddTeamModal({ close, refresh }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const addMember = async () => {
  try {

    const res = await api.post(
      "accounts/register/",
      {
        username,
        email,
        password,
      }
    );

    console.log(res.data);

    alert("Registration Successful!");

    // TEMPORARILY DISABLE THESE
    // refresh();
    // close();

  } catch (err) {

    console.log(err.response);

    alert(JSON.stringify(err.response?.data));

  }
};

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl w-96">
        <h2 className="text-2xl font-bold mb-5">Add Team Member</h2>

        <input
          className="border w-full p-3 mb-3 rounded"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="border w-full p-3 mb-3 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border w-full p-3 mb-5 rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={addMember}
          className="bg-blue-600 text-white w-full p-3 rounded"
        >
          Add Member
        </button>

        <button
          onClick={close}
          className="w-full mt-3 border p-3 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}