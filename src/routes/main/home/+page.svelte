<script lang="ts">
	import ComingSoon from '$pages/coming-soon.svelte';
</script>

<!-- <ComingSoon routeName="Dashboard" /> -->

<div class="min-h-full overflow-auto p-4 sm:p-8">
	<div class="mx-auto max-w-7xl">
		<h1 class="mb-8 text-3xl font-bold text-white">Welcome to TBakes</h1>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
			<!-- Stats Cards -->
			<div class="rounded-lg border border-gray-700 bg-gray-800 p-6">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm text-gray-400">Total Contacts</p>
						<p class="mt-2 text-3xl font-bold text-white">1,234</p>
					</div>
					<div
						class="bg-opacity-20 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500"
					>
						<span class="text-2xl">👥</span>
					</div>
				</div>
			</div>

			<div class="rounded-lg border border-gray-700 bg-gray-800 p-6">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm text-gray-400">New This Week</p>
						<p class="mt-2 text-3xl font-bold text-white">42</p>
					</div>
					<div
						class="bg-opacity-20 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500"
					>
						<span class="text-2xl">✨</span>
					</div>
				</div>
			</div>

			<div class="rounded-lg border border-gray-700 bg-gray-800 p-6">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm text-gray-400">Messages</p>
						<p class="mt-2 text-3xl font-bold text-white">18</p>
					</div>
					<div
						class="bg-opacity-20 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500"
					>
						<span class="text-2xl">💬</span>
					</div>
				</div>
			</div>

			<div class="rounded-lg border border-gray-700 bg-gray-800 p-6">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm text-gray-400">Active Today</p>
						<p class="mt-2 text-3xl font-bold text-white">156</p>
					</div>
					<div
						class="bg-opacity-20 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500"
					>
						<span class="text-2xl">🔥</span>
					</div>
				</div>
			</div>
		</div>

		<!-- Recent Contacts -->
		<div class="mt-8 overflow-hidden rounded-lg border border-gray-700 bg-gray-800">
			<div class="border-b border-gray-700 px-6 py-4">
				<h2 class="text-xl font-bold text-white">Recent Contacts</h2>
			</div>
			<div class="overflow-x-auto">
				<table class="w-full">
					<thead class="bg-gray-700">
						<tr>
							<th class="px-6 py-3 text-left text-sm font-semibold text-gray-300">Name</th>
							<th class="px-6 py-3 text-left text-sm font-semibold text-gray-300">Email</th>
							<th class="px-6 py-3 text-left text-sm font-semibold text-gray-300">Phone</th>
							<th class="px-6 py-3 text-left text-sm font-semibold text-gray-300">Status</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-700">
						{#each Array(5) as _, i}
							<tr class="transition-colors hover:bg-gray-700">
								<td class="px-6 py-4 text-sm text-white">Contact {i + 1}</td>
								<td class="px-6 py-4 text-sm text-gray-400">contact{i + 1}@example.com</td>
								<td class="px-6 py-4 text-sm text-gray-400"
									>+1 (555) 000-{String(i).padStart(4, '0')}</td
								>
								<td class="px-6 py-4 text-sm">
									<span
										class="bg-opacity-20 rounded-full bg-green-500 px-3 py-1 text-xs font-medium text-green-400"
										>Active</span
									>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</div>
