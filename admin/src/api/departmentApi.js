import axios from 'axios';

const API_URL = '/api/departments';

export const getDepartments = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching departments:', error);
    throw error;
  }
};

export const addDepartment = async (department) => {
  try {
    const response = await axios.post(API_URL, department);
    return response.data;
  } catch (error) {
    console.error('Error adding department:', error);
    throw error;
  }
};

export const deleteDepartment = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting department:', error);
    throw error;
  }
};