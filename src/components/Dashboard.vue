<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <h1>Dashboard</h1>
      <button @click="handleLogout" class="logout-btn">Logout</button>
    </header>
    <div class="stats-grid">
      <div class="stat-card">
        <h3>Total Tickets</h3>
        <p class="stat-number">{{ stats.total }}</p>
      </div>
      <div class="stat-card">
        <h3>Open Tickets</h3>
        <p class="stat-number">{{ stats.open }}</p>
      </div>
      <div class="stat-card">
        <h3>Resolved Tickets</h3>
        <p class="stat-number">{{ stats.resolved }}</p>
      </div>
    </div>
    <div class="dashboard-actions">
      <router-link to="/tickets" class="btn btn-primary">Manage Tickets</router-link>
    </div>
    <footer class="footer">
      <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'Dashboard',
  setup() {
    const router = useRouter()

    return {
      router
    }
  },
  data() {
    return {
      stats: { total: 0, open: 0, resolved: 0 }
    }
  },
  mounted() {
    this.loadStats()
  },
  methods: {
    loadStats() {
      const session = localStorage.getItem('ticketapp_session')
      if (!session) {
        this.router.push('/auth/login')
        return
      }

      // Load tickets from localStorage (simulate API)
      const tickets = JSON.parse(localStorage.getItem('tickets') || '[]')
      this.stats.total = tickets.length
      this.stats.open = tickets.filter(t => t.status === 'open').length
      this.stats.resolved = tickets.filter(t => t.status === 'closed').length
    },
    handleLogout() {
      localStorage.removeItem('ticketapp_session')
      alert('Logged out successfully')
      this.router.push('/')
    }
  }
}
</script>

<style scoped>
.dashboard {
  padding: 2rem;
  font-family: Arial, sans-serif;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.dashboard-header h1 {
  color: #333;
}

.logout-btn {
  padding: 0.5rem 1rem;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s;
}

.logout-btn:hover {
  background-color: #c0392b;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
}

.stat-card h3 {
  margin-bottom: 1rem;
  color: #555;
}

.stat-number {
  font-size: 3rem;
  font-weight: bold;
  color: #4CAF50;
}

.dashboard-actions {
  text-align: center;
  margin-bottom: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
  transition: background-color 0.3s;
  display: inline-block;
}

.btn-primary {
  background-color: #4CAF50;
  color: white;
}

.btn-primary:hover {
  background-color: #45a049;
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: 2rem;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard {
    padding: 1rem;
  }
  .dashboard-header {
    flex-direction: column;
    gap: 1rem;
  }
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
