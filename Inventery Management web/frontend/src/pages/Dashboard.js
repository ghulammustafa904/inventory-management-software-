import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { getDashboardStats, getChartData } from '../services/api';
import ExportButtons from '../components/ExportButtons';
import { FiPackage, FiAlertTriangle, FiDollarSign, FiTrendingUp } from 'react-icons/fi';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [salesData, setSalesData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const statsRes = await getDashboardStats();
      setStats(statsRes.data.data);

      const salesRes = await getChartData('sales', '7');
      const chartData = {
        labels: salesRes.data.data.map(d => d._id),
        datasets: [{
          label: 'Sales',
          data: salesRes.data.data.map(d => d.total),
          backgroundColor: 'rgba(99, 102, 241, 0.5)',
          borderColor: 'rgba(99, 102, 241, 1)',
          borderWidth: 2
        }]
      };
      setSalesData(chartData);
    } catch (error) {
      console.error(error);
    }
  };

  const statCards = [
    { title: 'Total Products', value: stats?.totalProducts || 0, icon: FiPackage, color: 'from-blue-500 to-cyan-500' },
    { title: 'Low Stock', value: stats?.lowStockProducts || 0, icon: FiAlertTriangle, color: 'from-yellow-500 to-orange-500' },
    { title: 'Dead Stock', value: stats?.deadStockProducts || 0, icon: FiAlertTriangle, color: 'from-red-500 to-pink-500' },
    { title: 'Total Profit', value: `$${stats?.totalProfit || 0}`, icon: FiTrendingUp, color: 'from-green-500 to-emerald-500' }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <ExportButtons data={stats || {}} filename="dashboard-summary" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`card bg-gradient-to-br ${card.color} text-white`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">{card.title}</p>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
              </div>
              <card.icon size={40} className="opacity-80" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Sales Trend (Last 7 Days)</h3>
          {salesData && <Bar data={salesData} options={{ responsive: true }} />}
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>
          <div className="space-y-2">
            {stats?.recentTransactions?.map((txn, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium">{txn.product?.name}</p>
                  <p className="text-sm text-gray-500">{txn.invoiceNumber}</p>
                </div>
                <p className="font-bold text-green-500">${txn.totalAmount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
