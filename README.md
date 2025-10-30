 # HNG Ticket Management App - Vue.js Implementation

A modern ticket management application built with Vue.js 3, Vue Router, and Vue Toastification.

## Live Application
🔗 **[Live Demo on Netlify]** (***https://ticketmanagentvuejs.netlify.app/***)
🔗 **[View Source Code on GitHub]** (***https://github.com/Lolu00/Hng-ticket-management-vue.js.git***)

##  Project Overview
This project is a modern, responsive Application designed for **ticket and task management**. Built with the powerful combination of **Vue.js 3 (Composition API)** and **Vite**, it features essential functionalities including full **CRUD** (Create, Read, Update, Delete) operations and a robust, client-side **user authentication** system.

It serves as a comprehensive demonstration of building a scalable and performant frontend application using modern Vue tooling.

## Features

- User authentication (login/signup)
- Dashboard with ticket statistics
- Create, read, update, and delete tickets
- Ticket status management (open, in progress, closed)
- Priority levels (low, medium, high)
- Responsive design
- Toast notifications for user feedback


  ## 💻 Technologies Used
* **Vue.js 3** - Progressive JavaScript framework (Composition API)
* **Vite** - Next-generation frontend tooling
* **Vue Router (v4)** - Official router for Vue.js
* **Vue Toastification (v2)** - Toast notification plugin
* **LocalStorage** - Client-side data persistence for user session and tickets

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Test Credentials

- **Username:** test
- **Password:** test

## Project Structure

```
src/
├── components/
│   ├── LandingPage.vue
│   ├── Auth.vue
│   ├── Dashboard.vue
│   ├── TicketList.vue
│   └── TicketForm.vue
├── router/
│   └── index.js
├── style.css
├── main.js
└── App.vue
```

## Routes

- `/` - Landing page
- `/auth/login` - Login page
- `/auth/signup` - Signup page
- `/dashboard` - User dashboard (protected)
- `/tickets` - Ticket management (protected)

## Data Storage

The application uses localStorage for data persistence:
- `ticketapp_session` - User session data
- `tickets` - Array of ticket objects

## Development Notes

- Built with Vue 3 Composition API
- Uses Vue Router for SPA navigation
- Implements route guards for protected pages
- Responsive design with CSS Grid and Flexbox
- Form validation with inline error messages
- Toast notifications for user feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)




