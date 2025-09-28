import axios from 'axios'
const port = import.meta.env.VITE_PORT || 7005;
const defaultAxios = axios.create({
  baseURL: `http://localhost:${port}/api`,
});

export default defaultAxios