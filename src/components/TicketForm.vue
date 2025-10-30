<template>
  <div class="ticket-form-overlay" @click="onCancel">
    <div class="ticket-form" @click.stop>
      <h2>{{ editing ? 'Edit Ticket' : 'Create Ticket' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="title">Title</label>
          <input
            type="text"
            id="title"
            v-model="formData.title"
            @input="clearError('title')"
            :class="{ error: errors.title }"
            required
          />
          <span v-if="errors.title" class="error-message">{{ errors.title }}</span>
        </div>
        <div class="form-group">
          <label for="description">Description</label>
          <textarea
            id="description"
            v-model="formData.description"
            @input="clearError('description')"
            :class="{ error: errors.description }"
            rows="4"
          ></textarea>
          <span v-if="errors.description" class="error-message">{{ errors.description }}</span>
        </div>
        <div class="form-group">
          <label for="status">Status</label>
          <select
            id="status"
            v-model="formData.status"
            @change="clearError('status')"
            :class="{ error: errors.status }"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
          <span v-if="errors.status" class="error-message">{{ errors.status }}</span>
        </div>
        <div class="form-group">
          <label for="priority">Priority</label>
          <select
            id="priority"
            v-model="formData.priority"
            @change="clearError('priority')"
            :class="{ error: errors.priority }"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <span v-if="errors.priority" class="error-message">{{ errors.priority }}</span>
        </div>
        <div class="form-actions">
          <button type="button" @click="onCancel" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">{{ editing ? 'Update' : 'Create' }}</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TicketForm',
  props: {
    onSubmit: {
      type: Function,
      required: true
    },
    onCancel: {
      type: Function,
      required: true
    },
    initialData: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      formData: {
        title: '',
        description: '',
        status: 'open',
        priority: 'medium'
      },
      errors: {}
    }
  },
  computed: {
    editing() {
      return !!this.initialData
    }
  },
  mounted() {
    if (this.initialData) {
      this.formData = { ...this.initialData }
    }
  },
  methods: {
    clearError(field) {
      this.errors[field] = ''
    },
    validateForm() {
      const newErrors = {}
      if (!this.formData.title.trim()) newErrors.title = 'Title is required'
      if (!this.formData.description.trim()) newErrors.description = 'Description is required'
      this.errors = newErrors
      return Object.keys(newErrors).length === 0
    },
    handleSubmit() {
      if (!this.validateForm()) return
      this.onSubmit(this.formData)
    }
  }
}
</script>

<style scoped>
.ticket-form-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.ticket-form {
  background: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.ticket-form h2 {
  margin-bottom: 1.5rem;
  color: #333;
  text-align: center;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: #555;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.form-group input.error,
.form-group select.error,
.form-group textarea.error {
  border-color: #e74c3c;
}

.error-message {
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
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

/* Responsive */
@media (max-width: 768px) {
  .ticket-form {
    padding: 1.5rem;
    width: 95%;
  }
  .form-actions {
    flex-direction: column;
  }
  .btn {
    width: 100%;
  }
}
</style>
