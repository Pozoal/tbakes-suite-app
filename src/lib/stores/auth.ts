import { writable } from 'svelte/store';

export const isAuthenticated = writable(false);
function createAuthStore() {
	const storedToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

	const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null;

	const token = writable<string | null>(storedToken);
	const user = writable<unknown>(storedUser ? JSON.parse(storedUser) : null);

	if (typeof window !== 'undefined') {
		token.subscribe((val) => {
			console.log('tk', val);
			if (val) localStorage.setItem('token', val);
			else localStorage.removeItem('token');
		});

		user.subscribe((val) => {
			if (val) localStorage.setItem('user', JSON.stringify(val));
			else localStorage.removeItem('user');
		});
	}

	function login(newToken: string) {
		isAuthenticated.set(true);
		token.set(newToken);
		// user.set(newUser);
	}

	function logout() {
		token.set(null);
		isAuthenticated.set(false);
		user.set(null);
	}

	return { token, user, login, logout };
}

export const auth = createAuthStore();
export const token = auth.token;
export const user = auth.user;
