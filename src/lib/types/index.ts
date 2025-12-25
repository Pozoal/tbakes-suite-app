export interface IMenuItem {
	id: number;
	title: string;
	path: string;
	icon?: string;
	items?: IMenuItem[] | null;
	description?: string;
	iconBg?: string;
	iconColor?: string;
	iconSize?: number;
}

export interface IRouteInfo {
	title: string;
	showBreadCrumb?: boolean;
	dropdownOptions?: IMenuItem[];
	currentDropdownOption?: IMenuItem;
}

export interface IBreadCrumb {
	label: string;
	component?: unknown;
	props?: unknown;
	path?: string;
}
