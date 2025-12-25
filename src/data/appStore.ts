import type { IRouteInfo } from '$lib/types';
import { writable } from 'svelte/store';
import { createBreadCrumb } from '../utils';

export const activePage = writable<IRouteInfo>({
	title: 'Home',
	showBreadCrumb: false
});

export const breadCrumb = createBreadCrumb();
