# Prompt for Full Stack MERN Integration Assignment (CRM Application)

You are tasked with building a full-stack Customer Relationship Management (CRM) application using the MERN stack (MongoDB, Express.js, React.js, Node.js) based on the exact specifications provided below.

---

## 1. Project Specifications & Requirements

### A. Backend Requirements (Node.js + Express.js + MongoDB)

1. **User Authentication API:**
   - RESTful endpoints for User Registration, Login, and fetching User Data.
   - Secure password hashing using `bcryptjs`.
   - Token-based authentication using `jsonwebtoken` (JWT).

2. **CRM Data CRUD API:**
   - Create, Read (Fetch all), Update, and Delete endpoints for managing Customer/CRM data.

3. **Validation & Error Handling Middleware:**
   - Request input validation middleware.
   - Comprehensive error handling with proper HTTP status codes (e.g., 400, 401, 404, 500) and clear error messages.

4. **Database Connectivity:**
   - Establish a MongoDB connection using `mongoose`.
   - Define Mongoose schemas/models for User and Customer/CRM data.

5. **Modular Folder Architecture:**
   - Strictly separate Controllers, Models, Routes, Middleware, and Database Config.

---

### B. Frontend Requirements (React.js + Tailwind CSS)

1. **User Interface & Navigation:**
   - Built using React Components and Vite.
   - Styled using Tailwind CSS with responsive layout support.
   - Pages & Routes configured using `react-router-dom`:
     - `/register` - User Registration Page
     - `/login` - User Login Page
     - `/` or `/customers` - Customer Data Management Page (CRUD UI)

2. **API Integration & State Handling:**
   - Make API calls using `axios` to connect with backend endpoints.
   - Proper form input validation and user-friendly error handling/alerts on the frontend.

---

## 2. Recommended Folder Structure

Ensure your project follows this modular layout:

```text
crm-project/
├── client/                     # React Frontend (Vite + Tailwind CSS)
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       │   ├── Register.jsx
│       │   ├── Login.jsx
│       │   └── Userdata.jsx
│       ├── App.jsx
│       └── index.jsx
└── server/                     # Node.js / Express Backend
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── UserController.js
    ├── middleware/
    │   └── Auth.js
    ├── models/
    │   └── UserModel.js
    ├── routes/
    │   └── UserRoutes.js
    ├── .env
    ├── app.js
    └── package.json
3. Setup Commands & Dependencies
Backend Setup:
mkdir server && cd server
npm init -y
npm i express dotenv cors mongoose bcryptjs jsonwebtoken
npm i -D nodemon
Script in package.json: "dev": "nodemon app.js"
Frontend Setup:
npm create vite@latest client
cd client
npm install tailwindcss @tailwindcss/vite
npm i axios react-router-dom
4. Evaluation Rubric & Mark Allocation (Total 10 Marks)
Ensure all criteria are fully met to get full marks:
Backend Authentication & CRUD (1 Mark): All CRUD endpoints active; password hashing and JWT token generation functioning correctly.
Database Connectivity (1 Mark): MongoDB connected successfully with Mongoose models and schemas defined.
Backend Middleware & Error Handling (1 Mark): Input validation middleware active with proper error status codes/responses.
Backend Modular Structure (1 Mark): Clean separation of routes, controllers, middleware, and config.
Frontend Folder Structure (1 Mark): Well-organized components/, pages/, and routes/.
UI Design & Styling (1 Mark): Styled cleanly using Tailwind CSS with a responsive design.
Frontend CRUD & Authentication (1 Mark): Functional forms for Register, Login, and Customer Data management.
Frontend Validation (1 Mark): Form validation handled properly using React components.
Video Submission (1 Mark): Screen recording demonstrating full application functionality.
GitHub Usage (1 Mark): Repository created with meaningful commit history and a complete README.md.
```
