// Dashboard.jsx
import StreakCard from "../components/Streakcard";
import GraphCard from "../components/Graphcard";
import ChatAI from "../components/ChatAI";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <StreakCard />
      <GraphCard />
      <ChatAI />
    </div>
  );
}
