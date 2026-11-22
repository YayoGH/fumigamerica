// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Las URLs del sitio anterior (.html) apuntan a las páginas nuevas.
	redirects: {
		'/terminos.html': '/terminos',
		'/FAQ.html': '/faq',
		'/insectos.html': '/insectos',
	},
});
