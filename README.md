# Angular Auth App

An Angular application with authentication and item listing features, using Angular Material for UI components.

## Features

- ✅ Angular Material UI components
- ✅ Component Store for state management
- ✅ Cookie-based authentication (ngx-cookie-service)
- ✅ Modular and reusable component design
- ✅ RxJS best practices for API calls
- ✅ Unit tests for services and components
- ✅ Lazy loading for the list module
- ✅ Loading spinner during API calls
- ✅ JSON Server for mock API endpoints

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

## Installation

```bash
npm install
```

## Running the Application

### Option 1: Run both server and Angular app together (Recommended)

```bash
npm run dev
```

This will start:
- JSON Server on `http://localhost:3000`
- Angular dev server on `http://localhost:4200`

### Option 2: Run separately

**Terminal 1 - Start JSON Server:**
```bash
npm run server
```

**Terminal 2 - Start Angular app:**
```bash
npm start
```

## API Endpoints

The application uses JSON Server to provide mock API endpoints:

- **POST** `http://localhost:3000/api/login`
  - Request: `{ email: string, password: string }`
  - Response: `{ token: string, user: { email: string } }`

- **GET** `http://localhost:3000/api/items`
  - Response: `[{ id: number, name: string, description: string }]`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/      # Dashboard component
│   │   ├── list/           # List component (lazy loaded)
│   │   ├── login/          # Login component
│   │   └── shared/         # Shared components (loading spinner)
│   ├── guards/             # Auth guard
│   ├── interceptors/       # HTTP interceptors (optional)
│   ├── services/           # Services (auth service)
│   ├── app.config.ts       # Application configuration
│   └── app.routes.ts       # Route configuration
├── assets/
└── styles.css              # Global styles with Material theme
```

## Testing

Run unit tests:
```bash
npm test
```

## Build

Build for production:
```bash
npm run build
```

## Mock Data

Mock data is stored in `db.json`. You can modify this file to change the mock API responses.

## Notes

- The JSON Server runs on port 3000
- The Angular app runs on port 4200
- Make sure both servers are running for the app to work properly
- The interceptor is disabled in favor of JSON Server for a more realistic API experience
