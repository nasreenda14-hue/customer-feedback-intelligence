import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import RecentReviews from "../components/RecentReviews";
import { useState, useEffect } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
  totalReviews: 0,
  positive: 0,
  negative: 0,
  neutral: 0,
});
useEffect(() => {
  fetch("http://localhost:5000/reviews/stats")
    .then((response) => response.json())
    .then((result) => {
      setStats(result.data);
    })
    .catch((error) => {
      console.error("Error fetching stats:", error);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0 p-6">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <StatCard title="Total Reviews" value={stats.totalReviews} color="bg-blue-100" />
            <StatCard title="Positive Reviews" value={stats.positive} percentage={stats.positivePercentage} color="bg-green-100" />
            <StatCard title="Negative Reviews" value={stats.negative} percentage={stats.negativePercentage} color="bg-rose-100" />
            <StatCard title="Neutral Reviews" value={stats.neutral} percentage={stats.neutralPercentage} color="bg-amber-100"  />
          </div>
           <RecentReviews />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
