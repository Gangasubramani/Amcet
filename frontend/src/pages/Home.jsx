import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
const Home = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();

  const footerBubbles = Array.from({ length: 40 }).map(() => ({
    size: Math.floor(Math.random() * 50) + 20,
    color: [
      "rgba(255,99,132,0.15)",
      "rgba(54,162,235,0.15)",
      "rgba(255,206,86,0.15)",
      "rgba(75,192,192,0.15)",
      "rgba(153,102,255,0.15)",
      "rgba(255,159,64,0.15)",
    ][Math.floor(Math.random() * 6)],
    x: Math.random() * 100 + "%",
    y: Math.random() * 100 + "%",
    duration: Math.random() * 40 + 20,
    delay: Math.random() * 10,
  }));

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden relative bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* HERO */}
      <div className="relative flex items-center justify-center h-screen overflow-hidden">
        <img
          src="https://media.licdn.com/dms/image/v2/C561BAQHoQ2-Q_B5CJA/company-background_10000/company-background_10000/0/1585155464698/annai_mira_college_of_engineering_and_technology_cover?e=2147483647&v=beta&t=2e7tUIXU__t6BraMj_zgj8MpbwPBkSRz2uzbr6hCMs0"
          alt="College Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10"></div>

        <div className="relative z-20 text-center max-w-4xl px-6">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Annai Mira College of Engineering & Technology
          </motion.h1>

          <motion.p
            className="text-lg md:text-2xl text-gray-200 mb-12 drop-shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Smart Digital Campus Platform for Students & Faculty
          </motion.p>

          <div className="flex justify-center gap-6 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.08, y: -3 }}
              onClick={() => navigate("/login/student")}
              className="px-10 py-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold shadow-lg transition duration-300"
            >
              Student Login
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08, y: -3 }}
              onClick={() => navigate("/login/staff")}
              className="px-10 py-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold shadow-lg transition duration-300"
            >
              Staff Login
            </motion.button>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="bg-gray-100 dark:bg-slate-800 py-16 transition-colors">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center px-6">
          {[
            { icon: "👨‍🎓", number: "3000+", label: "Students" },
            { icon: "👩‍🏫", number: "200+", label: "Faculty" },
            { icon: "📚", number: "150+", label: "Courses" },
            { icon: "🏛️", number: "20+", label: "Departments" },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-slate-700 p-8 rounded-2xl shadow-xl transition-colors"
            >
              <div className="text-indigo-600 mb-4 text-4xl">
                {item.icon}
              </div>
              <h2 className="text-3xl font-bold">{item.number}</h2>
              <p className="text-gray-600 dark:text-gray-300">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <div className="py-20 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6">
            About Our Institution
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Annai Mira College of Engineering & Technology is committed to
            academic excellence, innovation, and holistic student development.
          </p>
        </div>
      </div>

      {/* FEATURES */}
      <div className="bg-gray-100 dark:bg-slate-800 py-20 transition-colors">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Resource Management",
              desc: "Upload and access notes, manuals, syllabus, and exam schedules easily.",
            },
            {
              title: "Smart Notifications",
              desc: "Instant updates about exams and announcements.",
            },
            {
              title: "Secure Access",
              desc: "Role-based authentication system.",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-slate-700 p-8 rounded-2xl shadow-xl transition-colors"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-gray-300 py-16 relative overflow-hidden">
        {footerBubbles.map((b, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: b.size,
              height: b.size,
              backgroundColor: b.color,
              top: b.y,
              left: b.x,
            }}
            animate={{ y: ["0%", "-50%", "0%"] }}
            transition={{
              duration: b.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: b.delay,
            }}
          />
        ))}

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 relative z-10">
          <p>© 2026 Annai Mira College of Engineering & Technology</p>
          <p className="text-sm mt-2 md:mt-0">
            Developed by AMCET Digital Team
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;