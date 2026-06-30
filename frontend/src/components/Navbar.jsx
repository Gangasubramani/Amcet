import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Sun,
  Moon,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  /* ---------------- SCROLL EFFECT ---------------- */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ---------------- CLICK OUTSIDE ---------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target))
        setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const navbarHeight = scrolled ? 60 : 80;

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="
          fixed top-0 left-0 w-full z-[9999]
          backdrop-blur-md
          bg-white/90 dark:bg-slate-900/90
          border-b border-gray-200 dark:border-slate-700
          transition-colors duration-300
        "
        style={{ height: navbarHeight }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          
          {/* LOGO */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img
              src="https://www.collegebatch.com/static/clg-logo/annai-mira-college-of-engineering-technology-vellore-7765.webp"
              alt="AMCET"
              className="w-10 h-10 rounded-full border"
            />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              AMCET Tech
            </span>
          </div>

          {/* MENU */}
          <div className="hidden md:flex items-center gap-8 font-medium text-gray-900 dark:text-gray-100">

            {["Home", "About", "Contact"].map((item) => (
              <Link
                key={item}
                to={`/${item === "Home" ? "" : item.toLowerCase()}`}
                className="relative group hover:text-teal-600 dark:hover:text-teal-300 transition-colors"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-teal-500 dark:bg-teal-300 transition-all group-hover:w-full" />
              </Link>
            ))}

            {/* DARK MODE TOGGLE */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="
                p-2 rounded-full
                bg-gray-100 dark:bg-slate-700
                text-gray-900 dark:text-yellow-400
                hover:scale-110 transition
              "
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* IF LOGGED IN */}
            {token && (
              <>
                {/* NOTIFICATION */}
                <div className="relative" ref={notifRef}>
                  <button
                    onClick={() => setNotifOpen(!notifOpen)}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition"
                  >
                    <Bell size={18} />
                  </button>

                  <AnimatePresence>
                    {notifOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4"
                      >
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          No new notifications
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* PROFILE */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full"
                  >
                    <User size={16} />
                    <span className="text-sm">
                      {user?.name || "User"}
                    </span>
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-3 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-2"
                      >
                        <button
                          onClick={() => navigate("/dashboard")}
                          className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded"
                        >
                          <LayoutDashboard size={16} />
                          Dashboard
                        </button>

                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded text-red-500"
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Spacer */}
      <div style={{ height: navbarHeight }} />
    </>
  );
};

export default Navbar;