import { createContext, useContext, useState } from 'react';

const ExamContext = createContext();

export const ExamProvider = ({ children }) => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Add a new schedule
  const addSchedule = (newSchedule) => {
    setSchedules([...schedules, { ...newSchedule, id: Date.now() }]);
  };

  // Update a schedule
  const updateSchedule = (id, updatedSchedule) => {
    setSchedules(schedules.map(schedule => 
      schedule.id === id ? { ...schedule, ...updatedSchedule } : schedule
    ));
  };

  // Delete a schedule
  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(schedule => schedule.id !== id));
  };

  // Publish schedules
  const publishSchedules = async () => {
    try {
      setLoading(true);
      // Add your API call here
      console.log('Publishing schedules:', schedules);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <ExamContext.Provider
      value={{
        schedules,
        loading,
        error,
        addSchedule,
        updateSchedule,
        deleteSchedule,
        publishSchedules,
        setSchedules
      }}
    >
      {children}
    </ExamContext.Provider>
  );
};

export const useExam = () => {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error('useExam must be used within an ExamProvider');
  }
  return context;
};