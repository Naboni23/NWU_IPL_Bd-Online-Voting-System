# BD Online Voting System (React + Node.js)

A secure online voting system migrated from PHP/MySQL to a modern React frontend with a Node.js/Express REST API backend.

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 19, Vite, Bootstrap 5, Axios |
| Backend    | Node.js, Express.js               |
| Database   | MySQL (XAMPP)                      |
| Auth       | JWT (JSON Web Tokens)              |
| File Upload| Multer                             |

---

## Project Structure

```
bd-voting-react/
│
├── src/                        ← React Frontend
│   ├── api/axios.js            ← Axios instance with JWT interceptor
│   ├── context/AuthContext.jsx  ← Auth state management
│   ├── components/
│   │   ├── ProtectedRoute.jsx  ← Route guard (role-based)
│   │   └── AdminSidebar.jsx    ← Admin sidebar navigation
│   ├── layouts/
│   │   └── AdminLayout.jsx     ← Admin page layout wrapper
│   ├── pages/
│   │   ├── HomePage.jsx        ← Landing page
│   │   ├── VoterLogin.jsx      ← Voter login
│   │   ├── VoterRegister.jsx   ← Voter registration
│   │   ├── VoterDashboard.jsx  ← Vote casting page
│   │   ├── AdminLogin.jsx      ← Admin login
│   │   ├── AdminDashboard.jsx  ← Admin stats dashboard
│   │   ├── AddElection.jsx     ← Create election form
│   │   ├── EditElection.jsx    ← Edit election form
│   │   ├── ViewElections.jsx   ← All elections table
│   │   ├── AddCandidate.jsx    ← Add candidate with logo upload
│   │   ├── ViewCandidates.jsx  ← Candidates for an election
│   │   ├── ViewVoters.jsx      ← All registered voters
│   │   └── ViewResults.jsx     ← Election results
│   ├── index.css               ← Global styles
│   ├── App.jsx                 ← Router and route definitions
│   └── main.jsx                ← Entry point
│
├── server/                     ← Express Backend
│   ├── db.js                   ← MySQL connection pool
│   ├── server.js               ← Express app entry point
│   ├── middleware/
│   │   └── auth.js             ← JWT verify, requireAdmin, requireVoter
│   ├── routes/
│   │   ├── auth.js             ← Login and register endpoints
│   │   ├── elections.js        ← CRUD elections
│   │   ├── candidates.js       ← CRUD candidates + file upload
│   │   ├── voters.js           ← View and delete voters
│   │   ├── votes.js            ← Submit vote, check vote, results, reset
│   │   └── admin.js            ← Dashboard statistics
│   ├── uploads/                ← Candidate logo files
│   └── package.json
│
├── index.html                  ← Vite HTML entry
├── vite.config.js              ← Vite config with proxy
├── package.json                ← Frontend dependencies
└── bd_voting.sql               ← Database schema
```

---

## Prerequisites

- **Node.js** (v18 or higher) — [Download](https://nodejs.org/)
- **XAMPP** — for MySQL — [Download](https://www.apachefriends.org/)

---

## First-Time Setup

### 1. Import the Database

1. Open XAMPP Control Panel and Start **MySQL**
2. Open a terminal and run:

```
"D:\xampp\mysql\bin\mysql.exe" -u root -p"R_RN@135" -e "CREATE DATABASE IF NOT EXISTS bd_voting CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

3. Import the schema:

```
Get-Content "bd_voting.sql" | & "D:\xampp\mysql\bin\mysql.exe" -u root -p"R_RN@135" bd_voting
```

### 2. Install Dependencies

Open a terminal in the project root folder:

```bash
# Install frontend dependencies
cd c:\Users\USER\OneDrive\Desktop\colone\bd-voting-react
npm install

# Install backend dependencies
cd server
npm install
```

---

## How to Run

> **You need 2 terminals open at the same time.**

### Terminal 1 — Start the Backend API

```bash
cd c:\Users\USER\OneDrive\Desktop\colone\bd-voting-react\server
node server.js
```

You should see: `BD Voting API Server running on http://localhost:5000`

### Terminal 2 — Start the React Frontend

```bash
cd c:\Users\USER\OneDrive\Desktop\colone\bd-voting-react
npm run dev
```

You should see: `VITE ready → Local: http://localhost:5173/`

### Open Browser

Go to **http://localhost:5173**

---

## Default Credentials

| Role  | Username / Email   | Password  |
|-------|--------------------|-----------|
| Admin | `admin`            | `12345`   |
| Voter | `test@voter.com`   | `password`|

---

## API Endpoints Reference

### Auth
| Method | Endpoint                    | Access |
|--------|-----------------------------|--------|
| POST   | `/api/auth/voter-login`     | Public |
| POST   | `/api/auth/voter-register`  | Public |
| POST   | `/api/auth/admin-login`     | Public |

### Elections
| Method | Endpoint                    | Access |
|--------|-----------------------------|--------|
| GET    | `/api/elections`            | Admin  |
| GET    | `/api/elections/current`    | Any    |
| GET    | `/api/elections/:id`        | Admin  |
| POST   | `/api/elections`            | Admin  |
| PUT    | `/api/elections/:id`        | Admin  |
| DELETE | `/api/elections/:id`        | Admin  |

### Candidates
| Method | Endpoint                              | Access |
|--------|---------------------------------------|--------|
| GET    | `/api/candidates`                     | Admin  |
| GET    | `/api/candidates/election/:electionId`| Any    |
| POST   | `/api/candidates` (multipart/form)    | Admin  |

### Voters
| Method | Endpoint             | Access |
|--------|----------------------|--------|
| GET    | `/api/voters`        | Admin  |
| DELETE | `/api/voters/:id`    | Admin  |

### Votes
| Method | Endpoint                       | Access |
|--------|--------------------------------|--------|
| POST   | `/api/votes`                   | Voter  |
| GET    | `/api/votes/check/:electionId` | Voter  |
| GET    | `/api/votes/results`           | Admin  |
| POST   | `/api/votes/reset`             | Admin  |

### Admin
| Method | Endpoint           | Access |
|--------|--------------------|--------|
| GET    | `/api/admin/stats`  | Admin  |

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `ER_ACCESS_DENIED_ERROR` | Check MySQL password in `server/db.js` matches your XAMPP root password |
| `Unknown database 'bd_voting'` | Import the database using the steps in First-Time Setup |
| Bootstrap styles not loading | Run `npm install` in the root folder |
| Images not loading | Make sure the backend server is running on port 5000 |
| Port 5000 already in use | Kill the old process or change PORT in `server/server.js` |

---

## Developed By

**Farhan Polock** — BD Online Voting System  
Migrated from PHP/MySQL to React/Node.js
