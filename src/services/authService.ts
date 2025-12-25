import api from './axios';
import { auth } from '$lib/stores/auth';

export async function login(username: string, password: string) {
	const res = await api.post('/accounts/login', { username, password });
	return res.data;
}

export async function logout() {
	auth.logout();
}
