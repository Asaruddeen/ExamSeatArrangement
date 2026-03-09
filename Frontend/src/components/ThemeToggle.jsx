const ThemeToggle = ({ darkMode, setDarkMode }) => {
    return (
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    )
  }
  
  export default ThemeToggle