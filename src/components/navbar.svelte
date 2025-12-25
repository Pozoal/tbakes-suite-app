<script lang="ts">
	let isProfileOpen = $state(false);
	let isNotificationsOpen = $state(false);
	let searchQuery = $state('');

	// let { hideSidebar } = $props();
	let { hideSidebar = $bindable() } = $props();

	const notifications = [
		{ id: 1, message: 'New contact added', time: '5 min ago' },
		{ id: 2, message: 'Message from John', time: '1 hour ago' },
		{ id: 3, message: 'Profile updated', time: '2 hours ago' }
	];

	const profileMenuItems = [
		{ label: 'My Profile', icon: '👤' },
		{ label: 'Settings', icon: '⚙️' },
		{ label: 'Help & Support', icon: '❓' },
		{ label: 'Sign Out', icon: '🚪' }
	];

	function toggleProfile() {
		isProfileOpen = !isProfileOpen;
		isNotificationsOpen = false;
	}

	function toggleNotifications() {
		isNotificationsOpen = !isNotificationsOpen;
		isProfileOpen = false;
	}

	function handleSearch(e: any) {
		if (e.key === 'Enter') {
			console.log('Searching for:', searchQuery);
		}
	}
</script>

<!-- Created navbar component with profile dropdown and notifications -->
<nav class="sticky top-0 z-50 border-gray-800 bg-gray-900">
	<!-- <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"> -->
	<div class="mr-4 flex h-16 items-center justify-between">
		<!-- Logo -->
		<div class="flex items-center gap-3">
			<button
				onclick={() => (hideSidebar = !hideSidebar)}
				class="ml-auto rounded-lg p-2 transition-colors duration-200 hover:bg-gray-800"
				title={hideSidebar ? 'Expand menu' : 'Collapse menu'}
			>
				<span class="text-xl">{hideSidebar ? '→' : '←'}</span>
			</button>
			<!-- <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500">
				<span class="text-lg font-bold text-white">TB</span>
			</div>
			<span class="hidden text-lg font-semibold text-white sm:inline">TBakes</span> -->
		</div>

		<!-- Search Bar -->
		<div class="mx-8 hidden max-w-md flex-1 md:flex">
			<div class="relative w-full">
				<input
					type="text"
					placeholder="Search contacts..."
					bind:value={searchQuery}
					onkeydown={handleSearch}
					class="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:outline-none"
				/>
				<svg
					class="absolute top-2.5 right-3 h-5 w-5 text-gray-400"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
					></path>
				</svg>
			</div>
		</div>

		<!-- Right Section -->
		<div class="flex items-center gap-4">
			<!-- Notifications -->
			<div class="relative">
				<button
					aria-label="Notifications"
					onclick={toggleNotifications}
					class="relative p-2 text-gray-400 transition-colors hover:text-white"
				>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
						></path>
					</svg>
					<span class="absolute top-1 right-1 h-2 w-2 rounded-full bg-orange-500"></span>
				</button>

				<!-- Notifications Dropdown -->
				{#if isNotificationsOpen}
					<div
						class="absolute right-0 mt-2 w-80 overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-xl"
					>
						<div class="border-b border-gray-700 px-4 py-3">
							<h3 class="font-semibold text-white">Notifications</h3>
						</div>
						<div class="max-h-96 overflow-y-auto">
							{#each notifications as notification}
								<div
									class="cursor-pointer border-b border-gray-700 px-4 py-3 transition-colors last:border-b-0 hover:bg-gray-700"
								>
									<p class="text-sm text-white">{notification.message}</p>
									<p class="mt-1 text-xs text-gray-400">{notification.time}</p>
								</div>
							{/each}
						</div>
						<div class="border-t border-gray-700 px-4 py-3 text-center">
							<a
								href="/notifications"
								class="text-sm font-medium text-orange-500 hover:text-orange-400">View all</a
							>
						</div>
					</div>
				{/if}
			</div>

			<!-- Help -->
			<!-- <button aria-label="Help" class="p-2 text-gray-400 transition-colors hover:text-white">
				<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					></path>
				</svg>
			</button> -->

			<!-- Profile Dropdown -->
			<div class="relative">
				<button
					aria-label="Profile"
					onclick={toggleProfile}
					class="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-gray-800"
				>
					<div
						class="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600"
					>
						<span class="text-sm font-semibold text-white">JD</span>
					</div>
					<svg
						class="hidden h-4 w-4 text-gray-400 sm:block"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M19 14l-7 7m0 0l-7-7m7 7V3"
						></path>
					</svg>
				</button>

				<!-- Profile Dropdown Menu -->
				{#if isProfileOpen}
					<div
						class="absolute right-0 mt-2 w-48 overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-xl"
					>
						<div class="border-b border-gray-700 px-4 py-3">
							<p class="font-semibold text-white">John Doe</p>
							<p class="text-sm text-gray-400">john@example.com</p>
						</div>
						<div>
							{#each profileMenuItems as item}
								<button
									class="flex w-full items-center gap-2 px-4 py-2 text-left text-gray-300 transition-colors hover:bg-gray-700 hover:text-white"
								>
									<span>{item.icon}</span>
									<span class="text-sm">{item.label}</span>
								</button>
							{/each}
						</div>
					</div>
				{/if}
			</div>
		</div>
	</div>
	<!-- </div> -->
</nav>

<style>
	:global(body) {
		background-color: #111827;
	}
</style>
