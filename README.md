# Exam Seat Arrangement System

A comprehensive full-stack application for managing exam seating arrangements, developed for **Pachaiyappa's College**, Chennai.

## 📋 Project Overview

The Exam Seat Arrangement System is a comprehensive solution designed to:
- Manage room and seat allocation for examinations
- Register and manage students by department and year
- Configure exam schedules
- Generate automated seating arrangements
- Download reports and allocations

## 📁 Project Structure

```
ExamSeatArrangement/
├── Frontend/                 # Student Frontend (React + TypeScript)
│   ├── src/
│   │   ├── pages/           # Student pages (Home, Profile)
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React context (Auth, Theme, Exam)
│   │   ├── api/             # API calls
│   │   └── utils/           # Utility functions
│   └── package.json
│
├── admin/                    # Admin Dashboard (React + TypeScript)
│   ├── src/
│   │   ├── pages/           # Admin pages (Room Management, Seat Allocation, etc.)
│   │   ├── components/      # Admin components
│   │   ├── context/         # React context
│   │   └── utils/           # Utility functions
│   └── package.json
│
└── backend/                  # Node.js + Express API
    ├── models/              # MongoDB schemas (Student, Room, Department, etc.)
    ├── controllers/         # Business logic controllers
    ├── routes/              # API routes
    ├── middleware/          # Custom middleware (Auth, Error handling)
    ├── services/            # Business services
    ├── config/              # Configuration files
    ├── utils/               # Utility functions
    ├── mocks/               # Mock data
    └── package.json
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **Axios** for API calls
- **React Router** for navigation
- **React Toastify** for notifications

### Admin Dashboard
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **Heroicons** for icons
- **XLSX** for Excel export

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Helmet** for security
- **Express Rate Limiting** for API protection
- **Express Mongo Sanitize** for NoSQL injection prevention

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account or local MongoDB instance

### 1. Clone the Repository
```bash
cd /home/asar7741/ExamSeatArrangement
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
PORT=5056
FRONTEND_URL=http://localhost:5174
NODE_ENV=development
```

Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5056`

### 3. Frontend Setup (Student)

```bash
cd Frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Admin Dashboard Setup

```bash
cd admin
npm install
npm run dev
```

The admin dashboard will run on `http://localhost:5174`

## 🚀 Features

### Student Dashboard
- ✅ View exam seating arrangements
- ✅ Check exam schedule by department
- ✅ Search for seat allocation details
- ✅ Dark mode support

### Admin Dashboard
- ✅ **Room Management** - Add, edit, delete exam rooms
- ✅ **Seat Allocation** - Generate automated seating arrangements
- ✅ **Department Configuration** - Manage departments
- ✅ **Exam Schedule** - Create and manage examination schedules
- ✅ **Student Registration** - Register new students
- ✅ **Student Management** - View, edit, delete student records
- ✅ Download reports in Excel format

### Backend API
- ✅ RESTful API endpoints
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ MongoDB database integration
- ✅ Error handling middleware
- ✅ Rate limiting
- ✅ CORS configuration

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `DELETE /api/departments/:id` - Delete department

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Register student
- `DELETE /api/students/:id` - Delete student

### Rooms
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Add room
- `DELETE /api/rooms/:id` - Delete room

### Exam Schedules
- `GET /api/exam-schedules` - Get exam schedules
- `POST /api/exam-schedules` - Create schedule
- `PUT /api/exam-schedules/:id` - Update schedule
- `DELETE /api/exam-schedules/:id` - Delete schedule

### Seat Allocation
- `POST /api/seat-allocation/generate` - Generate seating arrangement
- `GET /api/seat-allocation` - Get saved allocations
- `POST /api/seat-allocation/publish` - Publish allocation
- `DELETE /api/seat-allocation/:id` - Delete allocation

## 🐛 Troubleshooting

### Backend Connection Error
If you see `ENOTFOUND _mongodb._tcp.cluster0.xytpen6.mongodb.net`:

1. **Check internet connection**
   ```bash
   ping 8.8.8.8
   ```

2. **Verify MongoDB Atlas cluster is running**
   - Go to [MongoDB Atlas](https://cloud.mongodb.com)
   - Ensure your cluster is active

3. **Update IP whitelist**
   - In MongoDB Atlas: Security → Network Access
   - Add your current IP or `0.0.0.0/0` (not recommended for production)

4. **Verify MONGO_URI** in `.env` file is correct

### Port Already in Use
If a port is already in use, you can change it in:
- Backend: Update `PORT` in `.env`
- Frontend: Update port in `vite.config.ts`
- Admin: Update port in `vite.config.ts`

## 📝 Environment Variables

### Backend (.env)
```env
MONGO_URI=              # MongoDB connection string
PORT=5056               # Server port
FRONTEND_URL=           # Frontend URL for CORS
NODE_ENV=development    # Environment (development/production)
```

### Frontend & Admin
Update API URLs in configuration files to match your backend URL.

## 🔒 Security Features

- ✅ JWT authentication
- ✅ Password hashing
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ NoSQL injection prevention
- ✅ Security headers with Helmet
- ✅ Input validation and sanitization

## 📖 Development Guidelines

### Running All Services

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
```

**Terminal 3 - Admin:**
```bash
cd admin
npm run dev
```

### Build for Production

**Frontend:**
```bash
cd Frontend
npm run build
```

**Admin:**
```bash
cd admin
npm run build
```

**Backend:**
```bash
cd backend
# Build configuration if needed
npm start
```

## 👥 User Roles

| Role | Access |
|------|--------|
| Admin | Full access to all features |
| Student | View exam details and seat allocation |
| Guest | View-only access to exam schedule |

## 📞 Contact & Support

For issues or questions, please contact the development team.

## 📄 License

This project is developed for educational purposes at Pachaiyappa's College, Chennai.

---

**Last Updated:** March 9, 2026
**Institution:** Pachaiyappa's College
**Location:** Poonamallee High Rd, Shenoy Nagar, Chetpet, Chennai, Tamil Nadu 600030
