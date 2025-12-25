<script lang="ts">
	import { goto } from '$app/navigation';
	import { isAuthenticated } from '$lib/stores/auth';
	import Login from '../modules/login/index.svelte';

	$effect(() => {
		if ($isAuthenticated) {
			goto('/dashboard');
		} else {
			goto('/auth/login');
		}
	});
</script>
