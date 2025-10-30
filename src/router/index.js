import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../components/LandingPage.vue'
import Auth from '../components/Auth.vue'
import Dashboard from '../components/Dashboard.vue'
import TicketList from '../components/TicketList.vue'

const routes = [
  {
    path: '/',
    name: 'Landing',
    component: LandingPage
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: Auth
  },
  {
    path: '/auth/signup',
    name: 'Signup',
    component: Auth
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets',
    name: 'Tickets',
    component: TicketList,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const session = localStorage.getItem('ticketapp_session')
  if (to.matched.some(record => record.meta.requiresAuth) && !session) {
    next('/auth/login')
  } else {
    next()
  }
})

export default router
