<script lang="ts">
	import Form from '$cmps/form/form.svelte';
	import TextField from '$cmps/form/textField.svelte';
	import SubmitButton from '$cmps/form/submitButton.svelte';
	import * as z from 'zod';

	let currentStep = $state(1);
	let otp = $state('');
	let phoneNumber = $state('');
	let newPassword = $state('');
	let confirmPassword = $state('');
	let isLoading = $state(false);
	let error = $state('');

	// OTP input handling
	let otpInputs = $state(['', '', '', '', '', '']);

	let initialValues = {
		phoneNumber: ''
	};

	const initialFormSchema = z.object({
		username: z.string().min(1, 'Required'),
		password: z.string().min(1, 'Required')
	});

	function handleOtpInput(index: unknown, event: unknown) {
		const value = event.target.value;

		if (value.length > 1) {
			// Handle paste
			const pastedData = value.slice(0, 6);
			otpInputs = pastedData.split('').concat(Array(6 - pastedData.length).fill(''));
			otp = otpInputs.join('');

			// Focus last filled input
			const lastIndex = Math.min(pastedData.length - 1, 5);
			document.getElementById(`otp-${lastIndex}`)?.focus();
			return;
		}

		otpInputs[index] = value;
		otp = otpInputs.join('');

		// Auto-focus next input
		if (value && index < 5) {
			document.getElementById(`otp-${index + 1}`)?.focus();
		}
	}

	function handleOtpKeydown(index: number, event: any) {
		if (event.key === 'Backspace' && !otpInputs[index] && index > 0) {
			document.getElementById(`otp-${index - 1}`)?.focus();
		}
	}

	async function handleOtpSubmit(event: CustomEvent) {
		// event.preventDefault();

		if (otp.length !== 6) {
			error = 'Please enter the complete 6-digit code';
			return;
		}

		isLoading = true;
		error = '';

		try {
			// Simulate API call to verify OTP
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Mock OTP verification
			if (otp === '123456') {
				currentStep = 2;
			} else {
				error = 'Invalid verification code. Please try again.';
			}
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			isLoading = false;
		}
	}

	async function handlePasswordSubmit(event) {
		event.preventDefault();

		if (!newPassword || !confirmPassword) {
			error = 'Please fill in all fields';
			return;
		}

		if (newPassword.length < 8) {
			error = 'Password must be at least 8 characters long';
			return;
		}

		if (newPassword !== confirmPassword) {
			error = 'Passwords do not match';
			return;
		}

		isLoading = true;
		error = '';

		try {
			// Simulate API call to reset password
			await new Promise((resolve) => setTimeout(resolve, 1000));

			alert('Password reset successful! You can now sign in with your new password.');
			// Redirect to login page
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			isLoading = false;
		}
	}

	function resendOtp() {
		error = '';
		alert('A new verification code has been sent to your email.');
	}
</script>

<div class="flex min-h-screen flex-col justify-center bg-gray-50 py-12 sm:px-6 lg:px-8">
	<div class="sm:mx-auto sm:w-full sm:max-w-md">
		<div class="flex justify-center">
			<div class="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
				<svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
					></path>
				</svg>
			</div>
		</div>
		<h2 class="mt-6 text-center text-2xl font-bold text-gray-900">Reset Password</h2>
		<p class="mt-2 text-center text-sm text-gray-600">
			Recover your account in 3 steps
			<!-- {currentStep === 1
				? 'Enter the verification code sent to your email'
				: 'Create a new password for your account'} -->
		</p>
	</div>

	<div class="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
		<ol
			class="flex w-full items-center space-x-6 border border-gray-200 bg-white p-3 text-center text-sm font-medium text-gray-500 shadow-xs sm:space-x-4 sm:p-4 sm:text-base rtl:space-x-reverse dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
		>
			<li class="ml-2 flex items-center text-blue-600 dark:text-blue-500">
				<span
					class="me-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border {currentStep >=
					1
						? 'bg-blue-600 text-white'
						: 'bg-gray-200 text-gray-600'} text-xs dark:border-blue-500"
				>
					{#if currentStep > 1}
						<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M5 13l4 4L19 7"
							></path>
						</svg>
					{:else}
						1
					{/if}
				</span>
				Account <span class="hidden sm:ms-2 sm:inline-flex">Info</span>
				<svg
					class="ms-2 h-3 w-3 sm:ms-4 rtl:rotate-180"
					aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 12 10"
				>
					<path
						stroke="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="m7 9 4-4-4-4M1 9l4-4-4-4"
					/>
				</svg>
			</li>
			<li class="flex items-center">
				<span
					class="me-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border {currentStep >=
					2
						? 'bg-blue-600 text-white'
						: ''} border-gray-500 text-xs dark:border-gray-400"
				>
					{#if currentStep > 2}
						<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M5 13l4 4L19 7"
							></path>
						</svg>
					{:else}
						2
					{/if}
				</span>
				OTP <span class="hidden sm:ms-2 sm:inline-flex">Validation</span>
				<svg
					class="ms-2 h-3 w-3 sm:ms-4 rtl:rotate-180"
					aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 12 10"
				>
					<path
						stroke="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="m7 9 4-4-4-4M1 9l4-4-4-4"
					/>
				</svg>
			</li>
			<li class="flex items-center">
				<span
					class="me-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-500 text-xs dark:border-gray-400"
				>
					3
				</span>
				Password
			</li>
		</ol>

		<div class="bg-white px-4 py-8 shadow sm:rounded-lg sm:px-10">
			{#if error}
				<div class="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
					{error}
				</div>
			{/if}

			{#if currentStep === 1}
				<label for="otp-0" class="mb-4 block text-center text-sm font-medium text-gray-700">
					Enter your phone number
				</label>
				<form class="space-y-6" onsubmit={() => (currentStep += 1)}>
					<div>
						<label for="phoneNumber" class="block text-sm font-medium text-gray-700">
							Phone Number
						</label>
						<div class="mt-1">
							<input
								id="phoneNumber"
								name="phoneNumber"
								type="text"
								required
								bind:value={phoneNumber}
								class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
							/>
						</div>
					</div>

					<button
						type="submit"
						disabled={isLoading}
						class="flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
					>
						{#if isLoading}
							<svg
								class="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
								fill="none"
								viewBox="0 0 24 24"
							>
								<circle
									class="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									stroke-width="4"
								></circle>
								<path
									class="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
								></path>
							</svg>
							Verifying phone number...
						{:else}
							Verify Phone Number
						{/if}
					</button>
				</form>
			{/if}

			{#if currentStep === 2}
				<form class="space-y-6" onsubmit={() => (currentStep += 1)}>
					<div>
						<label for="otp-0" class="mb-4 block text-center text-sm font-medium text-gray-700">
							Enter 6-digit code
						</label>
						<div class="flex justify-center gap-2">
							{#each otpInputs as _, index}
								<input
									id={`otp-${index}`}
									type="text"
									inputmode="numeric"
									maxlength="1"
									value={otpInputs[index]}
									oninput={(e) => handleOtpInput(index, e)}
									onkeydown={(e) => handleOtpKeydown(index, e)}
									class="h-12 w-12 rounded-md border border-gray-300 text-center text-xl font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
								/>
							{/each}
						</div>
						<p class="mt-4 text-center text-sm text-gray-600">
							Code sent to <span class="font-medium">{phoneNumber}</span>
						</p>
					</div>

					<div>
						<button
							type="submit"
							disabled={isLoading || otp.length !== 6}
							class="flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
						>
							{#if isLoading}
								<svg
									class="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
									fill="none"
									viewBox="0 0 24 24"
								>
									<circle
										class="opacity-25"
										cx="12"
										cy="12"
										r="10"
										stroke="currentColor"
										stroke-width="4"
									></circle>
									<path
										class="opacity-75"
										fill="currentColor"
										d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
									></path>
								</svg>
								Verifying...
							{:else}
								Verify Code
							{/if}
						</button>
					</div>

					<div class="text-center">
						<button
							type="button"
							onclick={resendOtp}
							class="text-sm font-medium text-blue-600 hover:text-blue-500"
						>
							Didn't receive the code? Resend
						</button>
					</div>

					<div class="text-center">
						<button
							type="button"
							onclick={() => (currentStep -= 1)}
							class="text-sm font-medium text-blue-600 hover:text-blue-500"
						>
							Start all over
						</button>
					</div>
				</form>
			{/if}
			{#if currentStep === 3}
				<form class="space-y-6" onsubmit={handlePasswordSubmit}>
					<div>
						<label for="new-password" class="block text-sm font-medium text-gray-700">
							New Password
						</label>
						<div class="mt-1">
							<input
								id="new-password"
								name="new-password"
								type="password"
								autocomplete="new-password"
								required
								bind:value={newPassword}
								class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
							/>
						</div>
						<p class="mt-1 text-xs text-gray-500">Must be at least 8 characters long</p>
					</div>

					<div>
						<label for="confirm-password" class="block text-sm font-medium text-gray-700">
							Confirm Password
						</label>
						<div class="mt-1">
							<input
								id="confirm-password"
								name="confirm-password"
								type="password"
								autocomplete="new-password"
								required
								bind:value={confirmPassword}
								class="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
							/>
						</div>
					</div>

					<span class="text-sm font-semibold">Password strength indicator</span>
					{#if newPassword}
						<div>
							<div class="mb-1 flex items-center justify-between">
								<span class="text-xs font-medium text-gray-700">Password strength</span>
								<span class="text-xs text-gray-600">
									{newPassword.length < 8 ? 'Weak' : newPassword.length < 12 ? 'Medium' : 'Strong'}
								</span>
							</div>
							<div class="h-2 w-full rounded-full bg-gray-200">
								<div
									class="h-2 rounded-full transition-all duration-300 {newPassword.length < 8
										? 'w-1/3 bg-red-500'
										: newPassword.length < 12
											? 'w-2/3 bg-yellow-500'
											: 'w-full bg-green-500'}"
								></div>
							</div>
						</div>
					{/if}

					<div>
						<button
							type="submit"
							disabled={isLoading}
							class="flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
						>
							{#if isLoading}
								<svg
									class="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
									fill="none"
									viewBox="0 0 24 24"
								>
									<circle
										class="opacity-25"
										cx="12"
										cy="12"
										r="10"
										stroke="currentColor"
										stroke-width="4"
									></circle>
									<path
										class="opacity-75"
										fill="currentColor"
										d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
									></path>
								</svg>
								Resetting password...
							{:else}
								Reset Password
							{/if}
						</button>
					</div>
				</form>

				<div class="mt-2 text-center">
					<button
						type="button"
						onclick={() => (currentStep -= 1)}
						class="text-sm font-medium text-blue-600 hover:text-blue-500"
					>
						Back to Previous step
					</button>
				</div>
			{/if}

			<div class="mt-6 text-center">
				<a href="./login" class="text-sm font-medium text-blue-600 hover:text-blue-500">
					Back to sign in
				</a>
			</div>
		</div>
	</div>
</div>
