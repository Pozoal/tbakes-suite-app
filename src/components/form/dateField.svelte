<script lang="ts">
	import { getContext, createEventDispatcher } from 'svelte';
	import { fade } from 'svelte/transition';
	import { key } from './form';
	import { nanoid } from 'nanoid';
	import Flatpickr from 'svelte-flatpickr';
	import 'flatpickr/dist/flatpickr.css';
	import { cn } from '$lib/utils';

	export let name = '';
	export let label = '';
	export let required = false;
	export let readonly = false;
	export let placeholder = '';
	export let enableTime = false;
	export let noCalendar = false;
	export let dateFormat = enableTime ? 'd-m-Y H:i' : 'd-M-Y';
	export let altFormat = enableTime ? 'd-m-Y H:i' : 'd-M-Y'; // enableTime ? "F j, Y" : "F j, Y H:i" // "Y-m-d H:i" //
	export let altInput = true;
	export let weekNumbers = false;
	export let mode: 'single' | 'multiple' | 'range' = 'single';
	export let otherClasses = '';
	export let contextKey: symbol | null = null;
	export let minDate: string | Date | null = null;

	let id = nanoid();
	let pickerId = nanoid();
	let fullPickerId = `#${pickerId}`;
	let dispatch = createEventDispatcher();
	const { touched, errors, data }: any = getContext(contextKey || key);

	let formattedValue: any;

	const options = {
		mode,
		enableTime,
		noCalendar,
		dateFormat,
		altFormat,
		altInput,
		weekNumbers,
		element: fullPickerId,
		minDate,
		onChange(selectedDates: any, dateStr: any) {
			// console.log('changed', { name, selectedDates, dateStr });
		}
	};

	function handleChange(event: any) {
		const [selectedDates, dateStr] = event.detail;
		dispatch('change', { selectedDates, dateStr });
	}

	$: hasError = $touched[name] && $errors[name]?.length;
	$: error = $errors[name]?.join(', ');

	// todo: how to add additional classes
</script>

<fieldset class="relative flex flex-col gap-1.5">
	<label for={id} class=" text-gray-600 dark:text-white" class:hidden={!label}>
		{label}
		{#if required}
			<span class="pl-1 text-red-500">*</span>
		{/if}
	</label>

	<Flatpickr
		{options}
		bind:value={$data[name]}
		bind:formattedValue
		on:change={handleChange}
		{placeholder}
		{name}
		{readonly}
		class={cn(
			'h-[38.4px] w-full cursor-pointer rounded-[5px] border border-solid border-gray-300 placeholder:font-thin disabled:cursor-default',
			otherClasses
		)}
	/>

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
			/>
		</label>
	{/if}
</fieldset>
