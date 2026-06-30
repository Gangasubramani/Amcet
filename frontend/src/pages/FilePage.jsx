// FilePage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Download } from "lucide-react";
import { FaFileAlt, FaUser } from "react-icons/fa";

const FilePage = ({ apiEndpoint, title, department, semester, classSection }) => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        setLoading(true);
        setError("");
        const token = localStorage.getItem("token");

        const res = await axios.get(`http://localhost:5000/api/${apiEndpoint}`, {
          headers: { Authorization: `Bearer ${token}` },
          params: { department, semester, classSection },
        });

        setFiles(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load files. Please try again.");
        setFiles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, [apiEndpoint, department, semester, classSection]);

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 
        bg-slate-100 dark:bg-slate-900 
        text-slate-800 dark:text-slate-200 transition">
        <p className="text-lg">Loading {title}...</p>
      </div>
    );
  }

  /* ================= ERROR ================= */

  if (error) {
    return (
      <div className="flex justify-center items-center h-64 
        bg-slate-100 dark:bg-slate-900 transition">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  /* ================= EMPTY ================= */

  if (files.length === 0) {
    return (
      <div className="flex justify-center items-center h-64 
        bg-slate-100 dark:bg-slate-900 
        text-gray-500 dark:text-gray-400 transition">
        <p className="text-lg">No {title.toLowerCase()} available</p>
      </div>
    );
  }

  /* ================= MAIN ================= */

  return (
    <div className="min-h-screen 
      bg-slate-100 dark:bg-slate-900 
      text-slate-900 dark:text-slate-100 
      transition duration-300">

      <div className="max-w-7xl mx-auto p-6">

        <h2 className="text-3xl font-bold mb-6">{title}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {files.map((file) => (
            <div
              key={file._id}
              className="rounded-2xl p-6 shadow-lg transition 
                transform hover:-translate-y-2 hover:shadow-2xl
                bg-white dark:bg-slate-800
                border border-slate-200 dark:border-slate-700
                flex flex-col justify-between"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 dark:bg-slate-700 p-3 rounded-xl flex-shrink-0">
                  <FaFileAlt size={20} className="text-blue-600 dark:text-blue-400" />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold">
                    {file.title}
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {file.department} | Semester: {file.semester} | Class: {file.classSection}
                  </p>

                  {file.staffName && (
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 flex items-center gap-1">
                      <FaUser size={12} /> Uploaded by: {file.staffName}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-6 flex-1">
                {file.description || "No description"}
              </p>

              <a
                href={`http://localhost:5000/${file.filePath}`}
                download
                className="w-full inline-flex items-center justify-center gap-2 
                  bg-gradient-to-r from-blue-600 to-indigo-600 
                  text-white px-4 py-3 rounded-xl 
                  hover:opacity-90 transition"
              >
                <Download size={16} /> Download
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilePage;