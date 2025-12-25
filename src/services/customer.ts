import type { Customer } from '../models/customers';
import api from './axios';
import type { ICallResult, SocialMediaAccount } from './shared';

export async function getCustomers() {
	const res = await api.get<ICallResult<Customer[]>>('/customers');
	return res.data;
}

export async function getCustomer(id: number) {
	const res = await api.get(`/customers/${id}`);
	return res.data;
}

export async function addCustomer(
	phoneNumbers: string[],
	address: string,
	firstName: string,
	surname?: string,
	mediaAccounts?: SocialMediaAccount[]
) {
	const res = await api.post('customers/add', {
		phoneNumbers,
		address,
		firstName,
		surname,
		mediaAccounts
	});
	return res.data;
}
