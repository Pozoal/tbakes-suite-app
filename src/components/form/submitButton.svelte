<script lang="ts">
	export let isLoading = false;
	export let label = 'Submit';
	export let disabled = false;
</script>

<div>
	<button
		{disabled}
		type="submit"
		class="group relative flex w-full cursor-pointer justify-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm
         font-medium text-white transition-colors duration-200 hover:bg-blue-700 focus:ring-2 focus:ring-primary-500
         focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
	>
		{#if isLoading}
			<svg class="mr-3 -ml-1 h-5 w-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
				<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"
				></circle>
				<path
					class="opacity-75"
					fill="currentColor"
					d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
				></path>
			</svg>
			Submitting...
		{:else}
			{label}
		{/if}
	</button>
</div>
