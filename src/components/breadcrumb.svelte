<script lang="ts">
	import type { IBreadCrumb } from '$lib/types';
	import { createEventDispatcher } from 'svelte';

	export let breadcrumbs: IBreadCrumb[] = [];
	export let activeBreadCrumb = '';
	const dispatch = createEventDispatcher();
</script>

<nav class="text-sm" aria-label="Breadcrumb">
	<ol class="flex flex-wrap items-center gap-1 sm:gap-2">
		{#each breadcrumbs as { label, path }, i}
			<!-- <li class="flex items-center gap-1 sm:gap-2">
				{#if i === 0}
					<a href={path} class="flex items-center gap-1 hover:underline">
						<iconify-icon icon="mdi:home-outline" class="text-base"></iconify-icon>
						<span>{label}</span>
					</a>
				{:else}
					<span class="opacity-70">/</span>
					<span class="font-medium text-primary-600">{label}</span>
				{/if}
			</li> -->
			<li>
				<button
					on:click={() => dispatch('click', { label, path, i })}
					class="capitalize"
					class:text-blue-500={activeBreadCrumb === label}
					class:text-gray-500={activeBreadCrumb !== label}
					class:hover:text-gray-400={activeBreadCrumb !== label}
					class:cursor-default={activeBreadCrumb === label}
				>
					<!-- <span class:text-white={i === 0} class="flex">
						{#if i === 0}
							<iconify-icon icon="mdi:home-outline" class="text-base"></iconify-icon>
						{/if}
						{label}
					</span> -->
					{label}
				</button>
			</li>
			<!-- <li><i class="bx bx-chevron-right"></i></li> -->
			<!-- <span class="opacity-70">/</span> -->
			{#if i !== breadcrumbs.length - 1}
				<iconify-icon
					icon="ri:arrow-right-double-line"
					class="dark:text-gray-500"
					style="font-size:18px"
				></iconify-icon>
				<!-- <span class="opacity-70">/</span> -->
			{/if}
		{/each}
	</ol>
</nav>
