# CRM Application - MERN Stack

A full-stack Customer Relationship Management (CRM) application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- **User Authentication**: Register, Login, JWT-based authentication
- **Customer Management**: Full CRUD operations for customer data
- **Responsive UI**: Built with React + Tailwind CSS
- **Form Validation**: Client-side and server-side validation
- **Error Handling**: Comprehensive error handling with proper HTTP status codes

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- React 18 + Vite
- Tailwind CSS
- React Router v6
- Axios for API calls

---

## Project Structure

```
crm-project/
├── client/                     # React Frontend
│   ├── public/
│   └── src/
│       ├── components/         # Reusable components
│       │   ├── Layout.jsx
│       │   ├── CustomerModal.jsx
│       │   └── DeleteConfirmModal.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── Register.jsx
│       │   ├── Login.jsx
│       │   └── Customers.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
├── server/                     # Node.js Backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── UserController.js
│   │   └── CustomerController.js
│   ├── middleware/
│   │   ├── Auth.js
│   │   ├── validate.js
│   │   ├── asyncHandler.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── UserModel.js
│   │   └── CustomerModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── customerRoutes.js
│   ├── utils/
│   │   └── ErrorResponse.js
│   ├── .env
│   ├── app.js
│   └── package.json
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd crm-project
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `.env` file in `server/` directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crm-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```
Server runs on `http://localhost:5000`

### 3. Frontend Setup
```bash
cd client
npm install
```

Start the frontend development server:
```bash
npm run dev
```
Frontend runs on `http://localhost:5173`

---

## Environment Variables

### Server (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/crm-app` |
| `JWT_SECRET` | Secret key for JWT signing | `your-super-secret-key` |
| `JWT_EXPIRE` | JWT expiration time | `30d` |
| `JWT_COOKIE_EXPIRE` | Cookie expiration in days | `30` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |

### Client (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |
| GET | `/api/auth/logout` | Logout user | Private |

### Customers (All Private - Requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/:id` | Get single customer |
| POST | `/api/customers` | Create customer |
| PUT | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Delete customer |

---

## Testing with Postman

### 1. Register a New User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65a1b2c3d4e5f6789012345",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 2. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65a1b2c3d4e5f6789012345",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 3. Get Current User
```
GET http://localhost:5000/api/auth/me
Authorization: Bearer <your-jwt-token>
```

### 4. Create Customer
```
POST http://localhost:5000/api/customers
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@company.com",
  "phone": "+1-555-0123",
  "company": "Acme Corp",
  "position": "CTO",
  "status": "prospect",
  "notes": "Interested in enterprise plan"
}
```

### 5. Get All Customers
```
GET http://localhost:5000/api/customers
Authorization: Bearer <your-jwt-token>
```

### 6. Get Single Customer
```
GET http://localhost:5000/api/customers/:id
Authorization: Bearer <your-jwt-token>
```

### 7. Update Customer
```
PUT http://localhost:5000/api/customers/:id
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@company.com",
  "phone": "+1-555-0123",
  "company": "Acme Corp",
  "position": "CEO",
  "status": "customer",
  "notes": "Upgraded to enterprise"
}
```

### 8. Delete Customer
```
DELETE http://localhost:5000/api/customers/:id
Authorization: Bearer <your-jwt-token>
```

### Postman Collection Setup
1. Create a new collection named "CRM API"
2. Add a variable `base_url` = `http://localhost:5000/api`
3. Add a variable `token` = (will be set after login)
4. For protected routes, add Header: `Authorization: Bearer {{token}}`
5. After login, run this in Tests tab to auto-save token:
```javascript
if (pm.response.code === 200) {
  const json = pm.response.json();
  if (json.token) {
    pm.collectionVariables.set('token', json.token);
  }
}
```

---

## Frontend Usage

1. **Register**: Go to `http://localhost:5173/register` and create an account
2. **Login**: Go to `http://localhost:5173/login` and sign in
3. **Manage Customers**: After login, you'll be redirected to the customers dashboard
   - Click "Add Customer" to create new customers
   - Use the search bar to filter customers
   - Click "Edit" to modify customer details
   - Click "Delete" to remove a customer (with confirmation)

---

## Submission Checklist

### ✅ Git Repository
- [ ] Repository created on GitHub
- [ ] Meaningful commit history with descriptive messages
- [ ] `.gitignore` includes `node_modules/`, `.env`, `dist/`
- [ ] README.md complete with setup instructions

### ✅ Backend Functionality
- [ ] User registration with password hashing
- [ ] User login with JWT token generation
- [ ] Protected routes with JWT middleware
- [ ] Customer CRUD operations (Create, Read, Update, Delete)
- [ ] Input validation middleware
- [ ] Error handling with proper HTTP status codes
- [ ] MongoDB connection with Mongoose models
- [ ] Modular folder structure (config, controllers, middleware, models, routes)

### ✅ Frontend Functionality
- [ ] Register page with form validation
- [ ] Login page with form validation
- [ ] Customer management page with CRUD UI
- [ ] React Router for navigation
- [ ] Tailwind CSS styling (responsive)
- [ ] Axios for API integration
- [ ] Auth context for state management
- [ ] Protected routes on frontend
- [ ] Loading states and error handling

### ✅ Video Recording
- [ ] Screen recording demonstrating:
  - [ ] User registration
  - [ ] User login
  - [ ] Creating customers
  - [ ] Viewing customer list
  - [ ] Editing customer details
  - [ ] Deleting customers
  - [ ] Search/filter functionality
  - [ ] Responsive design (mobile/desktop)
  - [ ] Error handling (validation errors, API errors)

### ✅ Code Quality
- [ ] Consistent code formatting
- [ ] No console errors in browser
- [ ] No linting errors
- [ ] Environment variables properly configured
- [ ] No hardcoded secrets in code

---

## Common Issues & Solutions

### MongoDB Connection Failed
- Ensure MongoDB is running locally or use MongoDB Atlas
- Check `MONGODB_URI` in `.env`
- For Atlas: whitelist IP address (0.0.0.0/0 for development)

### CORS Errors
- Verify `CLIENT_URL` in server `.env` matches frontend URL
- Check that frontend is making requests to correct backend URL

### JWT Token Issues
- Ensure `JWT_SECRET` is set in server `.env`
- Token expires after `JWT_EXPIRE` (default 30 days)

### Frontend Not Loading Data
- Check browser console for errors
- Verify backend is running on port 5000
- Check Vite proxy configuration in `vite.config.js`

---

## License

This project is for educational purposes as part of the MERN Integration Assignment.