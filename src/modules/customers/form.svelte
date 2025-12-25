<script lang="ts">
	import * as z from 'zod';
	import Form from '$cmps/form/form.svelte';
	import TextField from '$cmps/form/textField.svelte';
	import Button from '$cmps/button.svelte';
	import Select from '$cmps/form/select.svelte';

	const schema = z.object({
		firstName: z.string().min(1, 'Required'),
		lastName: z.string().min(1, 'Required'),
		address: z.string().min(1, 'Required')
	});

	let firstName = $state('');
	let lastName = $state('');
	let address = $state('');
	let phoneNumber = $state('');
	let platform = $state('');
	let handle = $state('');
	let phoneNumbers: string[] = $state([]);
	let socialMedias: any = $state([]);
	let isSubmitting = $state(false);
	let submitMessage = $state('');

	let initialValues = {};

	function addPhoneNumber() {
		if (phoneNumber === '') return;
		console.log('Phn', phoneNumber);
		phoneNumbers.push(phoneNumber);
		phoneNumbers = phoneNumbers;
		phoneNumber = '';
		// phoneNumbers = [...phoneNumbers, ''];
	}

	function removePhoneNumber(index: number) {
		phoneNumbers = phoneNumbers.filter((_, i) => i !== index);
	}

	function addSocialMedia() {
		socialMedias = [...socialMedias, { platform: '', handle: '' }];
	}

	function removeSocialMedia(index: number) {
		socialMedias = socialMedias.filter((_: any, i: number) => i !== index);
	}

	function updatePhoneNumber(index: number, value: any) {
		phoneNumbers[index] = value;
	}

	function updateSocialMedia(field: any, value: any) {
		// socialMedias[index][field] = value;
	}

	async function handleSubmit(e: any) {
		e.preventDefault();
		isSubmitting = true;
		submitMessage = '';

		try {
			const customerData = {
				firstName,
				lastName,
				address,
				phoneNumbers: phoneNumbers.filter((p) => p.trim()),
				socialMedias: socialMedias.filter((s: any) => s.platform && s.handle)
			};

			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1500));

			console.log('Customer Data:', customerData);
			submitMessage = 'Customer information saved successfully!';

			// Reset form
			firstName = '';
			lastName = '';
			address = '';
			phoneNumbers = [''];
			socialMedias = [{ platform: '', handle: '' }];
		} catch (error) {
			submitMessage = 'Error saving customer information.';
		} finally {
			isSubmitting = false;
		}
	}

	const socialPlatforms = [
		'Instagram',
		'Twitter',
		'Facebook',
		'LinkedIn',
		'TikTok',
		'YouTube',
		'Discord',
		'Telegram'
	];
</script>

<div class="from-background to-background/80 bg-gradient-to-br p-4 md:p-8">
	<div class="mx-auto max-w-2xl">
		<!-- Header -->

		<div class="flex items-center gap-x-3 text-white">
			<h1 class="text-xl font-semibold">Customers</h1>
			<span class="h-6 border-1 border-gray-100"></span>
			<ul class="flex items-center gap-x-2">
				<li>
					<a href="/main/home" class="hover:none flex items-center gap-1">
						<iconify-icon icon="mdi:home-outline" class="text-lg"></iconify-icon>
						<span>-</span>
					</a>
				</li>
				<li class="flex items-center gap-x-2">
					<span class="text-sm">Customers</span>
					<span class="text-sm">-</span>
					<span class="text-sm">Form</span>
				</li>
			</ul>
		</div>
		<div class="mb-8">
			<h1 class="text-foreground mb-2 text-3xl font-bold md:text-4xl">Add Customer</h1>
			<p class="text-muted-foreground">Fill in the customer information below</p>
		</div>

		<!-- Form -->
		<Form
			{initialValues}
			{schema}
			on:submit={handleSubmit}
			let:isValid
			class="flex w-full flex-col gap-4"
		>
			<div class="bg-card space-y-6 rounded-2xl p-6 md:p-8">
				<!-- Name Section -->
				<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
					<TextField label="First Name" name="firstName" />
					<TextField label="Surname" name="surname" />
					<!-- <div>
						<label for="firstName" class="text-foreground mb-2 block text-sm font-semibold"
							>First Name</label
						>
						<input
							id="firstName"
							type="text"
							bind:value={firstName}
							placeholder="John"
							required
							class="placeholder-muted-foreground focus:ring-primary w-full rounded-lg border px-4 py-2 transition focus:ring-2 focus:outline-none"
						/>
					</div>
					<div>
						<label for="lastName" class="text-foreground mb-2 block text-sm font-semibold"
							>Last Name</label
						>
						<input
							id="lastName"
							type="text"
							bind:value={lastName}
							placeholder="Doe"
							required
							class="placeholder-muted-foreground focus:ring-primary w-full rounded-lg border px-4 py-2 transition focus:ring-2 focus:outline-none"
						/>
					</div> -->
				</div>

				<!-- Address Section -->
				<div>
					<TextField label="Address" name="address" />
					<!-- <label for="address" class="text-foreground mb-2 block text-sm font-semibold"
						>Address</label
					>
					<input
						id="address"
						type="text"
						bind:value={address}
						placeholder="123 Main Street, City, State 12345"
						required
						class="placeholder-muted-foreground focus:ring-primary w-full rounded-lg border px-4 py-2 transition focus:ring-2 focus:outline-none"
					/> -->
				</div>

				<!-- Phone Numbers Section -->
				<fieldset class="border-0">
					<div class="mb-4 flex items-center justify-between">
						<legend class="text-foreground block p-0 text-sm font-semibold">Phone Numbers</legend>
						<!-- <button
							type="button"
							onclick={addPhoneNumber}
							class="text-primary hover:text-primary/80 flex items-center gap-1 text-sm font-medium transition"
						>
							<iconify-icon icon="mynaui:plus-solid" width="24" height="24"></iconify-icon>
							Add
						</button> -->
						<Button
							otherClasses="cursor-pointer"
							type="button"
							leadingIcon="mynaui:plus-solid"
							label="Add"
							color="ghost"
							on:click={addPhoneNumber}
						/>
					</div>
					<div class="flex w-full flex-col space-y-3">
						<!-- <TextField label="" name="phoneNumber" bind:value={phoneNumber} /> -->
						<input
							id="phoneNumber"
							type="text"
							bind:value={phoneNumber}
							required
							class="w-full rounded-md border px-4 py-2 text-black transition focus:ring-2 focus:ring-primary-600 focus:outline-none"
						/>
						{#each phoneNumbers as phone, index (index)}
							<div class="flex items-center justify-between gap-2 pt-1">
								<p class="text-white">Phone #{index + 1}: {phone}</p>
								<!-- <TextField
									id={`phoneNumber-${index}`}
									name={`phoneNumber-${index}`}
									value={phone}
									onchange={(e: any) => updatePhoneNumber(index, e.target.value)}
								/> -->
								<!-- {#if phoneNumbers.length > 1} -->
								<!-- <button
										type="button"
										onclick={() => removePhoneNumber(index)}
										class="text-destructive hover:bg-destructive/10 rounded-lg p-2 transition"
									>
										<iconify-icon icon="material-symbols:cancel-outline" width="24" height="24"
										></iconify-icon>
									</button> -->
								<Button
									otherClasses="cursor-pointer"
									type="button"
									leadingIcon="material-symbols:cancel-outline"
									label=""
									color="ghost"
									on:click={() => removePhoneNumber(index)}
								/>
								<!-- {/if} -->
							</div>
						{/each}
					</div>
				</fieldset>

				<!-- Social Media Section -->
				<fieldset class="border-0">
					<div class="mb-4 flex items-center justify-between">
						<legend class="text-foreground block p-0 text-sm font-semibold"
							>Social Media Accounts</legend
						>
						<!-- <button
							type="button"
							onclick={addSocialMedia}
							class="text-primary hover:text-primary/80 flex items-center gap-1 text-sm font-medium transition"
						>
							<iconify-icon icon="mynaui:plus-solid" width="24" height="24"></iconify-icon>
							Add
						</button> -->
						<Button
							otherClasses="cursor-pointer"
							type="button"
							leadingIcon="mynaui:plus-solid"
							label="Add"
							color="ghost"
							on:click={addSocialMedia}
						/>
					</div>
					<div class="space-y-3">
						<div class="flex w-full flex-row gap-2">
							<div class="flex-1">
								<select
									bind:value={platform}
									onchange={(e: any) => updateSocialMedia('platform', e.target.value)}
									class="focus:ring-primary w-full rounded-md border py-2 text-black transition focus:ring-2 focus:outline-none"
								>
									<option value="">Select Platform</option>
									{#each socialPlatforms as platform}
										<option value={platform}>{platform}</option>
									{/each}
								</select>
							</div>

							<div class="flex-1">
								<input
									type="text"
									bind:value={handle}
									onchange={(e: any) => updateSocialMedia('handle', e.target.value)}
									placeholder="@username"
									class="w-full rounded-md border py-2 text-black transition focus:ring-2 focus:ring-primary-600 focus:outline-none"
								/>
							</div>
						</div>

						{#each socialMedias as social, index (index)}
							<div class="flex items-center gap-2">
								<!-- {#if socialMedias.length > 1} -->
								<!-- <button
										type="button"
										onclick={() => removeSocialMedia(index)}
										class="text-destructive hover:bg-destructive/10 rounded-lg p-2 transition"
									>
										<iconify-icon icon="material-symbols:cancel-outline" width="24" height="24"
										></iconify-icon>
										s
									</button> -->
								<Button
									otherClasses="cursor-pointer"
									type="button"
									leadingIcon="material-symbols:cancel-outline"
									label=""
									color="ghost"
									on:click={() => removeSocialMedia(index)}
								/>
								<!-- {/if} -->
							</div>
						{/each}
					</div>
				</fieldset>

				<!-- Messages -->
				{#if submitMessage}
					<div
						class={`rounded-lg p-4 ${submitMessage.includes('successfully') ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}
					>
						{submitMessage}
					</div>
				{/if}

				<!-- Submit Button -->
				<button
					type="submit"
					disabled={isSubmitting}
					class="text-primary-foreground w-full rounded-lg bg-primary-600 px-6 py-3 font-semibold transition hover:bg-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
				>
					{isSubmitting ? 'Saving...' : 'Save Customer'}
				</button>
			</div>
		</Form>
	</div>
</div>
