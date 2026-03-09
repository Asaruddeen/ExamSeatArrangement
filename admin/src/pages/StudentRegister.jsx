import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = 'http://localhost:5056/api/students';

const StudentRegister = () => {
  const { darkMode } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    year: '',
    registerNumber: ''
  });
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!formData.name.trim() || !formData.department || !formData.year || !formData.registerNumber.trim()) {
      toast.error('Please fill all required fields', {
        position: "top-center",
        theme: darkMode ? "dark" : "light",
      });
      return;
    }

    try {
      setLoading(true);
      setIsSuccess(false);
      
      // Format register number to uppercase
      const payload = {
        ...formData,
        registerNumber: formData.registerNumber.toUpperCase().trim(),
        name: formData.name.trim()
      };

      const { data } = await axios.post(API_BASE_URL, payload);
      
      // Show success toast
      toast.success('Student registered successfully!', {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: darkMode ? "dark" : "light",
      });

      // Set success state and reset form
      setIsSuccess(true);
      setFormData({
        name: '',
        department: '',
        year: '',
        registerNumber: ''
      });

    } catch (err) {
      console.error('Registration error:', err);
      toast.error(err.response?.data?.message || 'Failed to register student', {
        position: "top-center",
        theme: darkMode ? "dark" : "light",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`pt-16 min-h-screen p-6 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-md mx-auto p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Student Registration</h2>
        
        {/* Success message banner */}
        {isSuccess && (
          <div className={`mb-4 p-3 rounded-md text-center ${
            darkMode ? 'bg-green-800 text-green-100' : 'bg-green-100 text-green-800'
          }`}>
            <svg 
              className="w-5 h-5 inline mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M5 13l4 4L19 7" 
              />
            </svg>
            Student registered successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Student Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
              required
              placeholder="Enter full name"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Department *
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
              required
            >
              <option value="">Select Department</option>
              <option value="BCA">BCA</option>
              <option value="BCOM">BCOM</option>
              <option value="BSC">BSC</option>
              <option value="BA">BA</option>
              <option value="BBA">BBA</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Year *
            </label>
            <select
              name="year"
              value={formData.year}
              onChange={handleInputChange}
              className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
              required
            >
              <option value="">Select Year</option>
              <option value="1st Year">First Year</option>
              <option value="2nd Year">Second Year</option>
              <option value="3rd Year">Third Year</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Register Number *
            </label>
            <input
              type="text"
              name="registerNumber"
              value={formData.registerNumber}
              onChange={handleInputChange}
              className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
              required
              placeholder="e.g. BCA001"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md text-white flex items-center justify-center ${
              loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Registering...
              </>
            ) : (
              'Register Student'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentRegister;