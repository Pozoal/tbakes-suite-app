<script lang="ts" context="module">
	// Extract error message from various error formats
	const getErrorMessage = (errorData: any): string | null => {
		if (!errorData) return null;

		if (typeof errorData === 'string') return errorData;

		if (Array.isArray(errorData)) {
			const processedErrors: string[] = [];
			for (const item of errorData) {
				if (typeof item === 'string' && item.trim()) {
					processedErrors.push(item);
				} else if (typeof item === 'object' && item !== null) {
					const keys = Object.keys(item);
					if (keys.length === 0) continue;

					if (item.message) processedErrors.push(item.message);
					else if (item.error) processedErrors.push(item.error);
					else if (item.text) processedErrors.push(item.text);
					else {
						const values = Object.values(item);
						const firstStringValue = values.find((val) => typeof val === 'string' && val.trim());
						if (firstStringValue) processedErrors.push(firstStringValue as string);
					}
				}
			}
			return processedErrors.length > 0 ? processedErrors.join(', ') : null;
		}

		if (typeof errorData === 'object') {
			const keys = Object.keys(errorData);
			if (keys.length === 0) return null;

			if (errorData.message) return errorData.message;
			if (errorData.error) return errorData.error;
			if (errorData.text) return errorData.text;

			if (errorData.toString && errorData.toString() !== '[object Object]') {
				return errorData.toString();
			}

			const values = Object.values(errorData);
			const firstStringValue = values.find((val) => typeof val === 'string' && val.trim());
			if (firstStringValue) return firstStringValue as string;
		}

		return null;
	};
</script>

<script lang="ts">
	import { getContext } from 'svelte';
	import { fade } from 'svelte/transition';
	import { key } from './form';
	import Select from 'svelte-select';
	import { nanoid } from 'nanoid';

	export let name = '';
	export let label = '';
	export let noLabel = false;
	export let required = false;
	export let readonly = false;
	export let placeholder = '';
	export let options: any[] = [];
	export let valueAsObject = false; // not directly supported in svelte-select
	export let multiple = false;
	export let searchable = true;
	export let contextKey: symbol | null = null;

	let id = nanoid();

	// felte context
	const { touched, errors, data }: any = getContext(contextKey || key);

	// derive current value
	let value = $data[name];

	$: hasError = $touched[name] && $errors[name] && getErrorMessage($errors[name]) !== null;
	$: error = getErrorMessage($errors[name]);

	function onSelectChange(selected: any) {
		$data[name] = multiple ? selected : (selected ?? null);
	}
</script>

<fieldset class="flex flex-col gap-2">
	{#if !noLabel}
		<label for={id} class="text-gray-600 dark:text-white">
			{label}
			{#if required}
				<span class="pl-1 text-red-500">*</span>
			{/if}
		</label>
	{/if}

	<Select
		{id}
		{name}
		items={options}
		bind:value
		{multiple}
		clearable={true}
		{searchable}
		disabled={readonly}
		{placeholder}
		on:select={(e) => onSelectChange(e.detail)}
	/>

	{#if hasError}
		<div transition:fade class="flex items-center gap-1 pt-1 text-sm text-red-600">
			<iconify-icon icon="solar:danger-circle-bold-duotone"></iconify-icon>
			{error}
		</div>
	{/if}
</fieldset>
