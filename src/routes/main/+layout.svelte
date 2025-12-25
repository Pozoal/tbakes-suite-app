<script lang="ts">
	import Navbar from '$cmps/navbar.svelte';
	import Sidemenu from '$cmps/sidebar.svelte';
	import { routesItems } from '$data/menu';
	import { activePage, breadCrumb } from '$data/appStore';
	import BreadCrumb from '$cmps/breadcrumb.svelte';
	import { goto } from '$app/navigation';

	const menuItems = routesItems;
	let hideSidebar = false;
	$: activeBreadCrumb = $breadCrumb[$breadCrumb.length - 1].label;

	console.log('bc', $breadCrumb);

	function optionClicked({ detail }: any) {
		const { index, path } = detail;
		breadCrumb.removeFromFront(index);
		goto(path);
	}
</script>

<div class="flex h-screen overflow-hidden bg-gray-900 text-white">
	<!-- Sidebar -->
	<Sidemenu items={menuItems} {hideSidebar} />

	<!-- Main content area -->
	<div class="flex flex-1 flex-col">
		<!-- Navbar -->
		<Navbar bind:hideSidebar />

		<!-- Page content (this renders each route) -->
		<main class="flex-1 overflow-y-auto rounded-md bg-gray-800 p-6">
			<!-- <div class="">
				<div class="flex justify-center">
					<BreadCrumb breadcrumbs={$breadCrumb} {activeBreadCrumb} on:click={optionClicked} />
				</div>
			</div> -->
			<slot />
		</main>
	</div>
</div>

<style>
	:global(body) {
		background-color: #111827;
		color: #ffffff;
	}
</style>
