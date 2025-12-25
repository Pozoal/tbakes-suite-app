<script lang="ts">
	import { activePage, breadCrumb } from '$data/appStore';
	import CustomerTable from '$modules/customers/pageTable.svelte';

	$activePage = {
		title: 'Customers',
		showBreadCrumb: false
	};

	breadCrumb.addToLastIndex([{ label: 'Customers', path: '/main/customers' }]);
</script>

<CustomerTable />
