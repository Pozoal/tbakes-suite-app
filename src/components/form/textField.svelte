<script lang="ts" context="module">
	function formatInput(value: string, type: string | null, pattern: string | null) {
		// console.log("formatting", { value, type, pattern })
		if (!value) return '';
		if (!type) return value;
		switch (type) {
			case 'number':
				const v = +value;
				if (isNaN(v)) return '';
				return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
			default:
				return value;
		}
	}

	function getNestedValue<T extends Record<string, any>>(obj: T, path: string): any {
		return path
			.split('.')
			.reduce((acc: any, key: string) => (acc && acc[key] !== undefined ? acc[key] : ''), obj);
	}
</script>

<script lang="ts">
	import { nanoid } from 'nanoid';
	import { createEventDispatcher, getContext } from 'svelte';
	import { fade } from 'svelte/transition';
	import { key } from './form';

	export let hidden = false;
	export let label: string = '';
	export let name: string = '';
	export let required: Boolean = false;
	export let placeholder: string = '';
	export let otherClasses = '';
	export let readonly = false;
	export let type: 'text' | 'number' | 'password' = 'text';
	export let pattern = '';
	export let contextKey: symbol | null = null;

	// export let value = '';

	const { touched, errors, data, setData }: any = getContext(contextKey || key);

	let id = nanoid();
	let dispatch = createEventDispatcher();

	function onChange() {
		dispatch('change', { name, value: $data[name] });
	}

	const handleInput = (event: any) => {
		dispatch('input', event.target.value);
	};

	$: hasError = $touched[name] && $errors[name]?.length;
	$: error = $errors[name]?.join(', ');

	$: if ($$restProps?.makeSelect && name) {
		dispatch('makeSelect', { name, props: $$restProps });
	}
</script>

{#if !hidden}
	<fieldset class="relative flex flex-col gap-1.5 {otherClasses}">
		<abbr class="text-sm font-medium text-white dark:text-white">
			{label}
			{#if required}
				<span class="pl-1 text-red-500">*</span>
			{/if}
		</abbr>

		{#if readonly}
			<div class="min-h-[42px] rounded-md border border-gray-300 bg-gray-100 p-2">
				<span>{formatInput(getNestedValue($data, name) || '', type, pattern)}</span>
			</div>
		{:else}
			<input
				class:error={hasError}
				class:success={!readonly && !hasError && $touched[name]}
				class:touched={!readonly && $touched[name]}
				class:readonly
				class="h-[38.4px] w-full rounded border-gray-300 text-black placeholder:text-gray-500/80 focus:ring-primary-600 disabled:bg-gray-50 dark:shadow-transparent"
				{placeholder}
				{readonly}
				{id}
				value={getNestedValue($data, name) || ''}
				on:change={onChange}
				{type}
				{name}
				{...$$restProps}
			/>
		{/if}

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
{/if}

<style>
	@reference "tailwindcss";

	.v-error-container:hover .v-error-message {
		display: block !important;
	}
	.error {
		@apply border-red-600;
	}
	.success {
		@apply border-blue-600;
	}
	.readonly {
		@apply bg-[#f1f1f1];
	}
</style>
