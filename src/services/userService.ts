import api from './axios';

export async function fetchProfile() {
	const res = await api.get('/user/profile');
	return res.data;
}
