import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useState, useEffect } from 'react';
import {
  HomeIcon,
  BuildingOffice2Icon,
  UserGroupIcon,
  AcademicCapIcon,
  CalendarIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { darkMode } = useTheme();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close menus on route change
  useEffect(() => {
    setSidebarOpen(false);
    setShowDropdown(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/', icon: <HomeIcon className="h-5 w-5" /> },
    { name: 'Room Management', path: '/room-management', icon: <BuildingOffice2Icon className="h-5 w-5" /> },
    { name: 'Seat Allocation', path: '/seat-allocation', icon: <UserGroupIcon className="h-5 w-5" /> },
    { name: 'Department Config', path: '/department-config', icon: <AcademicCapIcon className="h-5 w-5" /> },
    { name: 'Exam Schedule', path: '/exam-schedule', icon: <CalendarIcon className="h-5 w-5" /> },
    { name: 'Student Register', path: '/student-register', icon: <CalendarIcon className="h-5 w-5" /> },
    { name: 'Student Management', path: '/student-management', icon: <CalendarIcon className="h-5 w-5" /> }
  ];

  const closeAllMenus = () => {
    setSidebarOpen(false);
    setShowDropdown(false);
  };

  return (
    <>
      {/* Backdrop for sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-40"
          onClick={closeAllMenus}
        />
      )}

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-30 shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Left - Logo and toggle */}
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-md text-gray-700 dark:text-gray-300"
                aria-label="Toggle sidebar"
              >
                {sidebarOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
              </button>
              <span className={`ml-2 text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                EXAM SEATING ARRANGEMENT
              </span>
            </div>

            {/* Right - Theme + User */}
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center rounded-full focus:outline-none"
                >
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-5 w-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </button>

                {showDropdown && (
                  <div className={`absolute right-0 mt-2 w-48 py-1 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'}`}>
                    {currentUser ? (
                      <button
                        onClick={() => {
                          logout();
                          closeAllMenus();
                        }}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
                      >
                        Sign out
                      </button>
                    ) : (
                      <Link
                        to="/login"
                        onClick={closeAllMenus}
                        className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
                      >
                        Sign in
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-40 w-64 pt-16 transition-transform duration-200 ease-in-out transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} border-r ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
      >
        <nav className="px-4 py-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeAllMenus}
              className={`flex items-center p-2 rounded-lg ${
                location.pathname === link.path
                  ? darkMode
                    ? 'bg-gray-700 text-white'
                    : 'bg-gray-100 text-gray-900'
                  : darkMode
                  ? 'hover:bg-gray-700'
                  : 'hover:bg-gray-100'
              }`}
            >
              {link.icon}
              <span className="ml-3">{link.name}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Navbar;