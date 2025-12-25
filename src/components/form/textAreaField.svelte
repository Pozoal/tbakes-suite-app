<script lang="ts">
	import { fade } from 'svelte/transition';
	import { getContext, createEventDispatcher } from 'svelte';
	import { nanoid } from 'nanoid';
	import { key } from './form';

	export let label: string = '';
	export let name: string = '';
	export let required: Boolean = false;
	export let placeholder: string = '';
	export let readonly = false;
	export let rows = 3;
	export let allowAutoSpan = false;
	export let contextKey: symbol | null = null;
	const { touched, errors, data }: any = getContext(contextKey || key);

	let id = nanoid();
	let dispatch = createEventDispatcher();

	function onChange() {
		dispatch('change', { name, value: $data[name] });
	}

	$: hasError = $touched[name] && $errors[name]?.length;
	$: error = $errors[name]?.join(', ');

	function autoExpandTextarea(event: any) {
		if (!allowAutoSpan) {
			return;
		}
		event.target.style.height = 'auto';
		event.target.style.height = event.target.scrollHeight + 'px';
	}
</script>

<fieldset class="relative flex flex-col gap-1.5">
	<label for={id} class=" text-gray-600 dark:text-white">
		{label}
		{#if required}
			<span class="pl-1 text-red-500">*</span>
		{/if}
	</label>

	<textarea
		class:error={hasError}
		class:success={!readonly && !hasError && $touched[name]}
		class:touched={!readonly && $touched[name]}
		class:readonly
		class="w-full rounded-[5px] border border-gray-300 px-3 py-2 text-black shadow shadow-gray-50 outline-transparent placeholder:text-gray-500/80 focus:outline-transparent focus:outline-none dark:shadow-transparent"
		{rows}
		{placeholder}
		{readonly}
		{id}
		value={$data[name] || ''}
		on:change={onChange}
		on:input={autoExpandTextarea}
		{name}
		{...$$restProps}
	></textarea>

	{#if hasError}
		<label
			for={id}
			transition:fade
			class="v-error-container absolute top-9 right-2 flex items-center gap-1 pt-1 text-sm"
			class:text-red-600={hasError}
		>
			<span class="v-error-message hidden backdrop-blur-sm">
				{error}
			</span>
			<iconify-icon
				icon="solar:danger-circle-bold-duotone"
				class="v-error-svg ml-auto cursor-pointer text-red-500 select-none hover:text-red-600"
				style="font-size: 18px;"
			></iconify-icon>
		</label>
	{/if}
</fieldset>

<style>
	@reference "tailwindcss";

	.error {
		@apply border-red-600;
	}
	.success {
		@apply border-green-600;
	}
	.readonly {
		@apply bg-[#f1f1f1];
	}
</style>
