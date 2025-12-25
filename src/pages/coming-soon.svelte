<script>
	let { routeName = 'Feature', message = 'Coming Soon' } = $props();

	let emailInput = $state('');
	let isSubscribed = $state(false);

	function handleSubscribe() {
		if (emailInput.trim()) {
			isSubscribed = true;
			setTimeout(() => {
				emailInput = '';
				isSubscribed = false;
			}, 3000);
		}
	}
</script>

<div
	class="flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 py-12"
>
	<div class="w-full max-w-2xl text-center">
		<!-- Animated Background Elements -->
		<div class="pointer-events-none absolute inset-0 overflow-hidden">
			<div
				class="absolute top-20 left-10 h-72 w-72 animate-pulse rounded-full bg-primary-500 opacity-10 mix-blend-multiply blur-3xl filter"
			></div>
			<div
				class="bg-primary-400 absolute right-10 bottom-20 h-72 w-72 animate-pulse rounded-full opacity-10 mix-blend-multiply blur-3xl filter"
				style="animation-delay: 2s;"
			></div>
		</div>

		<!-- Content -->
		<div class="relative z-10">
			<!-- Route Badge -->
			<div class="mb-6 inline-block">
				<span
					class="bg-opacity-10 border-opacity-30 rounded-full border border-primary-500 bg-primary-500 px-4 py-2 text-sm font-medium text-white"
				>
					{routeName}
				</span>
			</div>

			<!-- Main Heading -->
			<h1 class="mb-6 text-5xl leading-tight font-bold text-white md:text-6xl">
				{message}
			</h1>

			<!-- Description -->
			<p class="mx-auto mb-12 max-w-xl text-xl leading-relaxed text-gray-400">
				We're working hard to bring you something amazing. Get notified when we launch.
			</p>
		</div>
	</div>
</div>

<style>
	@keyframes pulse {
		0%,
		100% {
			opacity: 0.1;
		}
		50% {
			opacity: 0.2;
		}
	}

	:global(.animate-pulse) {
		animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
	}
</style>
