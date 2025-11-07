import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://wrhia1pska.execute-api.us-east-1.amazonaws.com/test/FETCH"
        );
        if (Array.isArray(res.data)) {
          setData(res.data);
        } else {
          setData([]);
          console.warn("Unexpected data format:", res.data);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to fetch data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const downloadReport = (report) => {
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.candidate}_report.json`;
    a.click();
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500">
        <p className="text-xl text-white font-semibold">Loading data...</p>
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500">
        <p className="text-xl text-red-200 font-semibold">{error}</p>
      </div>
    );
  if (!data.length)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500">
        <p className="text-xl text-white font-semibold">No candidates found yet.</p>
      </div>
    );

  return (
    <div className="min-h-screen p-8 bg-gradient-to-r from-purple-500 to-pink-500">
      <h2 className="text-4xl font-extrabold text-white mb-8 text-center">
        Candidate Job Matches
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl shadow-2xl p-6 transform transition duration-500 hover:scale-105"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              {item.candidate}
            </h3>
            <p className="mb-3 text-gray-700">
              Top Match: <b>{item.best_match}</b>
            </p>
            <ul className="list-disc ml-6 text-gray-600 mb-4">
              {item.matched_jobs?.map((j, idx) => (
                <li key={idx}>
                  {j.designation} ({j.score}%)
                </li>
              ))}
            </ul>
            <button
              onClick={() => downloadReport(item)}
              className="w-full py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
            >
              Download Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
