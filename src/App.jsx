import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import StreakCard from "./components/StreakCard";
import GraphCard from "./components/GraphCard";
import ChatButton from "./components/ChatAI";
import AccountSettings from "./components/AccountSettingsPage";

function HomePage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [streak, setStreak] = useState(0);
  const [lastDate, setLastDate] = useState("");

  useEffect(() => {
    const today = new Date().toDateString();
    const savedStreak = parseInt(localStorage.getItem("streak") || "0", 10);
    const savedLastDate = localStorage.getItem("lastDate");

    if (!savedLastDate) {
      localStorage.setItem("streak", "1");
      localStorage.setItem("lastDate", today);
      setStreak(1);
      setLastDate(today);
    } else if (savedLastDate === today) {
      setStreak(savedStreak);
      setLastDate(savedLastDate);
    } else {
      const diffDays = Math.floor(
        (new Date(today) - new Date(savedLastDate)) / (1000 * 60 * 60 * 24)
      );

      if (diffDays === 1) {
        const newStreak = savedStreak + 1;
        localStorage.setItem("streak", newStreak.toString());
        localStorage.setItem("lastDate", today);
        setStreak(newStreak);
        setLastDate(today);
      } else {
        localStorage.setItem("streak", "1");
        localStorage.setItem("lastDate", today);
        setStreak(1);
        setLastDate(today);
      }
    }
  }, []);

  return (
    <div
      className="relative h-screen bg-cover bg-center flex flex-col"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Top Bar with Smaller StreakCard */}
      <div className="relative z-20 flex justify-end p-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="shadow-lg transform scale-75"
        >
          <StreakCard streak={streak} lastDate={lastDate} />
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex items-center ml-12 text-white">
        <div className="max-w-2xl">
          <h3 className="text-sm uppercase font-semibold tracking-wide mb-2">
            Collaborative Teams, Diverse Perspectives
          </h3>
          <h1 className="text-5xl font-bold mb-4">Welcome to My Dashboard</h1>
          <p className="text-lg mb-6 leading-relaxed">
            Track your progress, analyze graphs, manage your account, and chat
            with AI — all in one place.
          </p>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <Link to="/account">
              <button className="px-6 py-3 rounded-full bg-green-500 text-white hover:bg-green-600">
                Account Settings
              </button>
            </Link>
            <Link to="/graph">
              <button className="px-6 py-3 rounded-full bg-gray-200 text-gray-900 hover:bg-gray-300">
                View Graph
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Chat Button + Chat Window */}
      <div className="fixed bottom-8 right-8 z-30 flex flex-col items-end">
        {/* Chat Window */}
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-4 w-96 h-96 bg-white shadow-xl rounded-2xl overflow-hidden"
          >
            <ChatButton />
          </motion.div>
        )}

        {/* Toggle Button */}
        <motion.button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl shadow-xl"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          whileHover={{ scale: 1.2, rotate: 5 }}
        >
          💬
        </motion.button>
      </div>
    </div>
  );
}

function AccountPage() {
  return (
    <div className="flex flex-col justify-center items-center py-16 bg-gray-100 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl p-6 bg-white shadow-lg rounded-2xl"
      >
        <AccountSettings />
        <Link to="/">
          <button className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
            ⬅ Back to Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
}

function GraphPage() {
  return (
    <div className="flex flex-col justify-center items-center py-16 bg-gray-100 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl p-6 bg-white shadow-lg rounded-2xl"
      >
        <GraphCard />
        <Link to="/">
          <button className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
            ⬅ Back to Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/graph" element={<GraphPage />} />
      </Routes>
    </Router>
  );
}
