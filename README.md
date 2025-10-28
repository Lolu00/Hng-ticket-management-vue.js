 # Ticket Management App - Vue.js Implementation

A modern ticket management application built with Vue.js 3, Vue Router, and Vue Toastification.

## Features

- User authentication (login/signup)
- Dashboard with ticket statistics
- Create, read, update, and delete tickets
- Ticket status management (open, in progress, closed)
- Priority levels (low, medium, high)
- Responsive design
- Toast notifications for user feedback

## Technologies Used

- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router** - Official router for Vue.js
- **Vue Toastification** - Toast notification plugin
- **LocalStorage** - Client-side data persistence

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

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
