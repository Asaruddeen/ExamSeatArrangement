const SearchBox = ({ onSearch }) => {
    const [regNumber, setRegNumber] = useState('')
  
    const handleSubmit = (e) => {
      e.preventDefault()
      onSearch(regNumber)
    }
  
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">SEARCH SEATING</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="regNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Enter Your Register Number
            </label>
            <input
              type="text"
              id="regNumber"
              value={regNumber}
              onChange={(e) => setRegNumber(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="e.g., 2023BCA001"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
          >
            Search
          </button>
        </form>
      </div>
    )
  }
  
  export default SearchBox