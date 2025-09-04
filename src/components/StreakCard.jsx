import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function StreakCard({ streak = 0, lastDate = "" }) {
  const [count, setCount] = useState(0);
  const MAX_STREAK = 365;

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= streak) clearInterval(interval);
    }, 20);
    return () => clearInterval(interval);
  }, [streak]);

  // Dynamic message
  const getMessage = () => {
    if (count === 0) return "Let’s get started!";
    if (count < 30) return "Keep going!";
    if (count < 100) return "Great progress!";
    if (count < 200) return "🔥 Amazing dedication!";
    if (count < 365) return "💯 Almost there!";
    return "🏆 You completed a 365-day streak!";
  };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const progress = count / MAX_STREAK;

  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 1 }}
      className="relative bg-white shadow-lg rounded-2xl p-6 text-center w-64 overflow-hidden"
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-orange-300 opacity-30 blur-2xl"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      <h2 className="text-lg font-semibold text-gray-700 relative z-10">
        🔥 Current Streak
      </h2>

      {/* Circular Progress */}
      <div className="relative flex justify-center items-center my-4">
        <svg className="w-28 h-28 transform -rotate-90">
          <circle
            cx="56"
            cy="56"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="transparent"
          />
          <motion.circle
            cx="56"
            cy="56"
            r={radius}
            stroke="#f97316"
            strokeWidth="8"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference * (1 - progress) }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </svg>
        <motion.p
          key={count}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute text-2xl font-bold text-orange-600"
        >
          {count}
        </motion.p>
      </div>

      <p className="text-sm font-medium text-gray-600">{getMessage()}</p>
      <p className="text-xs text-gray-500 mt-2">{count} / {MAX_STREAK} days</p>

      {/* Last updated date */}
      {lastDate && (
        <p className="text-xs text-gray-400 mt-1">
          Last updated: {lastDate}
        </p>
      )}
    </motion.div>
  );
}
