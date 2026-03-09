import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useTheme } from '../context/ThemeContext';
import ConfigurationForm from '../components/SeatAllocation/ConfigurationForm';
import SeatingReport from '../components/SeatAllocation/SeatingReport';
import SavedAllocations from '../components/SeatAllocation/SavedAllocations';

const SeatAllocation = () => {
  const { darkMode } = useTheme();
  const [viewMode, setViewMode] = useState('config');
  const [allocation, setAllocation] = useState(null);
  const [currentRoom, setCurrentRoom] = useState(1);
  const [loading, setLoading] = useState(false);
  const [savedAllocations, setSavedAllocations] = useState([]);
  const [isPublishing, setIsPublishing] = useState(false);

  // Fetch saved allocations
  useEffect(() => {
    const fetchSavedAllocations = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('http://localhost:5056/api/seat-allocation');
        if (data.success) {
          setSavedAllocations(data.data);
        }
      } catch (error) {
        toast.error('Failed to load saved arrangements', {
          theme: darkMode ? 'dark' : 'light'
        });
      } finally {
        setLoading(false);
      }
    };

    if (viewMode === 'saved') {
      fetchSavedAllocations();
    }
  }, [viewMode, darkMode]);

  // Handle generate seating
  const handleGenerate = async (config) => {
    try {
      setLoading(true);
      const { data } = await axios.post('http://localhost:5056/api/seat-allocation/generate', {
        departments: config.departments,
        year: config.year,
        floor: config.floor,
        arrangementType: config.randomWise ? 'random' : 'order',
        examName: config.examName,
        examDate: config.examDate,
        numHalls: config.numHalls
      });

      if (data.success) {
        setAllocation(data.data);
        setViewMode('report');
        setCurrentRoom(1);
        toast.success('Seating arrangement generated!', {
          theme: darkMode ? 'dark' : 'light'
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate seating', {
        theme: darkMode ? 'dark' : 'light'
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle load saved allocation
  const handleLoadSaved = (savedAllocation) => {
    setAllocation(savedAllocation);
    setViewMode('report');
    setCurrentRoom(1);
  };

  // Handle delete allocation
  const handleDeleteAllocation = async (id) => {
    if (!window.confirm('Are you sure you want to delete this seating arrangement?')) {
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.delete(`http://localhost:5056/api/seat-allocation/${id}`);

      if (data.success) {
        setSavedAllocations(prev => prev.filter(alloc => alloc._id !== id));
        toast.success('Seating arrangement deleted successfully', {
          theme: darkMode ? 'dark' : 'light'
        });

        // If the deleted allocation is currently viewed, reset the view
        if (allocation?._id === id) {
          setAllocation(null);
          setViewMode('config');
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete seating arrangement', {
        theme: darkMode ? 'dark' : 'light'
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle publish/unpublish
  const handlePublish = async (id, publishStatus) => {
    try {
      setIsPublishing(true);
      const { data } = await axios.patch(
        `http://localhost:5056/api/seat-allocation/${id}/publish`,
        { published: publishStatus }
      );

      if (data.success) {
        // Update the allocation if it's the current one
        if (allocation?._id === id) {
          setAllocation(data.data);
        }
        
        // Update in saved allocations list
        setSavedAllocations(prev => 
          prev.map(alloc => 
            alloc._id === id ? { ...alloc, published: publishStatus } : alloc
          )
        );

        toast.success(
          `Seating arrangement ${publishStatus ? 'published' : 'unpublished'} successfully`,
          { theme: darkMode ? 'dark' : 'light' }
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || 
        `Failed to ${publishStatus ? 'publish' : 'unpublish'} seating arrangement`,
        { theme: darkMode ? 'dark' : 'light' }
      );
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className={`pt-16 min-h-screen p-6 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-center mb-2">
        Pachaiyappa's College
        </h1>
        <h2 className="text-xl font-semibold text-center mb-6">
          SEAT ALLOCATION SYSTEM
        </h2>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setViewMode('config')}
            className={`px-4 py-2 rounded-md ${
              viewMode === 'config' 
                ? 'bg-blue-600 text-white' 
                : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-800'
            }`}
          >
            New Arrangement
          </button>
          <button
            onClick={() => setViewMode('saved')}
            className={`px-4 py-2 rounded-md ${
              viewMode === 'saved' 
                ? 'bg-blue-600 text-white' 
                : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-800'
            }`}
          >
            Saved Seating
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
            <p className={`mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {viewMode === 'saved' ? 'Loading saved arrangements...' : 'Generating seating...'}
            </p>
          </div>
        )}

        {/* Main Content */}
        {!loading && viewMode === 'config' && (
          <ConfigurationForm 
            onGenerate={handleGenerate} 
            loading={loading}
            darkMode={darkMode}
          />
        )}

        {!loading && viewMode === 'report' && allocation && (
          <SeatingReport 
            allocation={allocation}
            currentRoom={currentRoom}
            onRoomChange={setCurrentRoom}
            onCreateNew={() => setViewMode('config')}
            onPublish={() => handlePublish(allocation._id, true)}
            onUnpublish={() => handlePublish(allocation._id, false)}
            isPublishing={isPublishing}
            darkMode={darkMode}
          />
        )}

        {!loading && viewMode === 'saved' && (
          <SavedAllocations 
            allocations={savedAllocations} 
            onLoad={handleLoadSaved}
            onDelete={handleDeleteAllocation}
            loading={loading}
            darkMode={darkMode}
          />
        )}
      </div>
    </div>
  );
};

export default SeatAllocation;