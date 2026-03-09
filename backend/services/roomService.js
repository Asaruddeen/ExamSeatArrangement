import axios from 'axios';

const API_URL = 'http://localhost:5000/api/rooms'; // Make sure to use the correct backend URL

export const getRooms = async () => {
  return axios.get(API_URL);
};

export const addRoom = async (roomData) => {
  return axios.post(API_URL, roomData);
};

export const deleteRoom = async (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
