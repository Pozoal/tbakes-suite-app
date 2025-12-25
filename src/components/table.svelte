<script lang="ts">
	// I will have the data, the columns, the selectors, the action buttons, and a control for paginating(show more data), there will also be a way to search
	interface ITableColumn {
		name: string;
		id: number;
		accessor?: string | string[] | ((row: any) => any);
	}

	interface IActionList {
		name: string;
		icon?: string;
		otherClasses?: string;
		visible?: (row: any) => boolean;
	}
	let search = '';
	const { items, columns, actionButtons, tableHeader } = $props();
</script>

<div class="flex flex-col gap-3 sm:flex-row sm:items-center">
	<div class="relative w-full flex-1">
		<iconify-icon icon="mdi:magnify" class="absolute top-2.5 left-3 text-lg text-gray-400"
		></iconify-icon>
		<input
			type="text"
			bind:value={search}
			placeholder="Search by domain, email, or name"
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
<div class="rounded-xl border border-gray-700 bg-[#1E293B] p-4 shadow-md sm:p-6">
	{#if tableHeader != ''}
		<h2 class="mb-4 text-lg font-semibold">{tableHeader}</h2>
	{/if}

	<div class="space-y-4">
		{#each items as site}
			<div
				class="flex flex-col gap-3 border-gray-700 pt-4 md:flex-row md:items-center md:justify-between"
				class:border-t={tableHeader != ''}
			>
				<!-- Website info -->
				<div class="space-y-1">
					<div class="flex flex-wrap items-center gap-2 font-medium">
						<iconify-icon icon="mdi:wordpress" class="text-xl text-white"></iconify-icon>
						<a href="/" class="text-[15px] break-all hover:underline">{site.title}</a>
					</div>

					{#if site.isTemporary}
						<p class="text-sm text-gray-400">
							Current domain is temporary.
							<a href="/" class="font-medium text-violet-400 hover:underline">Connect domain</a>
						</p>
					{/if}
				</div>

				<!-- Tools -->
				<div class="flex flex-wrap items-center gap-2">
					{#each site.tools as tool}
						<a
							href="/"
							class="rounded-lg border border-gray-600 px-3 py-1.5 text-sm hover:bg-white/10"
							>{tool}</a
						>
					{/each}

					<button class="rounded-full p-2 hover:bg-white/10" aria-label="More options">
						<iconify-icon icon="mdi:dots-vertical" class="text-lg"></iconify-icon>
					</button>
				</div>
			</div>
		{/each}
	</div>
</div>
