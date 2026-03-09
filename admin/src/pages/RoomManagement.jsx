import { useState, useEffect } from 'react';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import DownloadButton from '../components/common/DownloadButton';
import { toast } from 'react-toastify';

const RoomManagement = () => {
  const { darkMode } = useTheme();
  const [rooms, setRooms] = useState([]);
  const [newRoom, setNewRoom] = useState({
    roomNumber: '',
    floorNumber: '',
    seats: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch rooms
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('http://localhost:5056/api/rooms');
        
        if (Array.isArray(data)) {
          setRooms(data);
        } else {
          throw new Error('Invalid data format received from server');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load rooms');
        toast.error('Failed to load rooms');
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  // Add room
  const handleAddRoom = async () => {
    if (!newRoom.roomNumber.trim() || !newRoom.floorNumber.trim() || !newRoom.seats) {
      setError('All fields are required');
      toast.error('Please fill all fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const { data } = await axios.post('http://localhost:5056/api/rooms', {
        roomNumber: newRoom.roomNumber.trim(),
        floorNumber: newRoom.floorNumber.trim(),
        seats: parseInt(newRoom.seats)
      });

      setRooms([...rooms, data]);
      setNewRoom({ roomNumber: '', floorNumber: '', seats: '' });
      setSuccess('Room added successfully');
      toast.success('Room added successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add room');
      toast.error(err.response?.data?.message || 'Failed to add room');
    } finally {
      setLoading(false);
    }
  };

  // Delete room with confirmation
  const handleDeleteRoom = async (id) => {
    if (!window.confirm('Are you sure you want to delete this room?')) {
      return;
    }

    try {
      setLoading(true);
      await axios.delete(`http://localhost:5056/api/rooms/${id}`);
      
      setRooms(rooms.filter(room => room._id !== id));
      setSuccess('Room deleted successfully');
      toast.success('Room deleted successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete room');
      toast.error(err.response?.data?.message || 'Failed to delete room');
    } finally {
      setLoading(false);
    }
  };

  // Export to CSV
  const handleDownload = () => {
    const headers = ['Room Number', 'Floor', 'Seats', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...rooms.map(room => 
        `"${room.roomNumber}","${room.floorNumber}","${room.seats}","${new Date(room.createdAt).toLocaleString()}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'rooms_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`pt-16 min-h-screen p-6 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-6xl mx-auto">
        <h1 className={`text-2xl font-bold text-center mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        Pachaiyappa's College
        </h1>
        <h2 className={`text-xl font-semibold text-center mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          Room Management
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
          <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Total Rooms: {rooms.length}
          </div>
          <DownloadButton onClick={handleDownload} />
        </div>

        {/* Room Table */}
        <div className={`rounded-lg shadow overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {loading ? (
            <div className="p-4 text-center">Loading rooms...</div>
          ) : rooms.length === 0 ? (
            <div className="p-4 text-center">No rooms found</div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-100'}>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Room Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Floor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Seats
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {rooms.map((room) => (
                  <tr key={room._id} className={darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {room.roomNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {room.floorNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {room.seats}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleDeleteRoom(room._id)}
                        disabled={loading}
                        className={`px-3 py-1 rounded-md ${darkMode ? 'bg-red-600 hover:bg-red-700' : 'bg-red-100 hover:bg-red-200'} text-red-600 dark:text-white`}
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

        {/* Add Room Form */}
        <div className={`mt-8 p-6 rounded-lg shadow ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-medium mb-4 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Add New Room
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Room Number *
              </label>
              <input
                type="text"
                placeholder="Room number"
                value={newRoom.roomNumber}
                onChange={(e) => setNewRoom({...newRoom, roomNumber: e.target.value})}
                className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
                disabled={loading}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Floor *
              </label>
              <select
                value={newRoom.floorNumber}
                onChange={(e) => setNewRoom({...newRoom, floorNumber: e.target.value})}
                className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
                disabled={loading}
              >
                <option value="">Select Floor</option>
                <option value="Ground Floor">Ground Floor</option>
                <option value="First Floor">First Floor</option>
                <option value="Second Floor">Second Floor</option>
                <option value="Third Floor">Third Floor</option>
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Seats *
              </label>
              <input
                type="number"
                placeholder="Number of seats"
                value={newRoom.seats}
                onChange={(e) => setNewRoom({...newRoom, seats: e.target.value})}
                className={`w-full p-2 border rounded-md ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
                disabled={loading}
                min="1"
              />
            </div>
          </div>
          <div className="flex justify-center">
            <button
              onClick={handleAddRoom}
              disabled={loading || !newRoom.roomNumber.trim() || !newRoom.floorNumber.trim() || !newRoom.seats}
              className={`px-4 py-2 rounded-md ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'} text-white disabled:opacity-50`}
            >
              {loading ? 'Adding...' : 'Add Room'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomManagement;