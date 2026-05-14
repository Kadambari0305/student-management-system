import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Note: Make sure backend is running on port 5000
});

export const getStudents = () => api.get('/students');
export const getStudent = (id) => api.get(`/students/${id}`);
export const createStudent = (studentData) => api.post('/students', studentData);
export const updateStudent = (id, studentData) => api.put(`/students/${id}`, studentData);
export const deleteStudent = (id) => api.delete(`/students/${id}`);

export default api;
