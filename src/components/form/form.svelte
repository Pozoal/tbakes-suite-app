<script lang="ts" context="module">
	export interface ISubmitContext<T> {}
	export interface ISubmitArgs<T> {
		values: T;
		context: ISubmitContext<T>;
	}
</script>

<script lang="ts">
	import { createForm } from 'felte';
	import { createEventDispatcher, onDestroy, onMount, setContext } from 'svelte';
	import { key } from './form';
	import { validator } from '@felte/validator-zod';
	import * as z from 'zod';

	// Props
	export let schema: any = z.object({});
	export let transform: (values: any) => any = (values) => values;
	export let initialValues: any = {};
	export let contextKey: symbol | null = null;

	const dispatch = createEventDispatcher();

	// Initialize form
	const formInfo = createForm({
		onSubmit: (values: any, context: any) => {
			dispatch('submit', { values, context });
		},
		extend: validator({ schema }),
		transform,
		initialValues
	});

	// Provide context
	setContext(key, formInfo);
	if (contextKey) setContext(contextKey, formInfo);

	// Destructure pieces
	const { form, data, setData, errors, isValid, setFields, handleSubmit } = formInfo;

	// Subscribe to data changes
	const unsubscribe = data.subscribe((values: any) => {
		dispatch('change', { values, isValid: $isValid, form: formInfo, data });
	});

	onMount(() => {
		queueMicrotask(() => dispatch('ready', formInfo));
	});

	onDestroy(() => {
		unsubscribe();
	});

	// Expose helpers
	export const updateWith = (newData: any) => {
		Object.keys(newData).forEach((k) => setFields(k, newData[k]));
	};
	export const submit = handleSubmit;
</script>

<!-- <form use:form {...$$restProps}>
	<slot let:initialValues let:isValid={$isValid} let:values={$data} />
</form> -->

<form use:form {...$$restProps}>
	<slot {initialValues} isValid={$isValid} values={$data} />
</form>
