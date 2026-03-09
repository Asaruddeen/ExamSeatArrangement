import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import DownloadButton from '../components/common/DownloadButton';
import axios from 'axios';
import { toast } from 'react-toastify';
import ThemeToggle from '../components/ThemeToggle';

const API_BASE_URL = 'http://localhost:5056/api/exam-schedules';

const ExamSchedule = () => {
  const { darkMode } = useTheme();
  const [schedules, setSchedules] = useState([]);
  const [newSchedule, setNewSchedule] = useState({
    year: '',
    department: '',
    date: '',
    subjectTitle: '',
    subjectCode: '',
    session: 'FN'
  });
  const [filterYear, setFilterYear] = useState('All');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [loading, setLoading] = useState({
    fetch: true,
    add: false,
    delete: false,
    save: false,
    publish: false
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch schedules with filters
  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        const params = new URLSearchParams();
        if (filterYear !== 'All') params.append('year', filterYear);
        if (filterDepartment !== 'All') params.append('department', filterDepartment);
        
        const { data } = await axios.get(`${API_BASE_URL}?${params.toString()}`);
        setSchedules(data);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load schedules');
      } finally {
        setLoading(prev => ({ ...prev, fetch: false }));
      }
    };
    
    fetchSchedules();
  }, [filterYear, filterDepartment]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSchedule(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add new schedule
  const handleAddSchedule = async (e) => {
    e.preventDefault();
    
    if (!newSchedule.year || !newSchedule.department || !newSchedule.date || 
        !newSchedule.subjectTitle || !newSchedule.subjectCode) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      setLoading(prev => ({ ...prev, add: true }));
      
      if (editingId) {
        // Update existing schedule
        const { data } = await axios.put(`${API_BASE_URL}/${editingId}`, newSchedule);
        setSchedules(prev => prev.map(s => s._id === editingId ? data : s));
        toast.success('Schedule updated successfully!');
        setEditingId(null);
      } else {
        // Add new schedule
        const { data } = await axios.post(API_BASE_URL, newSchedule);
        setSchedules(prev => [...prev, data]);
        toast.success('Schedule added successfully!');
      }
      
      // Reset form
      setNewSchedule({
        year: '',
        department: '',
        date: '',
        subjectTitle: '',
        subjectCode: '',
        session: 'FN'
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save schedule');
    } finally {
      setLoading(prev => ({ ...prev, add: false }));
    }
  };

  // Edit schedule
  const handleEditSchedule = (schedule) => {
    setNewSchedule({
      year: schedule.year,
      department: schedule.department,
      date: schedule.date.split('T')[0], // Format date for input
      subjectTitle: schedule.subjectTitle,
      subjectCode: schedule.subjectCode,
      session: schedule.session
    });
    setEditingId(schedule._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete schedule
  const handleDeleteSchedule = async (id) => {
    if (!window.confirm('Are you sure you want to delete this schedule?')) return;

    try {
      setLoading(prev => ({ ...prev, delete: true }));
      await axios.delete(`${API_BASE_URL}/${id}`);
      
      setSchedules(prev => prev.filter(schedule => schedule._id !== id));
      toast.success('Schedule deleted successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete schedule');
    } finally {
      setLoading(prev => ({ ...prev, delete: false }));
    }
  };

  // Save all schedules
  const handleSaveAll = async () => {
    try {
      setLoading(prev => ({ ...prev, save: true }));
      await axios.post(`${API_BASE_URL}/save-all`, { schedules });
      toast.success('All schedules saved successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save schedules');
    } finally {
      setLoading(prev => ({ ...prev, save: false }));
    }
  };

  // Publish schedules
  const handlePublish = async () => {
    try {
      setLoading(prev => ({ ...prev, publish: true }));
      await axios.post(`${API_BASE_URL}/publish`, { schedules });
      toast.success('Schedules published successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to publish schedules');
    } finally {
      setLoading(prev => ({ ...prev, publish: false }));
    }
  };

  // Export to CSV
  const handleDownload = () => {
    const headers = ['Year', 'Department', 'Date', 'Subject Title', 'Subject Code', 'Session'];
    const csvContent = [
      headers.join(','),
      ...schedules.map(schedule => 
        `"${schedule.year}","${schedule.department}","${new Date(schedule.date).toLocaleDateString()}","${schedule.subjectTitle}","${schedule.subjectCode}","${schedule.session}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'exam_schedules.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading.fetch) {
    return (
      <div className={`pt-16 min-h-screen flex items-center justify-center ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className={`mt-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Loading schedules...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`pt-16 min-h-screen p-6 transition-colors duration-200 ${
      darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto">
        {/* Header with theme toggle */}
        <div className="text-xl font-semibold text-center mb-6 ">
          <h1 className={`text-2xl font-bold ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Pachaiyappa's College 
          </h1>
        </div>

        <h2 className={`text-xl font-semibold text-center mb-6 ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Chief Examiner - Exam Schedule Management
        </h2>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap justify-between mb-6">
          <div className="flex space-x-2 mb-2">
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className={`rounded-md shadow-sm focus:ring-blue-500 p-2 ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="All">All Year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
            </select>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className={`rounded-md shadow-sm focus:ring-blue-500 p-2 ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="All">All Department</option>
              <option value="BCA">BCA</option>
              <option value="BSC">BSC</option>
              <option value="BCOM">BCOM</option>
              <option value="BA">BA</option>
              <option value="BBA">BBA</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleAddSchedule}
              disabled={loading.add}
              className={`px-4 py-2 rounded-md font-medium ${
                darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'
              } text-white ${loading.add ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {editingId ? (loading.add ? 'Updating...' : 'UPDATE SCHEDULE') : (loading.add ? 'Adding...' : 'ADD SCHEDULE')}
            </button>
            <DownloadButton onClick={handleDownload} />
          </div>
        </div>

        {/* Form Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <select
            name="year"
            value={newSchedule.year}
            onChange={handleInputChange}
            className={`p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
            }`}
            required
          >
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
          </select>

          <select
            name="department"
            value={newSchedule.department}
            onChange={handleInputChange}
            className={`p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
            }`}
            required
          >
            <option value="">Select Department</option>
            <option value="BCA">BCA</option>
            <option value="BSC">BSC</option>
            <option value="BCOM">BCOM</option>
            <option value="BA">BA</option>
            <option value="BBA">BBA</option>
          </select>

          <input
            type="date"
            name="date"
            value={newSchedule.date}
            onChange={handleInputChange}
            className={`p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
            }`}
            required
          />

          <input
            type="text"
            name="subjectTitle"
            placeholder="Subject Title"
            value={newSchedule.subjectTitle}
            onChange={handleInputChange}
            className={`p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
            }`}
            required
          />

          <input
            type="text"
            name="subjectCode"
            placeholder="Subject Code"
            value={newSchedule.subjectCode}
            onChange={handleInputChange}
            className={`p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
            }`}
            required
          />

          <select
            name="session"
            value={newSchedule.session}
            onChange={handleInputChange}
            className={`p-2 rounded-md border ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
            }`}
          >
            <option value="FN">FN (Forenoon)</option>
            <option value="AN">AN (Afternoon)</option>
          </select>
        </div>

        {/* Schedule Table */}
        <div className={`rounded-lg shadow overflow-auto ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        }`}>
          <table className="min-w-full divide-y">
            <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-100'}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}>Year</th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}>Department</th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}>Date</th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}>Subject Title</th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}>Subject Code</th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}>Session</th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}>Actions</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${
              darkMode ? 'divide-gray-700' : 'divide-gray-200'
            }`}>
              {schedules.length === 0 ? (
                <tr>
                  <td colSpan="7" className={`px-6 py-4 text-center ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    No schedules found. Please add a schedule.
                  </td>
                </tr>
              ) : (
                schedules.map((schedule) => (
                  <tr key={schedule._id} className={
                    darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                  }>
                    <td className={`px-6 py-4 whitespace-nowrap ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{schedule.year}</td>
                    <td className={`px-6 py-4 whitespace-nowrap ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{schedule.department}</td>
                    <td className={`px-6 py-4 whitespace-nowrap ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{new Date(schedule.date).toLocaleDateString()}</td>
                    <td className={`px-6 py-4 whitespace-nowrap ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{schedule.subjectTitle}</td>
                    <td className={`px-6 py-4 whitespace-nowrap ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{schedule.subjectCode}</td>
                    <td className={`px-6 py-4 whitespace-nowrap ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{schedule.session}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEditSchedule(schedule)}
                        className={`mr-3 ${
                          darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'
                        }`}
                        disabled={loading.delete}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteSchedule(schedule._id)}
                        className={
                          darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-800'
                        }
                        disabled={loading.delete}
                      >
                        {loading.delete ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExamSchedule;