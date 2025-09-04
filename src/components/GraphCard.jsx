import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const weeklyData = [
  { day: "Mon", value: 3 },
  { day: "Tue", value: 5 },
  { day: "Wed", value: 2 },
  { day: "Thu", value: 6 },
  { day: "Fri", value: 4 },
  { day: "Sat", value: 7 },
  { day: "Sun", value: 5 },
];

const monthlyData = [
  { day: "Week 1", value: 15 },
  { day: "Week 2", value: 20 },
  { day: "Week 3", value: 12 },
  { day: "Week 4", value: 18 },
];

export default function GraphCard() {
  const [view, setView] = useState("weekly");

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-700">📈 Progress</h2>
        <div className="flex gap-2">
          <button
            className={`px-3 py-1 rounded-lg ${
              view === "weekly" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setView("weekly")}
          >
            Weekly
          </button>
          <button
            className={`px-3 py-1 rounded-lg ${
              view === "monthly" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setView("monthly")}
          >
            Monthly
          </button>
        </div>
      </div>

      <LineChart width={400} height={250} data={view === "weekly" ? weeklyData : monthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={3} animationDuration={800} />
      </LineChart>
    </div>
  );
}
