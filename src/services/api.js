import axios from 'axios';

const API_URL = 'http://localhost:8000/api';
const ML_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 60000,
});

export const estimarPeso = async (imageBlob, ganadoId, breed = 'brahman') => {
  const formData = new FormData();
  formData.append('image', imageBlob, 'foto.jpg');
  formData.append('ganado_id', ganadoId);
  formData.append('breed', breed);

  const response = await api.post('/estimacion/estimar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      'Accept': 'application/json',
    },
  });

  return response.data;
};

export const getDebugImage = async (imageBlob, breed = 'brahman') => {
  const formData = new FormData();
  formData.append('image', imageBlob, 'foto.jpg');
  formData.append('breed', breed);

  const response = await axios.post(`${ML_URL}/api/debug`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    responseType: 'blob',
    timeout: 60000,
  });

  return URL.createObjectURL(response.data);
};

export const healthCheck = async () => {
  const response = await api.get('/estimacion/health');
  return response.data;
};

export default api;