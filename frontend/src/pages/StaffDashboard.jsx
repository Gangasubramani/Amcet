// StaffDashboard.jsx
import React, { useState, useEffect, useRef } from "react";
import { Upload, Trash2, FileText } from "lucide-react";
import axios from "axios";
import { motion } from "framer-motion";

const departments = ["CSE", "AIDS", "IT", "EEE", "ECE", "MECH", "CIVIL"];
const semesters = ["1", "2", "3", "4", "5", "6", "7", "8"];
const classSections = ["A", "B", "C", "D"];

const StaffDashboard = () => {
  const [files, setFiles] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newStaffName, setNewStaffName] = useState("");
  const [file, setFile] = useState(null);
  const [selectedType, setSelectedType] = useState("notes");
  const [department, setDepartment] = useState("CSE");
  const [semester, setSemester] = useState("1");
  const [classSection, setClassSection] = useState("A");
  const [searchTerm, setSearchTerm] = useState("");
  
  
  

  const fileInputRef = useRef(null);

  const fileTypes = [
    { name: "Notes", value: "notes" },
    { name: "Manual", value: "manual" },
    { name: "Timetable", value: "timetable" },
    { name: "Question Bank", value: "questionbank" },
    { name: "Syllabus", value: "syllabus" },
    { name: "Exam Schedule", value: "examschedule" },
  ];

  // ================= FETCH FILES =================
  const fetchFiles = async (type = selectedType) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/${type}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { department, semester, classSection },
        }
      );

      setFiles(res.data || []);
    } catch (err) {
      console.error(err);
      setFiles([]);
    }
  };

  useEffect(() => {
    fetchFiles(selectedType);
  }, [selectedType, department, semester, classSection]);

  // ================= UPLOAD =================
  const handleAdd = async () => {
    if (!newTitle || !file || !newStaffName) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", newTitle);
    formData.append("file", file);
    formData.append("department", department);
    formData.append("semester", semester);
    formData.append("classSection", classSection);
    formData.append("staffName", newStaffName);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5000/api/${selectedType}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // 🔔 ADD NOTIFICATION
      const existing =
        JSON.parse(localStorage.getItem("notifications")) || [];

      existing.unshift(
        `${newTitle} uploaded for ${department} - Sem ${semester} (${classSection})`
      );

      localStorage.setItem("notifications", JSON.stringify(existing));
      window.dispatchEvent(new Event("notificationUpdated"));

      setNewTitle("");
      setNewStaffName("");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";

      fetchFiles(selectedType);

      alert("File uploaded successfully!");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/${selectedType}/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      fetchFiles(selectedType);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };
  // ✅ FILTERED FILES BASED ON SEARCH
  const filteredFiles = files.filter((f) =>
    f.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-900 dark:to-gray-800 transition-all">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-transparent bg-clip-text">
          Staff File Management
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Upload & Manage Academic Resources
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 pb-10">

        {/* File Type Buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {fileTypes.map((type) => (
            <motion.button
              key={type.value}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedType(type.value)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedType === type.value
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 shadow"
              }`}
            >
              {type.name}
            </motion.button>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 mb-8">
          <h2 className="font-semibold text-lg mb-4 text-gray-700 dark:text-gray-200">
            Filter by Department / Semester / Section
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {/* Department */}
            <div>
              <p className="mb-2 font-medium">Department</p>
              <div className="flex flex-wrap gap-2">
                {departments.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDepartment(d)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      department === d
                        ? "bg-indigo-600 text-white"
                        : "bg-gray-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Semester */}
            <div>
              <p className="mb-2 font-medium">Semester</p>
              <div className="flex flex-wrap gap-2">
                {semesters.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSemester(s)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      semester === s
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    Sem {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Section */}
            <div>
              <p className="mb-2 font-medium">Section</p>
              <div className="flex flex-wrap gap-2">
                {classSections.map((c) => (
                  <button
                    key={c}
                    onClick={() => setClassSection(c)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      classSection === c
                        ? "bg-pink-500 text-white"
                        : "bg-gray-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-6 mb-10">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FileText size={20} /> Upload New File
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Enter Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="border border-gray-300 dark:border-gray-600 
               bg-white dark:bg-slate-700 
              p-3 rounded-lg focus:outline-none"
            />
            <input
              type="text"
              placeholder="Enter Staff Name"
              value={newStaffName}
              onChange={(e) => setNewStaffName(e.target.value)}
              className="border border-gray-300 dark:border-gray-600 
              bg-white dark:bg-slate-700 
              p-3 rounded-lg focus:outline-none"
            />
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => setFile(e.target.files[0])}
              className="border border-gray-300 dark:border-gray-600 
              bg-white dark:bg-slate-700 
              p-2 rounded-lg"
            />
            <button
              onClick={handleAdd}
              className="bg-indigo-600 text-white rounded-lg px-4 py-2 hover:opacity-90 transition"
            >
              Upload
            </button>
          </div>
        </div>
        {/* 🔍 SEARCH + FILE LIST */}
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Search & Manage Files
          </h2>

          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600
            bg-white dark:bg-slate-700
            text-slate-800 dark:text-white
            p-3 rounded-lg mb-6 focus:outline-none"
          />

          {filteredFiles.length === 0 ? (
            <p className="text-gray-500">No files found.</p>
          ) : (
            <div className="space-y-4">
              {filteredFiles.map((f) => (
                <div
                  key={f._id}
                  className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-4 rounded-xl"
                >
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-white">
                      {f.title}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {f.staffName} | {f.department} - Sem {f.semester} ({f.classSection})
                    </p>
                  </div>

                  <button
                    onClick={() => handleDelete(f._id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default StaffDashboard;