import { useState, useEffect } from 'react';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import DownloadButton from '../components/common/DownloadButton';


const DepartmentConfig = () => {
  const { darkMode } = useTheme();
  const [departments, setDepartments] = useState([]);
  const [newDepartment, setNewDepartment] = useState({ dep_name: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch departments
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('http://localhost:5056/api/departments');
        
        if (data.success && Array.isArray(data.data)) {
          setDepartments(data.data);
        } else {
          throw new Error('Invalid data format');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load departments');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Add department
  const handleAddDepartment = async () => {
    if (!newDepartment.dep_name.trim()) {
      setError('Department name is required');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const { data } = await axios.post('http://localhost:5056/api/departments', {
        dep_name: newDepartment.dep_name.trim().toUpperCase()
      });

      if (data.success) {
        setDepartments([...departments, data.data]);
        setNewDepartment({ dep_name: '' });
        setSuccess(data.message);
        setTimeout(() => setSuccess(null), 3000);
      } else {
        throw new Error(data.message || 'Operation failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to add department');
    } finally {
      setLoading(false);
    }
  };

  // Delete department
  const handleDeleteDepartment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this department?')) {
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.delete(`http://localhost:5056/api/departments/${id}`);

      if (data.success) {
        setDepartments(departments.filter(dept => dept._id !== id));
        setSuccess(data.message);
        setTimeout(() => setSuccess(null), 3000);
      } else {
        throw new Error(data.message || 'Operation failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete department');
    } finally {
      setLoading(false);
    }
  };

  // Export to CSV
  const handleDownload = () => {
    const headers = ['ID', 'Department Name', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...departments.map(dept => 
        `"${dept._id}","${dept.dep_name}","${new Date(dept.createdAt).toLocaleString()}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'departments.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`pt-16 min-h-screen p-6 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-center mb-2">
           Pachaiyappa's College
        </h1>
        <h2 className="text-xl font-semibold text-center mb-6">
          Department Configuration
        </h2>

        {/* Status messages */}
        {error && (
          <div className={`mb-4 p-4 rounded-md ${darkMode ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-700'}`}>
            {error}
          </div>
        )}
        {success && (
          <div className={`mb-4 p-4 rounded-md ${darkMode ? 'bg-green-900 text-green-100' : 'bg-green-100 text-green-700'}`}>
            {success}
          </div>
        )}

        {/* Controls */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm">
            Total Departments: {departments.length}
          </div>
          <DownloadButton onClick={handleDownload} />
        </div>

        {/* Department Table */}
        <div className={`rounded-lg shadow overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {loading ? (
            <div className="p-4 text-center">Loading departments...</div>
          ) : departments.length === 0 ? (
            <div className="p-4 text-center">No departments found</div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-100'}>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Department Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Created At
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dept) => (
                  <tr key={dept._id} className={darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {dept.dep_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(dept.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleDeleteDepartment(dept._id)}
                        disabled={loading}
                        className={`px-3 py-1 rounded-md ${darkMode ? 'bg-red-600 hover:bg-red-700' : 'bg-red-100 hover:bg-red-200'} text-white`}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Add Department Form */}
        <div className={`mt-8 p-6 rounded-lg shadow ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-lg font-medium mb-4 text-center">
            Add New Department
          </h3>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <input
                type="text"
                placeholder="Enter department name"
                value={newDepartment.dep_name}
                onChange={(e) => setNewDepartment({ dep_name: e.target.value })}
                className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
                disabled={loading}
              />
            </div>
            <button
              onClick={handleAddDepartment}
              disabled={loading || !newDepartment.dep_name.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Department'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentConfig;