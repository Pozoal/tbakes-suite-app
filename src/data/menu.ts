import type { IMenuItem } from '$lib/types';

export const routesItems: IMenuItem[] = [
	{
		id: 0,
		title: 'Home',
		icon: 'humbleicons:dashboard',
		path: '/main/home'
	},

	{
		id: 1,
		title: 'Orders',
		icon: 'material-symbols:library-books-outline',
		path: '/main/orders'
	},
	{
		id: 2,
		title: 'Customers',
		icon: 'fluent:people-32-regular',
		path: '/main/customers'
	},
	{
		id: 3,
		title: 'Reports',
		icon: 'mdi:report-bar',
		path: '/main/reports'
	},
	{
		id: 4,
		title: 'Settings',
		icon: 'ion:cog',
		path: '/main/settings'
	},
	{
		id: 5,
		title: 'Account Management',
		icon: 'fa7-solid:user-cog',
		path: '/main/accounts'
	}
];
