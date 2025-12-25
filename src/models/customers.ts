import type { SocialMediaAccount } from '$svc/shared';

export interface Customer {
	name: string;
	address: string;
	phoneNumbers: string[];
	mediaAccounts: SocialMediaAccount[];
}
