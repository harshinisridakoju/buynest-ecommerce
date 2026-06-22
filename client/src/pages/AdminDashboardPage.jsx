import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../api/axios.js";

const StatCard = ({ label, value, prefix = "" }) => (
  <div className="p-5 bg-white rounded-2xl shadow-sm">
    <p className="text-sm font-medium text-gray-500">{label}</p>
    <p className="mt-2 text-2xl font-bold text-gray-900">
      {prefix}
      {value}
    </p>
  </div>
);

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/admin/stats");
        setStats(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard stats."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl px-4 py-10 mx-auto">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <div className="grid grid-cols-2 gap-4 mb-8 md:grid-cols-5 animate-pulse">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-24 bg-white rounded-2xl shadow-sm" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 animate-pulse">
          <div className="h-72 bg-white rounded-2xl shadow-sm" />
          <div className="h-72 bg-white rounded-2xl shadow-sm" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl px-4 py-10 mx-auto">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <div className="px-4 py-3 text-sm text-red-700 bg-red-100 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  // Format dates for chart x-axis (YYYY-MM-DD -> "Jun 21")
  const formattedRevenue = stats.revenueByDay.map((d) => ({
    ...d,
    label: new Date(d.date).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    }),
  }));

  return (
    <div className="max-w-6xl px-4 py-10 mx-auto">
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Admin Dashboard
      </h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 mb-8 md:grid-cols-5">
        <StatCard label="Total Users" value={stats.totalUsers} />
        <StatCard label="Total Orders" value={stats.totalOrders} />
        <StatCard label="Total Products" value={stats.totalProducts} />
        <StatCard
          label="Revenue"
          value={stats.totalRevenue.toFixed(2)}
          prefix="$"
        />
        <StatCard label="Products Sold" value={stats.productsSold} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Revenue — Last 7 Days
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={formattedRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="label" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip
                formatter={(value) => [`$${value.toFixed(2)}`, "Revenue"]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Orders by Status
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stats.ordersByStatus}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="status" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
