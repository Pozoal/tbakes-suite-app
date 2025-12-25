<script lang="ts">
	import { getContext, createEventDispatcher } from 'svelte';
	import { fade } from 'svelte/transition';
	import { key } from './form';
	import { nanoid } from 'nanoid';

	export let name = '';
	export let label = name;
	export let required = false;
	export let value = '';
	export let readonly = false;
	export let type: 'radio' | 'checkbox';

	let id = nanoid();
	let dispatch = createEventDispatcher();

	const { touched, errors, data }: any = getContext(key);

	function onChange() {
		dispatch('change', { name, value: $data[name] });
	}

	$: hasError = $touched[name] && $errors[name]?.length;
	$: error = $errors[name]?.join(', ');
</script>

<fieldset class="relative flex flex-col gap-1.5">
	<div class="flex items-center gap-2">
		<input
			{type}
			class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
			{name}
			{id}
			on:change={onChange}
			{value}
			disabled={readonly}
		/>
		<label for={id} class="  font-medium">
			{label}
			{#if required}
				<span class="pl-1 text-red-500">*</span>
			{/if}
		</label>
	</div>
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
