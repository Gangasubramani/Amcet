import React, { useState } from "react";
import { ChevronRight, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const About = ({ darkMode, setDarkMode }) => {
  const [activeTab, setActiveTab] = useState("Vision and Mission");

  const menuItems = [
    "Vision and Mission",
    "Trust",
    "Administration",
    "Committees",
  ];

  const baseCardStyle =
    "bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md mb-6 text-slate-800 dark:text-slate-200 transition-colors";

  const renderContent = () => {
    switch (activeTab) {
      case "Vision and Mission":
        return (
          <motion.div
            key="vision"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <div className={baseCardStyle}>
              <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-400 mb-3">
                Vision
              </h2>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                Our vision is to become the most preferred engineering college
                in Tamil Nadu by creating a student-centric ecosystem that
                fosters excellence.
              </p>
            </div>

            <div className={baseCardStyle}>
              <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-400 mb-3">
                Mission
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">
                    Academic Excellence:
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Achieve top rankings in Anna University and produce gold medalists.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">
                    Industry Readiness:
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Upskill students continuously to ensure employability.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">
                    Quality Placements:
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Connect students with opportunities and employers.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case "Trust":
        return (
          <motion.div
            key="trust"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className={baseCardStyle}
          >
            <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-400 mb-3">
              Trust
            </h2>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">
              R.T. Educational Trust, Vellore, established in 2012, provides a
              technologically up-to-date and ethically grounded learning environment.
            </p>
          </motion.div>
        );

      case "Administration":
        return (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className={baseCardStyle}
          >
            <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-400 mb-3">
              Administration
            </h2>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">
              The Governing Body and Academic Council oversee management and curriculum ensuring excellence.
            </p>
          </motion.div>
        );

      case "Committees":
        return (
          <motion.div
            key="committees"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className={baseCardStyle}
          >
            <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-400 mb-3">
              Committees
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
              <li>Anti-Ragging Committee</li>
              <li>Students Grievances & Redressal Committee</li>
              <li>Internal Complaint Committee</li>
              <li>Committee for SC/ST</li>
            </ul>
          </motion.div>
        );

      default:
        return (
          <div className="p-10 text-slate-400 italic">
            Content under construction.
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 p-4 md:p-12">
        
        {/* Sidebar */}
        <aside className="w-full md:w-80">
          <div className="bg-indigo-800 dark:bg-indigo-700 text-white p-4 font-bold text-xl rounded-t-lg shadow-md">
            About AMCET
          </div>

          <nav className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-b-lg overflow-hidden transition-colors">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-all
                  ${
                    activeTab === item
                      ? "bg-yellow-400 text-slate-900 font-semibold"
                      : "text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
              >
                <ChevronRight size={16} />
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </main>
      </div>

      {/* Back To Top */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 bg-indigo-900 dark:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition-colors"
      >
        <ArrowUp size={20} />
      </motion.button>
    </div>
  );
};

export default About;