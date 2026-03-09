import { useState } from 'react';

const ConfigurationForm = ({ onGenerate, loading, darkMode }) => {
  const [formData, setFormData] = useState({
    departments: [],
    year: '1st Year',
    floor: 'Ground Floor',
    randomWise: true,
    orderWise: false,
    examName: '',
    examDate: '',
    numHalls: 1
  });

  const departmentOptions = ['BCA', 'BSC', 'BCOM', 'BA', 'BBA'];
  const yearOptions = ['1st Year', '2nd Year', '3rd Year'];
  const floorOptions = ['Ground Floor', 'First Floor', 'Second Floor', 'Third Floor'];

  const toggleDepartment = (dept) => {
    setFormData(prev => ({
      ...prev,
      departments: prev.departments.includes(dept)
        ? prev.departments.filter(d => d !== dept)
        : [...prev.departments, dept]
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked,
      ...(name === 'orderWise' && { randomWise: !checked }),
      ...(name === 'randomWise' && { orderWise: !checked })
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.departments.length === 0) {
      alert('Please select at least one department');
      return;
    }
    if (!formData.examName || !formData.examDate) {
      alert('Please enter exam details');
      return;
    }
    onGenerate(formData);
  };

  return (
    <div className={`p-6 rounded-lg shadow ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Department Selection */}
        <div>
          <label className={`block font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
            Departments *
          </label>
          <div className="flex flex-wrap gap-2">
            {departmentOptions.map(dept => (
              <button
                type="button"
                key={dept}
                onClick={() => toggleDepartment(dept)}
                className={`px-3 py-1 rounded-md text-sm ${
                  formData.departments.includes(dept)
                    ? 'bg-blue-600 text-white'
                    : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-800'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Year Selection */}
        <div>
          <label className={`block font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
            Year *
          </label>
          <select
            name="year"
            value={formData.year}
            onChange={handleInputChange}
            className={`w-full p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'
            }`}
            required
          >
            {yearOptions.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        {/* Floor Selection */}
        <div>
          <label className={`block font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
            Floor *
          </label>
          <select
            name="floor"
            value={formData.floor}
            onChange={handleInputChange}
            className={`w-full p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'
            }`}
            required
          >
            {floorOptions.map(floor => (
              <option key={floor} value={floor}>{floor}</option>
            ))}
          </select>
        </div>

        {/* Seating Options */}
        <div className="space-y-2">
          <label className={`block font-medium ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
            Arrangement *
          </label>
          <div className="flex items-center">
            <input
              type="checkbox"
              name="randomWise"
              checked={formData.randomWise}
              onChange={handleCheckboxChange}
              className={`mr-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
            />
            <span className={darkMode ? 'text-gray-300' : 'text-gray-800'}>Random-wise (Mix departments)</span>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              name="orderWise"
              checked={formData.orderWise}
              onChange={handleCheckboxChange}
              className={`mr-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
            />
            <span className={darkMode ? 'text-gray-300' : 'text-gray-800'}>Order-wise (Group by department)</span>
          </div>
        </div>

        {/* Number of Rooms */}
        <div>
          <label className={`block font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
            Number of Rooms
          </label>
          <input
            type="number"
            name="numHalls"
            min="1"
            value={formData.numHalls}
            onChange={handleInputChange}
            className={`w-full p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'
            }`}
            required
          />
        </div>

        {/* Exam Details */}
        <div>
          <label className={`block font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
            Exam Details *
          </label>
          <input
            type="text"
            name="examName"
            value={formData.examName}
            onChange={handleInputChange}
            placeholder="Exam Name"
            className={`w-full p-2 rounded-md border mb-2 ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'
            }`}
            required
          />
          <input
            type="date"
            name="examDate"
            value={formData.examDate}
            onChange={handleInputChange}
            className={`w-full p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'
            }`}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 ${
            darkMode ? 'hover:bg-blue-700' : 'hover:bg-blue-500'
          }`}
        >
          {loading ? 'Generating...' : 'Generate Seating'}
        </button>
      </form>
    </div>
  );
};

export default ConfigurationForm;