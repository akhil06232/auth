## AuthDash — End-to-End Setup and Run Guide

This project is a full-stack TypeScript app with an Express API and a Vite + React client served from the same server. It implements JWT-based authentication, role-based access control (Admin/Student), and CRUD for students.

### Prerequisites
- Node.js 20+
- npm 10+
- Windows PowerShell (or any shell; examples show PowerShell where relevant)

### Install
```bash
npm install
```

### Configuration
- The server reads environment variables:
  - `PORT` — HTTP port. Default: `3000` (already configured).
  - `JWT_SECRET` — secret for signing JWTs. Default: `your-secret-key` (set a stronger one in production).

PowerShell example for setting env vars for the current session:
```powershell
$env:PORT = '3000'
$env:JWT_SECRET = 'a-very-strong-secret'
```

### Run in Development
Development serves both API and client on a single origin.

PowerShell (recommended on Windows):
```powershell
$env:NODE_ENV = 'development'
npx tsx server/index.ts
```

Alternative (cross-shell) via npm script (Linux/macOS):
```bash
npm run dev
```

Once started, visit: `http://localhost:3000`

### Build for Production
This builds the client into `dist/public` and bundles the server into `dist`.

```bash
npm run build
```

Then run:
```bash
$env:NODE_ENV = 'production'   # PowerShell
node dist/index.js
```

### Project Structure
```text
client/           # React app (served by Express in dev/prod)
server/           # Express server, routes, Vite integration
shared/           # Zod schemas shared by server and client
vite.config.ts    # Vite config (root set to client/, output to dist/public)
```

Key files:
- `server/index.ts` — Express bootstrapping and port selection (defaults to 3000).
- `server/routes.ts` — Auth and Student routes, JWT validation, role checks.
- `server/storage.ts` — In-memory storage with a default admin user.
- `client/src/lib/auth.ts` — Client auth helper using `/api` endpoints.

### Default Admin User
In-memory store seeds a default admin:
- Email: `admin@example.com`
- Password: `password`

Use this account to log in to the admin dashboard and manage students.

### API Overview
Base URL: `http://localhost:3000`

- `POST /api/auth/login`
  - Body: `{ "email": string, "password": string }`
  - Returns: `{ token, user: { id, email, role } }`

- `POST /api/auth/signup`
  - Body: `{ "email", "password", "confirmPassword", "name", "role" }`
  - Creates user; if role is `student`, also creates a student profile.

- `GET /api/auth/me` (Auth required)
  - Header: `Authorization: Bearer <token>`
  - Returns current user.

- Admin-only student routes (Auth required, role = admin):
  - `GET /api/students`
  - `POST /api/students`
  - `PUT /api/students/:id`
  - `DELETE /api/students/:id`

- Student profile routes (Auth required, role = student):
  - `GET /api/profile`
  - `PUT /api/profile`

### Example Requests (PowerShell using curl.exe)
Login:
```powershell
$login = curl.exe -s -H "Content-Type: application/json" -d '{"email":"admin@example.com","password":"password"}' http://localhost:3000/api/auth/login
$token = (ConvertFrom-Json $login).token
```

List students (admin):
```powershell
curl.exe -s -H "Authorization: Bearer $token" http://localhost:3000/api/students
```

### Running on a Different Port
- Temporary (current session):
  ```powershell
  $env:PORT = '4000'
  npx tsx server/index.ts
  ```
- Permanent default is defined in `server/index.ts` as `3000`.

### npm Scripts
- `npm run dev` — Development server (Linux/macOS; sets `NODE_ENV=development`). On Windows, prefer the PowerShell command above.
- `npm run build` — Build client and bundle server into `dist`.
- `npm start` — Run production server from `dist`.
- `npm run check` — Type-check with `tsc`.

### Troubleshooting
- Port already in use (`EADDRINUSE`): another process is using the port. Either stop it or run on a different port:
  ```powershell
  $env:PORT = '3001'; npx tsx server/index.ts
  ```
- Windows PowerShell ignores `&&`: run commands on separate lines instead of chaining.
- Update browsers data warning: optional, run `npx update-browserslist-db@latest`.
- JWT invalid/expired: log in again to fetch a fresh token.

### Notes
- Data is in-memory; it resets on server restart. For persistence, replace `MemStorage` in `server/storage.ts` with a database-backed implementation.


