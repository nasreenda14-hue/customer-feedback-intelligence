
import { useState, useEffect } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function Analytics() {
  const [stats, setStats] = useState({
    totalReviews: 0,
    positive: 0,
    negative: 0,
    neutral: 0,
    positivePercentage: 0,
    negativePercentage: 0,
    neutralPercentage: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/reviews/stats")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch analytics");
        }
        return response.json();
      })
      .then((result) => {
        setStats(result.data);
      })
      .catch((error) => {
        console.error("Analytics error:", error);
        setError("Unable to load analytics data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const chartData = [
    {
      name: "Positive",
      value: stats.positive,
      color: "#22c55e",
    },
    {
      name: "Negative",
      value: stats.negative,
      color: "#f43f5e",
    },
    {
      name: "Neutral",
      value: stats.neutral,
      color: "#f59e0b",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Analytics Overview
          </h2>

          <p className="mt-2 text-gray-600">
            Understand your customer feedback and sentiment.
          </p>

          {loading && (
            <p className="mt-6 text-gray-600">
              Loading analytics...
            </p>
          )}

          {error && (
            <p className="mt-6 text-rose-600">
              {error}
            </p>
          )}

          {!loading && !error && (
            <>
              {/* Summary Cards */}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                <div className="rounded-xl bg-blue-100 p-5 shadow-sm">
                  <h3 className="text-sm font-medium text-gray-600">
                    Total Reviews
                  </h3>
                  <p className="mt-2 text-3xl font-bold text-gray-800">
                    {stats.totalReviews}
                  </p>
                </div>

                <div className="rounded-xl bg-green-100 p-5 shadow-sm">
                  <h3 className="text-sm font-medium text-gray-600">
                    Positive
                  </h3>
                  <p className="mt-2 text-3xl font-bold text-green-700">
                    {stats.positivePercentage}%
                  </p>
                </div>

                <div className="rounded-xl bg-rose-100 p-5 shadow-sm">
                  <h3 className="text-sm font-medium text-gray-600">
                    Negative
                  </h3>
                  <p className="mt-2 text-3xl font-bold text-rose-700">
                    {stats.negativePercentage}%
                  </p>
                </div>

                <div className="rounded-xl bg-amber-100 p-5 shadow-sm">
                  <h3 className="text-sm font-medium text-gray-600">
                    Neutral
                  </h3>
                  <p className="mt-2 text-3xl font-bold text-amber-700">
                    {stats.neutralPercentage}%
                  </p>
                </div>

              </div>

              {/* Charts */}

              <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Pie Chart */}

                <div className="rounded-xl bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-800">
                    Sentiment Distribution
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Distribution of customer sentiments
                  </p>

                  <div className="mt-4 h-80">
                    {stats.totalReviews === 0 ? (
                      <p className="flex h-full items-center justify-center text-gray-500">
                        No review data available.
                      </p>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                          >
                            {chartData.map((item) => (
                              <Cell
                                key={item.name}
                                fill={item.color}
                              />
                            ))}
                          </Pie>

                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Bar Chart */}

                <div className="rounded-xl bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-800">
                    Sentiment Comparison
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Number of reviews in each category
                  </p>

                  <div className="mt-4 h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        margin={{
                          top: 20,
                          right: 20,
                          left: 0,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="name" />

                        <YAxis allowDecimals={false} />

                        <Tooltip />

                        <Bar
                          dataKey="value"
                          name="Reviews"
                          radius={[8, 8, 0, 0]}
                        >
                          {chartData.map((item) => (
                            <Cell
                              key={item.name}
                              fill={item.color}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>
            </>
          )}

        </main>
      </div>
    </div>
  );
}

export default Analytics;
