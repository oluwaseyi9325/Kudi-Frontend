// src/lib/api.js
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({ baseURL: API_URL });

export const auth = {
  signup: (payload) => api.post('/auth/signup', payload).then((r) => r.data),
  login: (payload) => api.post('/auth/login', payload).then((r) => r.data),
  verifyPin: (payload) => api.post('/auth/verify-pin', payload).then((r) => r.data),
};

export const beneficiaries = {
  list: (userId) => api.get('/beneficiaries', { params: { userId } }).then((r) => r.data),
  add: (payload) => api.post('/beneficiaries', payload).then((r) => r.data),
  remove: (id) => api.delete(`/beneficiaries/${id}`).then((r) => r.data),
};

export const conversation = {
  sendText: (payload) => api.post('/conversation/text', payload).then((r) => r.data),
  sendAudio: (formData) =>
    api
      .post('/conversation/audio', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
};

export const actions = {
  transfer: (payload, actionToken) =>
    api
      .post('/actions/transfer', payload, { headers: { 'x-action-token': actionToken } })
      .then((r) => r.data),
  createGoal: (payload, actionToken) =>
    api
      .post('/actions/goal', payload, { headers: { 'x-action-token': actionToken } })
      .then((r) => r.data),
};

export const notifications = {
  poll: (userId) => api.get(`/notifications/${userId}`).then((r) => r.data),
};

export default api;
