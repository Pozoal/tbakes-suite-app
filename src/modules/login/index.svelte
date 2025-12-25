<script lang="ts">
	import Form from '../../components/form/form.svelte';
	import TextField from '../../components/form/textField.svelte';
	import ControlField from '$cmps/form/controlField.svelte';
	import * as z from 'zod';
	import SubmitButton from '$cmps/form/submitButton.svelte';
	import { login } from '$svc/authService';
	import { auth } from '$lib/stores/auth';
	import { goto } from '$app/navigation';
	import { showError, showInfo } from '../../utils';

	let isLoading = $state(false);
	let error = $state('');

	let initialValues = {
		username: '',
		password: ''
	};

	const schema = z.object({
		username: z.string().min(1, 'Required'),
		password: z.string().min(1, 'Required')
	});

	async function handleSubmit(event: any) {
		const { detail } = event;
		const { values } = detail;
		const { username, password } = values;

		isLoading = true;

		try {
			const res = await login(username, password);
			if (res.success) {
				auth.login(res.result);
				showInfo(res.message);
				goto('/main/home');
			} else {
				showError(error);
			}
		} catch (err) {
			error = 'An error occurred. Please try again.';
			showError(error);
		} finally {
			isLoading = false;
		}
	}
</script>

<div class="flex min-h-screen flex-col justify-center bg-gray-500 py-12 sm:px-6 lg:px-8">
	<div class="sm:mx-auto sm:w-full sm:max-w-md">
		<div class="flex justify-center">
			<div class="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
				<svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
					></path>
				</svg>
			</div>
		</div>
		<h2 class="mt-6 text-center text-2xl font-bold text-gray-900">Sign in to your account</h2>
		<p class="mt-2 text-center text-sm text-gray-600">
			Enter your credentials to access your account
		</p>
	</div>

	<div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
		<div class="bg-white px-4 py-8 shadow sm:rounded-lg sm:px-10">
			<Form
				{initialValues}
				{schema}
				on:submit={handleSubmit}
				let:isValid
				class="flex w-full flex-col gap-4"
			>
				<div class="grid grid-cols-1 gap-4">
					<TextField label="Username" name="username" />

					<TextField label="Password" name="password" type="password" />
				</div>
				<div class="flex items-center justify-between">
					<div class="flex items-center">
						<ControlField label="Remember me" name="rememberMe" type="checkbox" value="" />
					</div>

					<div class="text-sm">
						<a href="/reset-password" class="font-medium text-primary-600 hover:text-primary-500">
							Forgot your password?
						</a>
					</div>
				</div>

				<SubmitButton disabled={!isValid} {isLoading} label="Sign In" />
			</Form>
		</div>
	</div>
</div>
