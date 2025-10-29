import axios from 'axios';
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api/coins';
export default {
  getCoins: () => axios.get(API_BASE).then(r => r.data),
  postHistory: (coins) => axios.post(`${API_BASE}/history`, coins ? { coins } : {}).then(r => r.data),
  getHistory: (coinId) => axios.get(`${API_BASE}/history/${coinId}`).then(r => r.data)
};
