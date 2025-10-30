<template>
  <div class="auth-container">
    <div class="auth-form">
      <h2>{{ isLogin ? 'Login' : 'Sign Up' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="username">Username</label>
          <input
            type="text"
            id="username"
            v-model="formData.username"
            @input="clearError('username')"
            :class="{ error: errors.username }"
            required
          />
          <span v-if="errors.username" class="error-message">{{ errors.username }}</span>
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input
            type="password"
            id="password"
            v-model="formData.password"
            @input="clearError('password')"
            :class="{ error: errors.password }"
            required
          />
          <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
        </div>
        <button type="submit" class="btn-submit">{{ isLogin ? 'Login' : 'Sign Up' }}</button>
      </form>
      <p>
        {{ isLogin ? "Don't have an account?" : 'Already have an account?' }}
        <button type="button" @click="toggleMode" class="link-btn">
          {{ isLogin ? 'Sign Up' : 'Login' }}
        </button>
      </p>
    </div>
  </div>
  <footer class="footer">
    <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
  </footer>
</template>

<script>
import { useRouter, useRoute } from 'vue-router'

export default {
  name: 'Auth',
  setup() {
    const router = useRouter()
    const route = useRoute()

    return {
      router,
      route
    }
  },
  data() {
    return {
      isLogin: true,
      formData: {
        username: '',
        password: ''
      },
      errors: {}
    }
  },
  mounted() {
    this.isLogin = this.$route.path === '/auth/login'
  },
  methods: {
    toggleMode() {
      this.isLogin = !this.isLogin
      this.errors = {}
    },
    clearError(field) {
      this.errors[field] = ''
    },
    validateForm() {
      const newErrors = {}
      if (!this.formData.username.trim()) newErrors.username = 'Username is required'
      if (!this.formData.password.trim()) newErrors.password = 'Password is required'
      else if (this.formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
      this.errors = newErrors
      return Object.keys(newErrors).length === 0
    },
    handleSubmit() {
      if (!this.validateForm()) return

      // Simulate auth - accept any username/password for demo
      if (this.formData.username && this.formData.password) {
        localStorage.setItem('ticketapp_session', JSON.stringify({ username: this.formData.username, loggedIn: true }))
        alert(this.isLogin ? 'Login successful!' : 'Signup successful!')
        const from = this.route.query.from || '/dashboard'
        this.router.push(from)
      } else {
        alert('Invalid credentials')
      }
    }
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
}

.auth-form {
  background: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 2rem;
  width: 100%;
  max-width: 400px;
}

.auth-form h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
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

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-group input.error {
  border-color: #e74c3c;
}

.error-message {
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}

.btn-submit {
  width: 100%;
  padding: 0.75rem;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-submit:hover {
  background-color: #45a049;
}

.link-btn {
  background: none;
  border: none;
  color: #667eea;
  cursor: pointer;
  text-decoration: underline;
  margin-left: 0.5rem;
}

.link-btn:hover {
  color: #5a67d8;
}

/* Responsive */
@media (max-width: 768px) {
  .auth-container {
    padding: 1rem;
  }
  .auth-form {
    padding: 1.5rem;
  }
}
</style>
