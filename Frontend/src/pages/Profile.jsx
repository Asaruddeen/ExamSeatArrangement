import { useState } from 'react';
import axios from 'axios';
import collegeBg from '../assets/college-bg.jpg';

const Profile = ({ darkMode }) => {
  const [regNumber, setRegNumber] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchStudentData = async (regNumber) => {
    setIsLoading(true);
    setError('');
    setStudentData(null);
    
    try {
      const { data } = await axios.get(
        `http://localhost:5056/api/seat-allocation/student-seat/${regNumber}`,
        {
          timeout: 5000 // 5 second timeout
        }
      );
      
      if (data.success) {
        setStudentData(data.data);
      } else {
        setError(data.message || 'Seat details not found');
      }
    } catch (err) {
      if (err.response) {
        // Handle different HTTP status codes
        if (err.response.status === 404) {
          setError('Student record not found');
        } else if (err.response.status === 401) {
          setError('Unauthorized access');
        } else {
          setError(`Server error: ${err.response.status}`);
        }
      } else if (err.request) {
        // The request was made but no response was received
        setError('No response from server. Check your connection.');
      } else {
        // Something happened in setting up the request
        setError('Request setup error: ' + err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (regNumber.trim()) {
      fetchStudentData(regNumber.trim());
    }
  };

  return (
    <div className={`pt-16 min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Background Image Section */}
      <div className="relative min-h-[40vh] flex items-center justify-center bg-cover bg-center"
           style={{ backgroundImage: `url(${collegeBg})` }}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 text-center text-white p-6 max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Pachaiyappa's College</h1>
          <p className="text-xl">Poonamallee High Rd, Shenoy Nagar, Chetpet, Chennai, Tamil Nadu 600030</p>
        </div>
      </div>
      
      {/* Search Section */}
      <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6">
        <div className={`w-full max-w-md rounded-lg shadow-lg p-6 ${
          darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          
          <h2 className={`text-2xl font-bold mb-6 text-center ${
            darkMode ? 'text-white' : 'text-gray-800'}`}>
            EXAM SEAT FINDER
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="regNumber" className={`block text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Register Number
              </label>
              <input
                type="text"
                id="regNumber"
                value={regNumber}
                onChange={(e) => setRegNumber(e.target.value.toUpperCase())}
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'}`}
                placeholder="e.g., TU1001"
                required
                autoComplete="off"
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition ${
                isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" 
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" 
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </>
              ) : 'Find My Seat'}
            </button>
          </form>

          {error && (
            <div className={`mt-4 p-3 rounded-md ${
              darkMode ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-700'}`}>
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* Student Details Card */}
        {studentData && (
          <div className={`w-full max-w-md mt-8 rounded-lg shadow-lg p-6 ${
            darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            
            <h3 className={`text-xl font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-800'}`}>
              Examination Seat Details
            </h3>
            
            <div className="space-y-3">
              <DetailItem label="Student Name" value={studentData.studentName} darkMode={darkMode} />
              <DetailItem label="Register Number" value={studentData.regNumber} darkMode={darkMode} />
              <DetailItem label="Department" value={studentData.department} darkMode={darkMode} />
              <DetailItem label="Exam Name" value={studentData.examName} darkMode={darkMode} />
              <DetailItem label="Exam Date" value={studentData.examDate} darkMode={darkMode} />
              <DetailItem label="Hall Number" value={`Room ${studentData.hallNumber}`} darkMode={darkMode} />
              <DetailItem label="Bench Number" value={studentData.benchId} darkMode={darkMode} />
              <DetailItem label="Seat Number" value={studentData.seatNumber} darkMode={darkMode} />
              <DetailItem label="Floor" value={studentData.floor} darkMode={darkMode} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const DetailItem = ({ label, value, darkMode }) => (
  <div className="flex justify-between py-2 border-b last:border-b-0 last:pb-0 
                  border-gray-200 dark:border-gray-700">
    <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
      {label}:
    </span>
    <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {value || 'N/A'}
    </span>
  </div>
);

export default Profile;