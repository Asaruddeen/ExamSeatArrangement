import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RoomManagement from './pages/RoomManagement';
import SeatAllocation from './pages/SeatAllocation';
import DepartmentConfig from './pages/DepartmentConfig';
import ExamSchedule from './pages/ExamSchedule';
import StudentRegister from './pages/StudentRegister';
import StudentManagement from './pages/StudentManagement'; // Add this import
import Login from './components/Auth/Login';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import { UserIcon } from '@heroicons/react/24/outline';
import ErrorBoundary from './components/error-handling/ErrorBoundary'; // Import the ErrorBoundary

function App() {
  const { currentUser } = React.useContext(AuthContext);

  return (
    <Router>
      <ErrorBoundary> {/* Wrap entire app in ErrorBoundary */}
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary> {/* Optional: Additional boundary for this route */}
                      <Home />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/room-management"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <RoomManagement />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/seat-allocation"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <SeatAllocation />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/department-config"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <DepartmentConfig />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/exam-schedule"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <ExamSchedule />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student-register"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <StudentRegister />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student-management"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <StudentManagement />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </ErrorBoundary>
    </Router>
  );
}

export default App;