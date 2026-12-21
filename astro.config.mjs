// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://ujivo.com',
	i18n: {
		defaultLocale: 'sr',
		locales: ['sr', 'ru', 'en'],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'sr',
				locales: {
					sr: 'sr',
					ru: 'ru',
					en: 'en',
				},
			},
			filter: (page) => {
				const pathname = new URL(page).pathname;
				return pathname !== '/sr' && pathname !== '/sr/';
			},
		}),
	],
	// Старый URL после смены defaultLocale ru → sr
	redirects: {
		'/sr': '/',
	},
});
