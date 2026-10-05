import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL + "/api/v1" || "http://localhost:4001/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

export default api;
