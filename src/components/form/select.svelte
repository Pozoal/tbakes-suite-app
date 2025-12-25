<script lang="ts" context="module">
	//extract error message from various error formats
	const getErrorMessage = (errorData: any): string | null => {
		if (!errorData) return null;

		// If already a string, return it
		if (typeof errorData === 'string') {
			return errorData;
		}

		// If an array, process each item
		if (Array.isArray(errorData)) {
			const processedErrors = [];

			for (const item of errorData) {
				if (typeof item === 'string' && item.trim()) {
					processedErrors.push(item);
				} else if (typeof item === 'object' && item !== null) {
					// if it's an empty object
					const keys = Object.keys(item);
					if (keys.length === 0) {
						// Empty object - skip it
						continue;
					}

					// extract meaningful error message from object
					if (item.message) processedErrors.push(item.message);
					else if (item.error) processedErrors.push(item.error);
					else if (item.text) processedErrors.push(item.text);
					else {
						// get first string property value
						const values = Object.values(item);
						const firstStringValue = values.find((val) => typeof val === 'string' && val.trim());
						if (firstStringValue) processedErrors.push(firstStringValue as string);
					}
				}
			}

			return processedErrors.length > 0 ? processedErrors.join(', ') : null;
		}

		// If an object, try to extract meaningful error message
		if (typeof errorData === 'object') {
			// if it's an empty object
			const keys = Object.keys(errorData);
			if (keys.length === 0) return null;

			// Common error object patterns
			if (errorData.message) return errorData.message;
			if (errorData.error) return errorData.error;
			if (errorData.text) return errorData.text;

			// If it has a meaningful toString method
			if (errorData.toString && errorData.toString() !== '[object Object]') {
				return errorData.toString();
			}

			// Last: extract first property value that's a string
			const values = Object.values(errorData);
			const firstStringValue = values.find((val) => typeof val === 'string' && val.trim());
			if (firstStringValue) return firstStringValue as string;
		}

		return null;
	};
</script>

<script lang="ts">
	import { getContext, onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { key } from './form';
	import Svelecte from 'svelecte';
	import _ from 'lodash';
	import { nanoid } from 'nanoid';

	export let name = '';
	export let label = '';
	export let noLabel = false;
	export let required = false;
	export let readonly = false;
	export let placeholder = '';
	export let options: any[] = [];
	export let valueAsObject = false;
	export let creatable = false;
	export let multiple = false;
	export let searchable = true;
	export let labelAsValue = false;
	export const updateSelection = onUpdateSelection;
	export let contextKey: symbol | null = null;

	let id = nanoid();
	let el: any;

	const { touched, errors, data }: any = getContext(contextKey || key);

	let value = $data[name];
	let ready = false;

	$: hasError = $touched[name] && $errors[name] && getErrorMessage($errors[name]) !== null;
	$: error = getErrorMessage($errors[name]);

	// reset the value and make it stick
	$: if (el && options.length && !ready) {
		if (Array.isArray(value)) {
			el.setSelection([]);
			setTimeout(() => el.setSelection([...value], true), 0);
		}
		ready = true;
	}

	function onUpdateSelection(selection: any) {
		$data[name] = selection;
	}
</script>

<fieldset class="flex flex-col gap-2">
	<label for={id} class=" text-gray-600 dark:text-white">
		{label}
		{#if required}
			<span class="pl-1 text-red-500">*</span>
		{/if}
	</label>
	<Svelecte
		bind:this={el}
		bind:value={$data[name]}
		{name}
		{options}
		{required}
		{creatable}
		{valueAsObject}
		{placeholder}
		inputId={id}
		{multiple}
		{searchable}
		disabled={readonly}
		onChange={updateSelection}
		{...$$restProps}
	/>
	{#if hasError}
		<div transition:fade class="flex items-center gap-1 pt-1 text-sm" class:text-red-600={hasError}>
			<iconify-icon icon="solar:danger-circle-bold-duotone"></iconify-icon>
			{error}
		</div>
	{/if}
</fieldset>
