import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import DownloadButton from '../common/DownloadButton';

const SeatingReport = ({ allocation, currentRoom, onRoomChange, onCreateNew, darkMode }) => {
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
  const [isPublished, setIsPublished] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Initialize published status from allocation data
  useEffect(() => {
    if (allocation?.published) {
      setIsPublished(true);
    }
  }, [allocation]);

  // Handle case when allocation is not loaded
  if (!allocation) {
    return (
      <div className={`p-6 rounded-lg shadow ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="text-center py-8">
          <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
            No seating arrangement data available
          </p>
          <button
            onClick={onCreateNew}
            className={`mt-4 px-4 py-2 rounded-md ${
              darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-500'
            } text-white`}
          >
            Create New Arrangement
          </button>
        </div>
      </div>
    );
  }

  // Get current room data with fallback
  const currentRoomData = allocation.rooms?.find(room => room.roomNumber === currentRoom) || { benches: [] };

  // Group benches into rows of 3 (3 horizontal benches per row)
  const groupedBenches = [];
  for (let i = 0; i < currentRoomData.benches.length; i += 3) {
    groupedBenches.push(currentRoomData.benches.slice(i, i + 3));
  }

  // Toggle between card and table view
  const toggleViewMode = () => {
    setViewMode(prev => prev === 'cards' ? 'table' : 'cards');
  };

  const handlePublish = async () => {
    if (!window.confirm('Are you sure you want to publish this seating arrangement? This will make it visible to students.')) {
      return;
    }

    try {
      setIsPublishing(true);
      const { data } = await axios.patch(
        `http://localhost:5056/api/seat-allocation/${allocation._id}/publish`,
        { published: true }
      );

      if (data.success) {
        setIsPublished(true);
        toast.success('Seating arrangement published successfully!', {
          theme: darkMode ? 'dark' : 'light'
        });
      }
    } catch (error) {
      console.error('Publish error:', error);
      toast.error(error.response?.data?.message || 'Failed to publish seating arrangement', {
        theme: darkMode ? 'dark' : 'light'
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const handleUnpublish = async () => {
    if (!window.confirm('Are you sure you want to unpublish this seating arrangement? Students will no longer be able to view it.')) {
      return;
    }

    try {
      setIsPublishing(true);
      const { data } = await axios.patch(
        `http://localhost:5056/api/seat-allocation/${allocation._id}/publish`,
        { published: false }
      );

      if (data.success) {
        setIsPublished(false);
        toast.success('Seating arrangement unpublished successfully!', {
          theme: darkMode ? 'dark' : 'light'
        });
      }
    } catch (error) {
      console.error('Unpublish error:', error);
      toast.error(error.response?.data?.message || 'Failed to unpublish seating arrangement', {
        theme: darkMode ? 'dark' : 'light'
      });
    } finally {
      setIsPublishing(false);
    }
  };

  // Export to CSV
  const handleDownload = () => {
    if (!allocation || !allocation.rooms) return;

    const headers = ['Room', 'Bench', 'Seat', 'Register Number', 'Student Name', 'Department', 'Exam Date'];
    
    const rows = [];
    allocation.rooms.forEach(room => {
      room.benches.forEach(bench => {
        if (bench.students && bench.students.length > 0) {
          bench.students.forEach(student => {
            rows.push([
              room.roomNumber,
              bench.benchId,
              student.seatNumber || 'N/A',
              student.registerNumber || 'N/A',
              student.studentName || 'N/A',
              student.department || 'N/A',
              new Date(allocation.examDate).toLocaleDateString()
            ]);
          });
        } else {
          // Add empty seat entries
          rows.push([
            room.roomNumber,
            bench.benchId,
            '1',
            'Empty',
            'Empty',
            'Empty',
            new Date(allocation.examDate).toLocaleDateString()
          ]);
          rows.push([
            room.roomNumber,
            bench.benchId,
            '2',
            'Empty',
            'Empty',
            'Empty',
            new Date(allocation.examDate).toLocaleDateString()
          ]);
        }
      });
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(item => `"${item}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `seating_arrangement_${allocation.examName || 'exam'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`p-6 rounded-lg shadow ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header with exam details and controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {allocation.examName || 'Untitled Exam'} - {new Date(allocation.examDate).toLocaleDateString()}
          </h2>
          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Room {currentRoom} of {allocation.rooms?.length || 1} | {allocation.year || 'No year specified'}
            {isPublished ? (
              <span className={`ml-2 px-2 py-1 rounded text-xs ${darkMode ? 'bg-green-700 text-green-100' : 'bg-green-100 text-green-800'}`}>
                Published
              </span>
            ) : (
              <span className={`ml-2 px-2 py-1 rounded text-xs ${darkMode ? 'bg-yellow-700 text-yellow-100' : 'bg-yellow-100 text-yellow-800'}`}>
                Draft
              </span>
            )}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={toggleViewMode}
            className={`px-3 py-1 rounded-md ${
              darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
            } ${darkMode ? 'text-white' : 'text-gray-800'}`}
          >
            {viewMode === 'cards' ? 'Show Table View' : 'Show Card View'}
          </button>
          <DownloadButton onClick={handleDownload} />
          <button
            onClick={onCreateNew}
            className={`px-3 py-1 rounded-md ${
              darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-500'
            } text-white`}
          >
            New Arrangement
          </button>
        </div>
      </div>

      {/* Room Navigation */}
      <div className="flex justify-center gap-2 mb-6">
        <button
          onClick={() => onRoomChange(currentRoom - 1)}
          disabled={currentRoom === 1}
          className={`px-3 py-1 rounded-md ${
            darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
          } ${darkMode ? 'text-white' : 'text-gray-800'} disabled:opacity-50`}
        >
          Previous Room
        </button>
        <button
          onClick={() => onRoomChange(currentRoom + 1)}
          disabled={currentRoom === allocation.rooms?.length}
          className={`px-3 py-1 rounded-md ${
            darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
          } ${darkMode ? 'text-white' : 'text-gray-800'} disabled:opacity-50`}
        >
          Next Room
        </button>
      </div>

      {/* Card View */}
      {viewMode === 'cards' && (
        <div className="space-y-4">
          {groupedBenches.map((benchGroup, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {benchGroup.map(bench => (
                <div 
                  key={bench.benchId} 
                  className={`border rounded-lg p-3 ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-white'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Bench {bench.benchId}
                    </h3>
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {allocation.examName}
                    </span>
                  </div>
                  
                  <div className="flex space-x-2">
                    {bench.students?.map((student, idx) => (
                      <div 
                        key={idx} 
                        className={`flex-1 p-2 rounded border ${
                          darkMode ? 'bg-gray-800 border-gray-600' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          Seat {student.seatNumber}
                        </div>
                        <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {student.registerNumber}
                        </div>
                        <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {student.studentName}
                        </div>
                        <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {student.department}
                        </div>
                      </div>
                    ))}
                    {/* Empty seat if only 1 student */}
                    {(!bench.students || bench.students.length < 2) && (
                      <div className={`flex-1 p-2 rounded border ${
                        darkMode ? 'bg-gray-800 border-gray-600' : 'bg-gray-50 border-gray-200'
                      }`}>
                        <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          Empty Seat
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className={`mt-2 text-xs text-right ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {new Date(allocation.examDate).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-100'}>
              <tr>
                <th className={`p-2 border text-left font-medium ${
                  darkMode ? 'border-gray-600 text-white' : 'border-gray-300 text-gray-900'
                }`}>
                  Bench
                </th>
                <th className={`p-2 border text-left font-medium ${
                  darkMode ? 'border-gray-600 text-white' : 'border-gray-300 text-gray-900'
                }`}>
                  Seat 1
                </th>
                <th className={`p-2 border text-left font-medium ${
                  darkMode ? 'border-gray-600 text-white' : 'border-gray-300 text-gray-900'
                }`}>
                  Seat 2
                </th>
              </tr>
            </thead>
            <tbody>
              {currentRoomData.benches?.map(bench => (
                <tr key={bench.benchId} className={darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}>
                  <td className={`p-2 border font-medium ${
                    darkMode ? 'border-gray-600 text-white' : 'border-gray-300 text-gray-900'
                  }`}>
                    {bench.benchId}
                  </td>
                  {bench.students?.map((student, idx) => (
                    <td 
                      key={idx} 
                      className={`p-2 border ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}
                    >
                      <div className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {student.registerNumber}
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {student.studentName}
                      </div>
                      <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {student.department}
                      </div>
                    </td>
                  ))}
                  {/* Empty seat if only 1 student */}
                  {(!bench.students || bench.students.length < 2) && (
                    <td className={`p-2 border ${darkMode ? 'border-gray-600 text-gray-400' : 'border-gray-300 text-gray-500'}`}>
                      Empty
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        {isPublished ? (
          <button 
            onClick={handleUnpublish}
            disabled={isPublishing}
            className={`px-4 py-2 rounded-md flex items-center ${
              darkMode ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-yellow-600 hover:bg-yellow-700'
            } text-white disabled:opacity-50`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
            {isPublishing ? 'Unpublishing...' : 'Unpublish'}
          </button>
        ) : (
          <button 
            onClick={handlePublish}
            disabled={isPublishing}
            className={`px-4 py-2 rounded-md flex items-center ${
              darkMode ? 'bg-purple-600 hover:bg-purple-700' : 'bg-purple-600 hover:bg-purple-700'
            } text-white disabled:opacity-50`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            {isPublishing ? 'Publishing...' : 'Publish Arrangement'}
          </button>
        )}
      </div>
    </div>
  );
};

export default SeatingReport;