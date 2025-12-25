<script lang="ts">
	import { getCustomers } from '$svc/customer';
	import { onMount } from 'svelte';
	import toast from 'svelte-french-toast';
	import { showError, showInfo } from '../../utils';
	import type { Customer } from '../../models/customers';
	import Loader from '$cmps/loader.svelte';
	import { goto } from '$app/navigation';
	import Button from '$cmps/button.svelte';

	let search = '';
	let data: Customer[] | undefined = $state<Customer[]>([] as Customer[]);
	let loading = $state(true);

	let actionButtons = [
		{
			name: 'Edit',
			icon: 'flowbite:edit-outline'
		},
		{
			name: 'Delete',
			icon: 'flowbite:trash-bin-outline'
		}
	];

	onMount(async () => {
		loading = true;
		try {
			const response = await getCustomers();
			if (!response.success) {
				showInfo(response.message ?? 'An error occurred');
			}
			data = response.result;
			console.log('data', data);
		} catch (e: any) {
			showError(e);
		} finally {
			loading = false;
		}
	});
</script>

<!-- Page container -->
<div class="p-4 text-white sm:p-6 md:p-8">
	<div class="mx-auto w-full max-w-6xl space-y-6">
		<!-- Header -->
		<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
					<li class="flex items-center">
						<span class="text-sm">Customers</span>
					</li>
				</ul>
			</div>

			<button
				type="button"
				onclick={() => goto('customers/form')}
				class="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-500"
			>
				<iconify-icon icon="mdi:plus" class="text-lg"></iconify-icon>
				<span>Add Customer</span>
			</button>
			<!-- <Button
				label="Add Customer"
				type="button"
				color="primary"
				leadingIcon="mdi:plus"
				on:click={() => goto('customers/form')}
			/> -->
		</div>

		<!-- Search Bar -->
		<div class="flex flex-col gap-3 sm:flex-row sm:items-center">
			<div class="relative w-full flex-1">
				<iconify-icon icon="mdi:magnify" class="absolute top-2.5 left-3 text-lg text-gray-400"
				></iconify-icon>
				<input
					type="text"
					bind:value={search}
					placeholder="Search by name or phone number"
					class="w-full rounded-lg border border-gray-600 bg-white/10 py-2 pr-4 pl-10 text-sm text-white placeholder-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500 focus:outline-none"
				/>
			</div>

			<div class="flex items-center gap-2">
				<button class="rounded-lg p-2 hover:bg-white/10" aria-label="Filter">
					<iconify-icon icon="mdi:filter-variant" class="text-lg"></iconify-icon>
				</button>
				<button class="rounded-lg p-2 hover:bg-white/10" aria-label="Favorites">
					<iconify-icon icon="mdi:star-outline" class="text-lg"></iconify-icon>
				</button>
			</div>
		</div>

		<!-- Hosting Plans -->

		{#if loading}
			<Loader />
		{:else}
			<div class="rounded-xl border border-gray-700 bg-[#1E293B] p-4 shadow-md sm:p-6">
				<!-- <h2 class="mb-4 text-lg font-semibold">{plan.name}</h2> -->

				<div class="space-y-4">
					{#each data as customer, i}
						<div
							class="flex flex-col gap-3 border-t border-gray-700 pt-4 md:flex-row md:items-center md:justify-between"
							class:border-t={i > 0}
						>
							<!-- Website info -->
							<div class="space-y-1">
								<div class="flex flex-wrap items-center gap-2 font-medium">
									<!-- <iconify-icon icon="mdi:wordpress" class="text-xl text-white"></iconify-icon> -->
									<p class="text-[15px] break-all hover:underline">
										{customer.name}
									</p>
								</div>

								<div class="flex flex-row space-x-1">
									<p class="text-sm text-gray-400">
										Phone Number: <strong class="text-white">{customer.phoneNumbers}</strong>.
									</p>

									<p class="text-sm text-gray-400">
										Address: <strong class="text-white">{customer.address}</strong>
									</p>
								</div>
								<!-- {#if site.isTemporary}
							{/if} -->
							</div>

							<!-- Tools -->
							<div class="flex flex-wrap items-center gap-2">
								{#each actionButtons as button}
									<button
										class="flex items-center gap-1 rounded-lg border border-gray-600 px-3 py-1.5 text-sm hover:bg-white/10"
									>
										<iconify-icon icon={button.icon} class="text-base text-white"></iconify-icon>
										<span>{button.name}</span>
									</button>
								{/each}

								<button class="rounded-full p-2 hover:bg-white/10" aria-label="More options">
									<iconify-icon icon="mdi:dots-vertical" class="text-lg"></iconify-icon>
								</button>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</div>
</div>
