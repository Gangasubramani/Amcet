import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import {
  FaBook,
  FaFileAlt,
  FaCalendarAlt,
  FaQuestionCircle,
  FaClipboardList,
  FaClock,
  FaBell,
  FaSearch,
} from "react-icons/fa";
import { Download, Eye } from "lucide-react";
import axios from "axios";
import { motion } from "framer-motion";

const departments = ["CSE", "AIDS", "IT", "EEE", "ECE", "MECH", "CIVIL"];
const semesters = ["1","2","3","4","5","6","7","8"];
const classSections = ["A","B","C","D"];

const StudentDashboard = () => {
  const [files, setFiles] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifBox, setShowNotifBox] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedType, setSelectedType] = useState("notes");
  const [department, setDepartment] = useState(departments[0]);
  const [semester, setSemester] = useState(semesters[0]);
  const [classSection, setClassSection] = useState(classSections[0]);

  const menuItems = [
    { name: "Notes", icon: <FaBook />, value: "notes", color: "from-blue-500 to-indigo-600" },
    { name: "Manual", icon: <FaFileAlt />, value: "manual", color: "from-purple-500 to-pink-500" },
    { name: "Timetable", icon: <FaCalendarAlt />, value: "timetable", color: "from-green-500 to-emerald-600" },
    { name: "Question Bank", icon: <FaQuestionCircle />, value: "questionbank", color: "from-orange-500 to-red-500" },
    { name: "Syllabus", icon: <FaClipboardList />, value: "syllabus", color: "from-cyan-500 to-blue-500" },
    { name: "Exam Schedule", icon: <FaClock />, value: "examschedule", color: "from-rose-500 to-pink-600" },
  ];

  const fetchFiles = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/${selectedType}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { department, semester, classSection },
      });

      const sorted = (res.data || []).sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setFiles(sorted);
    } catch (err) {
      console.error(err);
      setFiles([]);
    }
  };

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFiles();
    fetchNotifications();
  }, [selectedType, department, semester, classSection]);

  const filteredFiles = files.filter((f) =>
    f.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="backdrop-blur-lg bg-white/40 px-6 py-4 flex justify-between items-center sticky top-0 z-20 shadow">
        <h2 className="text-2xl font-bold text-slate-800">Student Dashboard</h2>

        <div className="relative">
          <FaBell
            size={20}
            className="cursor-pointer text-slate-700"
            onClick={() => setShowNotifBox(!showNotifBox)}
          />
          {notifications.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
              {notifications.length}
            </span>
          )}

          {showNotifBox && (
            <div className="absolute right-0 mt-4 w-72 bg-white shadow-xl rounded-xl p-4 z-50">
              <h4 className="font-semibold mb-2">Notifications</h4>
              {notifications.length === 0 ? (
                <p className="text-gray-500 text-sm">No new updates</p>
              ) : (
                notifications.map((notif, index) => (
                  <div key={index} className="text-sm mb-2 p-2 hover:bg-gray-100 rounded">
                    {notif.message}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 flex-1">

        {/* Menu Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
          {menuItems.map((item) => (
            <motion.div
              key={item.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedType(item.value)}
              className={`cursor-pointer p-6 rounded-2xl text-white shadow-lg bg-gradient-to-r ${item.color}`}
            >
              <div className="flex flex-col items-center gap-3">
                {item.icon}
                <h3 className="font-semibold">{item.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filters with Animation */}
        <div className="flex flex-wrap gap-3 mb-6">

          {departments.map((dept) => (
            <motion.button
              key={dept}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDepartment(dept)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
              ${
                department === dept
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-blue-100"
              }`}
            >
              {dept}
            </motion.button>
          ))}

          {semesters.map((sem) => (
            <motion.button
              key={sem}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSemester(sem)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
              ${
                semester === sem
                  ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-purple-100"
              }`}
            >
              Sem {sem}
            </motion.button>
          ))}

          {classSections.map((sec) => (
            <motion.button
              key={sec}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setClassSection(sec)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
              ${
                classSection === sec
                  ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-green-100"
              }`}
            >
              Sec {sec}
            </motion.button>
          ))}

        </div>

        {/* Search */}
        <div className="mb-6 relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Files Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFiles.length === 0 ? (
            <div className="text-gray-500">No files available</div>
          ) : (
            filteredFiles.map((f) => (
              <motion.div
                key={f._id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition"
              >
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>

                <p className="text-sm text-gray-500 mb-1">
                  {f.department} | Sem {f.semester} | Sec {f.classSection}
                </p>

                <p className="text-sm text-gray-500 mb-1">
                  Uploaded by: {f.staffName}
                </p>

                <p className="text-xs text-gray-400 mb-4">
                  {new Date(f.createdAt).toLocaleDateString()}
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={() => setPreviewFile(f.filePath)}
                    className="flex-1 bg-gray-200 rounded-lg py-2 flex justify-center items-center gap-2"
                  >
                    <Eye size={16} /> Preview
                  </button>

                  <a
                    href={`http://localhost:5000/${f.filePath}`}
                    download
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg py-2 flex justify-center items-center gap-2"
                  >
                    <Download size={16} /> Download
                  </a>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white w-4/5 h-4/5 rounded-xl p-4">
            <iframe
              src={`http://localhost:5000/${previewFile}`}
              className="w-full h-full"
              title="Preview"
            />
            <button
              onClick={() => setPreviewFile(null)}
              className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;