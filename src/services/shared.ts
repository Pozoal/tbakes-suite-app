export interface ICallResult<T> {
	success: boolean;
	message: string | null;
	result: T | undefined;
}

export interface INoDataCallResult {
	success: boolean;
	message: string | null;
}

export interface IOkResult<T> {
	success: boolean;
	message: string | null;
	data: T;
}

export interface IFailureResult {
	success: boolean;
	message: string;
}

enum SocialMediaPlatform {
	WhatsApp,
	Instagram,
	Tiktok,
	SnapChat
}

export interface SocialMediaAccount {
	platform: SocialMediaPlatform;
	account: string;
}
