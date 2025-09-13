import { useState, useEffect } from 'react';
import { Users, AlertTriangle, TrendingUp, Activity } from 'lucide-react';
import ApiService from '../services/api';
import WhatsAppStatus from '../components/WhatsAppStatus';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalQueries: 0,
    activeAlerts: 0,
    accuracyRate: 0,
    activeUsers: 0
  });
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsData, alertsData] = await Promise.all([
        ApiService.fetchDashboardStats(),
        ApiService.fetchAlerts()
      ]);
      
      setStats(statsData);
      setRecentAlerts(alertsData.slice(0, 3));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setStats({ totalQueries: 0, activeAlerts: 0, accuracyRate: 0, activeUsers: 0 });
      setRecentAlerts([]);
    } finally {
      setLoading(false);
    }
  };

  const dashboardStats = [
    {
      name: 'Total Queries',
      value: stats.totalQueries?.toLocaleString() || '0',
      change: '+12%',
      changeType: 'increase',
      icon: Activity
    },
    {
      name: 'Active Alerts',
      value: stats.activeAlerts || 0,
      change: '+2',
      changeType: 'increase',
      icon: AlertTriangle
    },
    {
      name: 'Accuracy Rate',
      value: `${stats.accuracyRate || 0}%`,
      change: '+5%',
      changeType: 'increase',
      icon: TrendingUp
    },
    {
      name: 'Active Users',
      value: stats.activeUsers?.toLocaleString() || '0',
      change: '+18%',
      changeType: 'increase',
      icon: Users
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-600 dark:text-gray-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Overview of your public health chatbot system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                  <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="mt-4">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* WhatsApp Status */}
      <WhatsAppStatus />

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{alert.disease}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{alert.location}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  alert.severity === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                  alert.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                  'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                }`}>
                  {alert.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors">
              <div className="font-medium">Add New Alert</div>
              <div className="text-sm opacity-75">Create outbreak notification</div>
            </button>
            <button className="w-full text-left p-3 bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-200 rounded-lg hover:bg-green-100 dark:hover:bg-green-800 transition-colors">
              <div className="font-medium">View Analytics</div>
              <div className="text-sm opacity-75">Check performance metrics</div>
            </button>
            <button className="w-full text-left p-3 bg-purple-50 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-800 transition-colors">
              <div className="font-medium">Export Data</div>
              <div className="text-sm opacity-75">Download reports</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;