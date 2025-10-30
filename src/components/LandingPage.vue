<template>
  <div class="landing-page">
    <header class="hero">
      <div class="hero-content">
        <h1>Ticket Management App</h1>
        <p>Efficiently manage your tickets with our robust platform.</p>
        <div class="cta-buttons">
          <router-link to="/auth/login" class="btn btn-primary">Login</router-link>
          <router-link to="/auth/signup" class="btn btn-secondary">Get Started</router-link>
        </div>
      </div>
      <div class="decorative-circle">
        <img src="/circle.svg" alt="Decorative circle" />
      </div>
      <div class="decorative-circle circle-2">
        <img src="/circle.svg" alt="Decorative circle" />
      </div>
      <img src="/wave.svg" alt="Wavy background" class="wave-bg" />
    </header>
    <section class="features">
      <div class="feature-card">
        <h3>Create Tickets</h3>
        <p>Easily create and track new tickets.</p>
      </div>
      <div class="feature-card">
        <h3>Manage Status</h3>
        <p>Update ticket status from open to resolved.</p>
      </div>
      <div class="feature-card">
        <h3>Dashboard Insights</h3>
        <p>Get overview of all your tickets.</p>
      </div>
    </section>
    <footer class="footer">
      <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'LandingPage'
}
</script>

<style scoped>
.landing-page {
  max-width: 1440px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}

.hero {
  position: relative;
  height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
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
  background-color: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background-color: white;
  color: #667eea;
}

.decorative-circle {
  position: absolute;
  width: 100px;
  height: 100px;
  opacity: 0.1;
}

.decorative-circle.circle-2 {
  top: 20%;
  right: 10%;
}

.wave-bg {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 200px;
}

.features {
  padding: 4rem 2rem;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 2rem;
}

.feature-card {
  background: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  max-width: 300px;
  flex: 1;
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2rem;
  }
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  .features {
    flex-direction: column;
    align-items: center;
  }
}
</style>
