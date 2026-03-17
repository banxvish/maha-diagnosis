import axios from 'axios';

// Dynamically bind to the current host so that mobile devices testing the app on the local network can hit the backend properly.
const API_URL = `http://${window.location.hostname}:8000`;

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
        try {
            const user = JSON.parse(storedUser);
            if (user && user.id) {
                config.headers['x-user-id'] = user.id.toString();
            }
        } catch (e) {
            console.error("Failed to parse user from localStorage", e);
        }
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;
