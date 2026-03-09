import { Link } from 'react-router-dom'
import { FiUser, FiSun, FiMoon } from 'react-icons/fi'

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 shadow-md p-4 flex justify-between items-center transition-colors duration-300 ${
      darkMode 
        ? 'bg-gray-800 text-white'  // Dark mode styles
        : 'bg-white text-gray-800'   // Light mode styles
    }`}>
      <div className="text-xl font-bold">
        EXAM SEATING ARRANGEMENT
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-full ${
            darkMode 
              ? 'bg-gray-700 text-yellow-300 hover:bg-gray-600' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
        </button>
        <Link 
         to="/profile" 
        className={`p-2 rounded-full ${
         darkMode 
        ? 'bg-gray-700 text-white hover:bg-gray-600' 
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
       }`}
>
  <FiUser className="w-5 h-5" />
</Link>
      </div>
    </nav>
  )
}

export default Navbar