import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import path from 'path';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter(),
		alias: {
			$svc: path.resolve('.', 'src', 'services'),
			$cmps: path.resolve('.', 'src', 'components'),
			$modules: path.resolve('.', 'src', 'modules'),
			$pages: path.resolve('.', 'src', 'pages'),
			$data: path.resolve('.', 'src', 'data'),
			$lib: path.resolve('.', 'src', 'lib'),
			$assets: path.resolve('.', 'src', 'assets'),
			$routes: path.resolve('.', 'src', 'routes')
		}
	}
};

export default config;
