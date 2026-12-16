// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tisviamarketing.in',
  // CSS is inlined: three small render-blocking stylesheet requests cost more
  // on a slow phone than the few KB they add to each (cached-by-CDN) page.
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
