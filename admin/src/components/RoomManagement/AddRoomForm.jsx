import { useState } from 'react';
import { toast } from 'react-toastify';

const AddRoomForm = ({ onAdd, darkMode }) => {
  const [formData, setFormData] = useState({
    roomNumber: '',
    floorNumber: '',
    seats: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.roomNumber || !formData.floorNumber || !formData.seats) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await onAdd(formData);
      setFormData({
        roomNumber: '',
        floorNumber: '',
        seats: ''
      });
      toast.success('Room added successfully!');
    } catch (error) {
      console.error('Error adding room:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-md`}>
      <h3 className={`text-lg font-medium mb-4 text-center ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        Add New Room
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="roomNumber"
              className={`block text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Room Number *
            </label>
            <input
              type="text"
              id="roomNumber"
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                darkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white'
              } p-2 focus:ring-blue-500 focus:border-blue-500`}
              required
            />
          </div>
          
          <div>
            <label
              htmlFor="floorNumber"
              className={`block text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Floor *
            </label>
            <select
              id="floorNumber"
              name="floorNumber"
              value={formData.floorNumber}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                darkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white'
              } p-2 focus:ring-blue-500 focus:border-blue-500`}
              required
            >
              <option value="">Select Floor</option>
              <option value="Ground Floor">Ground Floor</option>
              <option value="First Floor">First Floor</option>
              <option value="Second Floor">Second Floor</option>
              <option value="Third Floor">Third Floor</option>
            </select>
          </div>
          
          <div>
            <label
              htmlFor="seats"
              className={`block text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Capacity *
            </label>
            <input
              type="number"
              id="seats"
              name="seats"
              min="1"
              value={formData.seats}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                darkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white'
              } p-2 focus:ring-blue-500 focus:border-blue-500`}
              required
            />
          </div>
        </div>
        
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-4 py-2 rounded-md text-white ${
              isSubmitting 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700'
            } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
          >
            {isSubmitting ? 'Adding...' : 'Add Room'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRoomForm;