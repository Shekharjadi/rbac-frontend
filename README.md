# RBAC Frontend - Angular Application

This is the frontend application for the Role-Based Access Control (RBAC) system built with Angular 17.

## Features

- **Authentication**: Login/Register with JWT token management
- **Role-Based Access**: Different UI/routes based on user roles (Admin, Editor, Viewer)
- **Content Management**: Create, edit, view, and manage content
- **User Management**: Admin-only user and role management
- **Route Guards**: Protected routes based on authentication and roles
- **Responsive Design**: Bootstrap-based responsive UI

## Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)
- Angular CLI (will be installed globally)

## Setup Instructions

### 1. Install Node.js
Download and install from: https://nodejs.org/

### 2. Install Angular CLI globally
```bash
npm install -g @angular/cli
```

### 3. Extract and navigate to project
```bash
# Extract the zip file
# Navigate to project directory
cd rbac-frontend
```

### 4. Install dependencies
```bash
npm install
```

### 5. Update API URL
Edit `src/environments/environment.ts` and `src/environments/environment.development.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7001/api'  // Update with your backend URL
};
```

### 6. Run the application
```bash
npm start
# or
ng serve
```

The application will be available at: http://localhost:4200

## User Roles & Access

### Admin
- Full access to all features
- Can manage users and assign roles
- Can create, edit, delete, and publish content
- Access to user management dashboard

### Editor
- Can create and edit content
- Cannot manage users or roles
- Cannot delete content or change publish status

### Viewer
- Read-only access to published content
- Cannot create, edit, or delete content
- Cannot access user management

## Default Login Credentials

```
Admin: admin / Admin123!
Editor: editor / Editor123!
Viewer: viewer / Viewer123!
```

## Project Structure

```
src/
├── app/
│   ├── components/          # UI Components
│   │   ├── navbar/         # Navigation component
│   │   ├── login/          # Login form
│   │   ├── register/       # Registration form
│   │   ├── dashboard/      # Main dashboard
│   │   ├── content/        # Content management
│   │   ├── users/          # User management (Admin only)
│   │   └── unauthorized/   # Access denied page
│   ├── services/           # Business logic services
│   │   ├── auth.service.ts # Authentication service
│   │   ├── content.service.ts # Content management service
│   │   └── user.service.ts # User management service
│   ├── guards/             # Route protection
│   │   ├── auth.guard.ts   # Authentication guard
│   │   └── role.guard.ts   # Role-based access guard
│   ├── interceptors/       # HTTP interceptors
│   │   └── auth.interceptor.ts # JWT token interceptor
│   ├── models/             # TypeScript interfaces
│   │   ├── auth.model.ts   # Authentication models
│   │   └── content.model.ts # Content models
│   └── app.routes.ts       # Application routing
├── environments/           # Environment configurations
└── styles.css             # Global styles
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run build:prod` - Build for production with optimizations

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your backend API has CORS configured for `http://localhost:4200`

### API Connection
Verify the API URL in environment files matches your backend server

### Bootstrap Styles
If Bootstrap styles aren't loading, run:
```bash
npm install bootstrap bootstrap-icons
```

## Contributing

1. Follow Angular style guide
2. Use TypeScript strict mode
3. Implement proper error handling
4. Add appropriate comments for complex logic
5. Test all role-based access scenarios