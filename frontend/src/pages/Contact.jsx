import React, { useState } from "react";

import { MapPin, Phone, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white transition-colors duration-300">


      <div className="relative z-0 max-w-7xl mx-auto flex flex-col md:flex-row gap-10 p-6 md:p-12">
        
        {/* Left Panel */}
        <motion.div
          className="w-full md:w-1/2 space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-10 bg-red-500"></div>
              <span className="text-gray-600 dark:text-gray-300 font-medium">
                Get in Touch
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              If you need any info <br />
              Please contact{" "}
              <span className="text-red-500 underline decoration-red-500">
                us!
              </span>
            </h1>
          </div>

          {/* Contact Info */}
          <motion.div
            className="space-y-6 pt-4"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
            }}
          >
            {[
              {
                icon: <MapPin size={24} />,
                title: "Head Office Address",
                desc: `NH-46, Chennai - Bengaluru National Highways,
                Arappakkam, Ranipet Dt.- 632517, Tamilnadu, India`,
              },
              {
                icon: <Phone size={24} />,
                title: "Phone Number",
                desc: "4172 - 292925 / 26 / 27",
              },
              {
                icon: <Smartphone size={24} />,
                title: "Mobile Number",
                desc: "94433 04963",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4"
                whileHover={{ scale: 1.02 }}
              >
                <div className="bg-red-500 p-4 rounded-full text-white shadow-lg">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mt-1 whitespace-pre-line">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Panel */}
        <motion.div
          className="w-full md:w-1/2 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg transition-colors duration-300"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-2">Enquiry Now</h2>
          <div className="h-1 w-12 bg-red-500 mb-8"></div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["Name", "Email"].map((label, i) => (
                <div key={i} className="flex flex-col">
                  <label className="text-sm font-medium mb-1">
                    {label} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type={label === "Email" ? "email" : "text"}
                    placeholder={label}
                    required
                    className="p-3 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">
                Your Message
              </label>
              <textarea
                rows="6"
                placeholder="Your Message"
                className="p-3 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-green-500 text-white font-bold py-3 px-8 rounded hover:bg-green-600 transition"
            >
              Send Message
            </motion.button>

            <AnimatePresence>
              {formSubmitted && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-green-500 font-semibold"
                >
                  Your message has been sent successfully!
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;