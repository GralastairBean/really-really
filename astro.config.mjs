// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';

// https://astro.build/config
export default defineConfig({
	site: 'https://GralastairBean.github.io',
	base: '/really-really',
	markdown: {
		processor: unified({ remarkPlugins: [remarkBreaks] }),
	},
});
