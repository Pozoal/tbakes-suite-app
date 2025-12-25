import axios from 'axios';
import { token } from '$lib/stores/auth';

export const serverUrl = import.meta.env.VITE_SERVER_URL;
export const baseUrl = `${serverUrl}/api/v1`;
const api = axios.create({
	baseURL: baseUrl,
	headers: {
		'Content-Type': 'application/json'
	}
});

// Request interceptor: attach token if available
api.interceptors.request.use((config) => {
	const unsubscribe = token.subscribe((t) => {
		if (t) {
			config.headers.Authorization = `Bearer ${t}`;
		}
	});
	unsubscribe();
	return config;
});

export default api;
