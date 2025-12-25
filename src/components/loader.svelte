<script lang="ts">
</script>

<div class="flex h-full flex-col items-center justify-center pt-10">
	<div class="relative flex items-center justify-center">
		<div
			class="h-16 w-16 animate-spin rounded-full border-4 border-purple-400 border-t-transparent"
		></div>
		<div
			class="animate-spin-slow absolute h-20 w-20 rounded-full border-4 border-pink-400 border-t-transparent"
		></div>
		<div
			class="animate-spin-reverse absolute h-24 w-24 rounded-full border-4 border-yellow-400 border-t-transparent"
		></div>
	</div>

	<h1
		class="mt-6 animate-pulse bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-3xl font-bold text-transparent"
	>
		T’bakes
	</h1>
</div>

<style>
	.animate-spin-slow {
		animation: spin 3s linear infinite;
	}
	.animate-spin-reverse {
		animation: spin 2.5s linear infinite reverse;
	}
</style>
