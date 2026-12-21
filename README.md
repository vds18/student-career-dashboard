# Student Career Exploration Dashboard

A full-stack web application designed to help students manage their academic information, explore career opportunities, and identify the skills required to achieve their career goals.

The platform provides an interactive dashboard where students can manage student records, explore different career paths, and access skill development roadmaps through a responsive interface.

## Live Demo

- **Frontend:** https://student-career-dashboard-red.vercel.app/
- **Backend API:** https://student-career-dashboard-xp8k.onrender.com
- **GitHub Repository:** https://github.com/vds18/student-career-dashboard

## Features

### 1. Dashboard
- Overview of student records.
- Displays important student statistics.
- Interactive dashboard interface.

### 2. Student Management
- Add new student records.
- View all registered students.
- Edit existing student information.
- Delete student records.
- Store student name, class, stream, and areas of interest.

### 3. Search and Filtering
- Search students by name.
- Filter students by class.
- Filter students by stream.
- Easily manage and locate student records.

### 4. Career Explorer
- Explore different career opportunities.
- Discover career paths based on academic interests.
- Understand possible career directions.

### 5. Skill Roadmap
- Explore skills required for different career paths.
- Access structured learning roadmaps.
- Understand the skills needed for career development.

### 6. Authentication
- User registration and login.
- JWT-based authentication.
- Protected API routes.
- Token-based authorization.

### 7. Responsive Design
- Responsive user interface.
- Optimized for desktop, tablet, and mobile devices.
- Easy navigation and user-friendly layout.

## Technology Stack

### Frontend
- React.js – Building interactive user interfaces.
- Vite – Frontend development and build tool.
- Tailwind CSS – Styling and responsive layouts.
- React Router DOM – Client-side navigation.
- Axios – API communication.
- Lucide React – Icons.
- Recharts – Data visualization.

### Backend
- Node.js – JavaScript runtime environment.
- Express.js – Backend framework and REST API development.
- MongoDB Atlas – Cloud database.
- Mongoose – MongoDB object modelling.
- JSON Web Token (JWT) – Authentication and authorization.

### Tools and Deployment
- Visual Studio Code
- Git and GitHub
- Postman
- Vercel – Frontend deployment.
- Render – Backend deployment.
- MongoDB Atlas – Database hosting.

## Project Structure

```text
student-career-dashboard/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── public/
│   ├── services/
│   ├── src/
│   ├── .env
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── postman/
│
└── README.md
```

## Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/vds18/student-career-dashboard.git
```

Navigate to the project directory:

```bash
cd student-career-dashboard
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The backend server will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## API Documentation

Base URL:

```text
/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Student APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Add a new student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| GET | `/api/students/search` | Search students |
| GET | `/api/students/filter` | Filter student records |
| GET | `/api/students/stats` | Retrieve student statistics |
| PUT | `/api/students/:id` | Update student information |
| DELETE | `/api/students/:id` | Delete a student |

**Note:** Student API routes require JWT authentication.

## Student