// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await axios.post("https://wrhia1pska.execute-api.us-east-1.amazonaws.com/test/SIGNUP", form);
//     navigate("/upload");
//   };

//   return (
//     <div className="flex justify-center items-center h-screen">
//       <div className="bg-white p-8 rounded shadow w-96">
//         <h2 className="text-2xl font-bold mb-4 text-center">Recruiter Sign Up</h2>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             className="border p-2 w-full rounded"
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="border p-2 w-full rounded"
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="border p-2 w-full rounded"
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//           />
//           <button
//             type="submit"
//             className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
//           >
//             Sign Up
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("https://wrhia1pska.execute-api.us-east-1.amazonaws.com/test/SIGNUP", form);
    navigate("/upload");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 p-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md transform transition duration-500 hover:scale-105">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800 tracking-tight">
          Recruiter Sign Up
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="border-2 border-gray-300 p-3 w-full rounded-xl focus:outline-none focus:border-purple-500 transition"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="border-2 border-gray-300 p-3 w-full rounded-xl focus:outline-none focus:border-purple-500 transition"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="border-2 border-gray-300 p-3 w-full rounded-xl focus:outline-none focus:border-purple-500 transition"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg hover:from-purple-600 hover:to-pink-600 shadow-lg transition-all duration-300"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
