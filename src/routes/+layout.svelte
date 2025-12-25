<script lang="ts">
	import '../app.css';
	import 'iconify-icon';
	import favicon from '$lib/assets/favicon.svg';
	import { Toaster } from 'svelte-french-toast';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Toaster
	toastOptions={{
		style: 'background: #363636; color: #fff;'
	}}
/>

{@render children?.()}
