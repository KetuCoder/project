// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function Upload() {
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate()

//   const handleUpload = async () => {
//     if (!file) return alert("Please select a PDF first");
//     setLoading(true);

//     try {
//       const fileBytes = await file.arrayBuffer();
//       const base64File = btoa(
//         new Uint8Array(fileBytes).reduce((data, byte) => data + String.fromCharCode(byte), "")
//       );

//       const res = await axios.post(
//         "https://wrhia1pska.execute-api.us-east-1.amazonaws.com/test/UPLOAD_S3",
//         base64File,
//         {
//           headers: {
//             "Content-Type": "application/pdf",
//           },
//         }
//       );

//       console.log("Upload success:", res.data);
//       alert("Uploaded successfully!");
//       navigate('/dashboard');
//     } catch (err) {
//       console.error("Upload failed:", err);
//       alert("Upload failed!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center h-screen space-y-4 bg-gray-50">
//       <h2 className="text-2xl font-bold">Upload Resume (PDF)</h2>
//       <input
//         type="file"
//         accept="application/pdf"
//         onChange={(e) => setFile(e.target.files[0])}
//         className="border p-2 rounded"
//       />
//       <button
//         onClick={handleUpload}
//         disabled={loading}
//         className={`${
//           loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
//         } text-white px-6 py-2 rounded`}
//       >
//         {loading ? "Uploading..." : "Upload to S3"}
//       </button>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF first");
    setLoading(true);

    try {
      const fileBytes = await file.arrayBuffer();
      const base64File = btoa(
        new Uint8Array(fileBytes).reduce((data, byte) => data + String.fromCharCode(byte), "")
      );

      const res = await axios.post(
        "https://wrhia1pska.execute-api.us-east-1.amazonaws.com/test/UPLOAD_S3",
        base64File,
        {
          headers: {
            "Content-Type": "application/pdf",
          },
        }
      );

      console.log("Upload success:", res.data);
      alert("Uploaded successfully!");
      navigate('/dashboard');
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 p-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md flex flex-col items-center space-y-6 transform transition duration-500 hover:scale-105">
        <h2 className="text-3xl font-extrabold text-gray-800 text-center tracking-tight">
          Upload Resume (PDF)
        </h2>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="border-2 border-gray-300 p-3 w-full rounded-xl focus:outline-none focus:border-purple-500 transition"
        />
        <button
          onClick={handleUpload}
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white font-semibold text-lg shadow-lg transition-all duration-300 ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          }`}
        >
          {loading ? "Uploading..." : "Upload to S3"}
        </button>
        <p className="text-gray-500 text-sm text-center">
          Make sure your resume is in PDF format.
        </p>
      </div>
    </div>
  );
}
