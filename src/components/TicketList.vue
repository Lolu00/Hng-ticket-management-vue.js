<template>
  <div class="ticket-list">
    <header class="ticket-header">
      <h1>Ticket Management</h1>
      <button @click="showForm = true" class="btn btn-primary">Create Ticket</button>
    </header>

    <TicketForm
      v-if="showForm"
      :on-submit="editingTicket ? handleUpdate : handleCreate"
      :on-cancel="handleCancel"
      :initial-data="editingTicket"
    />

    <div class="tickets-grid">
      <div
        v-for="ticket in tickets"
        :key="ticket.id"
        class="ticket-card"
      >
        <h3>{{ ticket.title }}</h3>
        <p>{{ ticket.description }}</p>
        <div class="ticket-meta">
          <span :class="`status status-${getStatusColor(ticket.status)}`">{{ ticket.status.replace('_', ' ') }}</span>
          <span>Priority: {{ ticket.priority || 'N/A' }}</span>
        </div>
        <div class="ticket-actions">
          <button @click="editTicket(ticket)" class="btn btn-secondary">Edit</button>
          <button @click="deleteTicket(ticket.id)" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>

    <p v-if="tickets.length === 0" class="no-tickets">No tickets found. Create your first ticket!</p>
  </div>
  <footer class="footer">
    <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
  </footer>
</template>

<script>
import TicketForm from './TicketForm.vue'

export default {
  name: 'TicketList',
  components: {
    TicketForm
  },
  setup() {
    return {}
  },
  data() {
    return {
      tickets: [],
      showForm: false,
      editingTicket: null
    }
  },
  mounted() {
    this.loadTickets()
  },
  methods: {
    loadTickets() {
      const storedTickets = JSON.parse(localStorage.getItem('tickets') || '[]')
      this.tickets = storedTickets
    },
    saveTickets(newTickets) {
      localStorage.setItem('tickets', JSON.stringify(newTickets))
      this.tickets = newTickets
    },
    handleCreate(ticketData) {
      const newTicket = {
        id: Date.now(),
        ...ticketData,
        createdAt: new Date().toISOString()
      }
      const newTickets = [...this.tickets, newTicket]
      this.saveTickets(newTickets)
      this.showForm = false
      alert('Ticket created successfully!')
    },
    handleUpdate(ticketData) {
      const updatedTickets = this.tickets.map(ticket =>
        ticket.id === this.editingTicket.id ? { ...ticket, ...ticketData } : ticket
      )
      this.saveTickets(updatedTickets)
      this.editingTicket = null
      this.showForm = false
      alert('Ticket updated successfully!')
    },
    handleCancel() {
      this.showForm = false
      this.editingTicket = null
    },
    editTicket(ticket) {
      this.editingTicket = ticket
      this.showForm = true
    },
    deleteTicket(id) {
      if (window.confirm('Are you sure you want to delete this ticket?')) {
        const filteredTickets = this.tickets.filter(ticket => ticket.id !== id)
        this.saveTickets(filteredTickets)
        alert('Ticket deleted successfully!')
      }
    },
    getStatusColor(status) {
      switch (status) {
        case 'open': return 'green'
        case 'in_progress': return 'amber'
        case 'closed': return 'gray'
        default: return 'gray'
      }
    }
  }
}
</script>

<style scoped>
.ticket-list {
  padding: 2rem;
  font-family: Arial, sans-serif;
}

.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.ticket-header h1 {
  color: #333;
}

.btn {
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
  transition: background-color 0.3s;
  display: inline-block;
  border: none;
  cursor: pointer;
}

.btn-primary {
  background-color: #4CAF50;
  color: white;
}

.btn-primary:hover {
  background-color: #45a049;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #5a6268;
}

.btn-danger {
  background-color: #e74c3c;
  color: white;
}

.btn-danger:hover {
  background-color: #c0392b;
}

.tickets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.ticket-card {
  background: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.ticket-card h3 {
  margin-bottom: 0.5rem;
  color: #333;
}

.ticket-card p {
  margin-bottom: 1rem;
  color: #666;
  flex-grow: 1;
}

.ticket-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.status {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: bold;
  text-transform: uppercase;
}

.status-green {
  background-color: #d4edda;
  color: #155724;
}

.status-amber {
  background-color: #fff3cd;
  color: #856404;
}

.status-gray {
  background-color: #e2e3e5;
  color: #383d41;
}

.ticket-actions {
  display: flex;
  gap: 0.5rem;
}

.no-tickets {
  text-align: center;
  color: #666;
  font-style: italic;
  margin-top: 2rem;
}

/* Responsive */
@media (max-width: 768px) {
  .ticket-list {
    padding: 1rem;
  }
  .ticket-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  .tickets-grid {
    grid-template-columns: 1fr;
  }
  .ticket-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  .ticket-actions {
    flex-direction: column;
  }
}
</style>
