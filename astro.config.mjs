// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://bjornkeyser.github.io',
  image: {
    // Every <Image> gets a srcset and never grows past its source size.
    layout: 'constrained',
    responsiveStyles: true,
  },
});
