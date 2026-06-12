# 🛡️ Role-Based Access Control (RBAC) System

A modern, full-stack Role-Based Access Control (RBAC) application built with the **MERN** stack (MongoDB, Express, React, Node.js). This system demonstrates robust user authentication, session persistence, secure token rotation (Access/Refresh tokens), and client/server-side role enforcement for **Admin**, **Manager**, and **Employee** roles.

---

## 🚀 Key Features

*   **Secure Authentication & Session Management**:
    *   Passwords securely hashed using `bcryptjs`.
    *   Stateful access with short-lived **JWT Access Tokens** and long-lived **Refresh Tokens**.
    *   Persistent client state using **Redux Toolkit** and `redux-persist`.
*   **Role-Based Access Control (RBAC)**:
    *   **Admin**: Full access. View all registered users, dynamically change user roles, and delete accounts.
    *   **Manager**: Access to a dedicated Manager Panel to oversee operations.
    *   **Employee**: Access to user profile and primary dashboard.
*   **Multi-Layered Protection**:
    *   **Server-Side Security**: Custom Express middlewares (`protect` for authentication, `adminOnly` for authorization) secure API endpoints.
    *   **Client-Side Security**: React Router wrapper component (`ProtectedRoute`) intercepts and validates roles before rendering views.
*   **Premium Dark UI**: Styled using Tailwind CSS with glassmorphism touches, animations, and an interactive sidebar navigation menu.

---

## 📂 Project Structure

```
Role-Based Authenticaition/
├── Backend/                    # Node.js + Express backend server
│   ├── src/
│   │   ├── config/             # Database connection setup
│   │   ├── controllers/        # Route controllers (Auth & User actions)
│   │   ├── middleware/         # Auth verification & RBAC middlewares
│   │   ├── models/             # Mongoose schemas (User Model)
│   │   ├── routes/             # Express route mappings
│   │   └── utils/              # Token generation & utility functions
│   ├── .env                    # Environment configurations
│   ├── server.js               # Express app entrypoint
│   └── package.json
│
└── frontend/                   # Vite + React frontend application
    ├── src/
    │   ├── app/                # Redux store configuration
    │   ├── components/         # Reusable layouts (Sidebar, Card, etc.)
    │   ├── features/           # Redux auth slices & actions
    │   ├── pages/              # View pages (Login, Dashboard, AdminPanel, etc.)
    │   ├── routes/             # Client-side protected route wrappers
    │   ├── services/           # Axios HTTP client configuration
    │   ├── utils/              # Client roles & mock user utilities
    │   ├── App.jsx             # Main router configuration
    │   └── main.jsx            # React application entrypoint
    ├── tailwind.config.js      # Styling configuration
    └── package.json
```

---

## 🛠️ Tech Stack

### Backend
*   **Runtime & Framework**: Node.js, Express.js
*   **Database**: MongoDB (via Mongoose ODM)
*   **Authentication**: JSON Web Token (`jsonwebtoken`), Password Hashing (`bcryptjs`)
*   **Server Utilities**: `cookie-parser`, `cors`, `dotenv`, `nodemon` (development)

### Frontend
*   **Build Tool & Library**: Vite, React (v19)
*   **State Management**: Redux Toolkit, Redux Persist
*   **Routing**: React Router DOM (v7)
*   **Styling**: Tailwind CSS, PostCSS, Autoprefixer
*   **HTTP Client**: Axios

---

## ⚙️ Prerequisites

*   [Node.js](https://nodejs.org/) installed (v18+ recommended)
*   A running instance of [MongoDB](https://www.mongodb.com/cloud/atlas) (Local or MongoDB Atlas cluster)

---

## 🔧 Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd Role-Based-Authenticaition
```

### 2. Configure Backend
1.  Navigate into the `Backend` directory:
    ```bash
    cd Backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create or verify the `.env` file in the root of the `Backend/` directory with the following variables:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_uri
    JWT_SECRET=your_jwt_access_secret_key
    JWT_REFRESH_SECRET=your_jwt_refresh_secret_key
    ```
4.  Start the backend server:
    *   **Development mode** (with hot-reload):
        ```bash
        npm run dev
        ```
    *   **Production mode**:
        ```bash
        npm start
        ```

### 3. Configure Frontend
1.  Navigate into the `frontend` directory:
    ```bash
    cd ../frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open the application in your browser (typically at `http://localhost:5173`).

---

## 🔌 API Endpoints Reference

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **POST** | `/register` | Registers a new user account (default role: `employee`) | Public |
| **POST** | `/login` | Logs in user, returns access token, saves refresh token in cookies | Public |
| **POST** | `/refresh` | Generates a new access token using a valid refresh token | Public |
| **POST** | `/logout` | Clears refresh token cookie and logs the user out | Public |
| **GET** | `/profile` | Fetches the current logged-in user profile details | Protected |

### Admin User Management Routes (`/api/users`)

All routes below require a valid authentication token **AND** an `admin` role.

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Retrieve a list of all registered users | Admin Only |
| **PUT** | `/:id/role` | Modify a user's role (`admin`, `manager`, `employee`) | Admin Only |
| **DELETE**| `/:id` | Delete a user account | Admin Only |

---

## 🛡️ Route Configuration & Roles Matrix

| Path | Allowed Roles | Page Target | Description |
| :--- | :--- | :--- | :--- |
| `/login` | Public | [Login.jsx](file:///frontend/src/pages/Login.jsx) | Unauthenticated user login |
| `/register` | Public | [Register.jsx](file:///frontend/src/pages/Register.jsx) | Unauthenticated user registration |
| `/dashboard` | `admin`, `manager`, `employee` | [Dashboard.jsx](file:///frontend/src/pages/Dashboard.jsx) | Shared landing area for all logged-in accounts |
| `/admin` | `admin` | [AdminPanel.jsx](file:///frontend/src/pages/AdminPanel.jsx) | Admin Control Panel to manage user accounts/roles |
| `/manager` | `manager` | [ManagerPanel.jsx](file:///frontend/src/pages/ManagerPanel.jsx) | Manager-only viewport and resources |
| `/profile` | `employee` | [EmployeeProfile.jsx](file:///frontend/src/pages/EmployeeProfile.jsx) | Employee-specific profile and utility settings |
| `/access-denied`| Public | [AccessDenied.jsx](file:///frontend/src/pages/AccessDenied.jsx) | Intercept landing page for unauthorized navigation |

---

## 🔒 Security Best Practices Implemented

1.  **Strict Middleware Verification**: All state-modifying or protected API actions pass through JWT verification.
2.  **Granular Auth Leveling**: Non-admins are blocked at the router level on the API to prevent unauthorized role manipulation.
3.  **Client-Side Interceptors**: Redux persists user tokens, attaching them to Axios header request streams, and catches expiry errors to trigger token refresh workflows seamlessly.
