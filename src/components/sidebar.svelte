<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import type { IMenuItem } from '$lib/types';

	let { items, hideSidebar } = $props();

	let activePage = $derived(page.url.pathname);

	console.log('ac', activePage);

	const name = (str: string) => {
		if (str) {
			const parts = str.split('/');
			console.log('str', parts[2]);
			return parts[2];
		}
	};

	// let items: IMenuItem[] = routesItems;
	let activeItem = $state(items[0]?.id || null);
	let isCollapsed = $state(hideSidebar);

	function handleItemClick(item: IMenuItem) {
		activeItem = item.id;
		goto(item.path);
	}

	function toggleCollapse() {
		isCollapsed = !isCollapsed;
	}
</script>

<!-- Desktop Sidebar (left side) + Mobile Bottom Menu -->
<div class="flex min-h-screen flex-col md:flex-row">
	<!-- Desktop Sidebar - Hidden on mobile -->
	<nav
		class="hidden bg-gray-900 text-white md:flex md:flex-col {hideSidebar
			? 'md:w-20'
			: 'md:w-64'} gap-2 p-4 transition-all duration-300"
	>
		<div class="mb-6 flex items-center justify-between">
			{#if !hideSidebar}
				<h1 class="ml-6 text-2xl font-bold text-primary-600">T'Bakes</h1>
			{/if}
			<!-- <button
				onclick={toggleCollapse}
				class="ml-auto rounded-lg p-2 transition-colors duration-200 hover:bg-gray-800"
				title={hideSidebar ? 'Expand menu' : 'Collapse menu'}
			>
				<span class="text-xl">{hideSidebar ? '→' : '←'}</span>
			</button> -->
		</div>

		{#each items as item (item.id)}
			{@const active = name(activePage) === name(item.path ?? '')}
			<button
				onclick={() => handleItemClick(item)}
				class:bg-primary-600={active}
				class="flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 transition-colors duration-200"
				title={hideSidebar ? item.title : ''}
			>
				<!-- <span class="text-xl">{item.icon}</span> -->
				<iconify-icon icon={item.icon} class="text-white" style="font-size: 20px;"></iconify-icon>
				{#if !hideSidebar}
					<span class="font-medium whitespace-nowrap">{item.title}</span>
				{/if}
			</button>
		{/each}
	</nav>

	<!-- Mobile Bottom Menu - Visible only on mobile -->
	<nav
		class="fixed right-0 bottom-0 left-0 overflow-auto border-t border-gray-800 bg-gray-900 md:hidden"
	>
		<div class="flex h-20 items-center justify-around">
			{#each items as item (item.id)}
				{@const active = name(activePage) === name(item.path ?? '')}
				<button
					type="button"
					class:bg-primary-600={active}
					class:rounded-md={active}
					onclick={() => handleItemClick(item)}
					class="flex cursor-pointer flex-col items-center justify-center gap-1 px-4 py-2 transition-colors duration-200"
				>
					<iconify-icon icon={item.icon} class="text-white" style="font-size: 20px;"></iconify-icon>
					<span class="text-xs font-medium">{item.title}</span>
				</button>
			{/each}
		</div>
	</nav>

	<!-- Main Content Area -->
	<!-- <main class="flex-1 p-4 pb-24 md:p-8 md:pb-0">
		{@render children()}
	</main> -->
</div>
