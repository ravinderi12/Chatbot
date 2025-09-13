const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  async fetchAlerts() {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching alerts:', error);
      return [];
    }
  }

  async addAlert(alertData) {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(alertData),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error adding alert:', error);
      throw error;
    }
  }

  async fetchUsers() {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  }

  async fetchAnalytics() {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return {
        queriesOverTime: [],
        accuracyData: [],
        awarenessGrowth: 0
      };
    }
  }

  async fetchDashboardStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return {
        totalQueries: 0,
        activeAlerts: 0,
        accuracyRate: 0,
        activeUsers: 0
      };
    }
  }
}

export default new ApiService();