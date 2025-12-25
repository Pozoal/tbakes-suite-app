import type { IBreadCrumb } from '$lib/types';
import { toast, type ToastOptions } from 'svelte-french-toast';
import { writable } from 'svelte/store';
import { nanoid } from 'nanoid';

export function createBreadCrumb() {
	console.log('testing.......xxx..');
	const { subscribe, set, update } = writable<IBreadCrumb[]>([{ label: 'Home' }]);
	return {
		subscribe,
		addToFirstIndex: (newCrumb: IBreadCrumb | IBreadCrumb[], clear = false) => {
			console.log('new-crumb', newCrumb);
			update((value) => {
				console.log('cl', clear);
				if (clear) {
					return Array.isArray(newCrumb) ? [...newCrumb] : [newCrumb];
				}

				if (Array.isArray(newCrumb)) {
					return [...newCrumb, ...value];
				} else if (newCrumb) {
					return [newCrumb, ...value];
				}

				return value;
			});
		},
		addToLastIndex: (newCrumb: IBreadCrumb[]) => {
			update((value) => {
				if (Array.isArray(newCrumb)) {
					return [...value, ...newCrumb];
				} else if (newCrumb) {
					return [...value, newCrumb];
				}
				return value;
			});
		},
		removeFromFront: (index: number) => {
			console.log('new-crumb', index);
			update((value) => {
				return value.slice(0, index + 1);
			});
		},
		reset: () => {
			console.log('resetting');
			set([{ label: 'Home' }]);
		}
	};
}

export const showError = (err: string, options?: ToastOptions) => {
	const id = nanoid();
	return toast.error(err, { id: `${id}-${err}`, duration: 8000, ...options });
};

export const showInfo = (err: string, options?: ToastOptions) => {
	const id = nanoid();
	return toast.success(err, { id: `${id}-${err}`, duration: 6000, ...options });
};
