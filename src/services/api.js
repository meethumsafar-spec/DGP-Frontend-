// import axios from "axios";

// const apiOrigin = (
//     import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"
// ).replace(/\/+$/, "");

// const api = axios.create({
//     baseURL: `${apiOrigin}/api/v1`,
//     headers: {
//         "Content-Type": "application/json",
//     },
//     timeout: 15000,
// });

// export default api;






import axios from 'axios';

const apiOrigin = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:4001'
).replace(/\/+$/, '');

const api = axios.create({
  baseURL: `${apiOrigin}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

export default api;